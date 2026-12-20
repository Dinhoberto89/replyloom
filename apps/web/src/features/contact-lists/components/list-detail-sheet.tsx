import { useMemo, useState } from "react"
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { LoadMoreButton } from "@/components/load-more-button"
import { toast } from "sonner"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@workspace/ui/components/tabs"
import {
  ArrowRightLeftIcon,
  ClockIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
  XIcon,
} from "lucide-react"
import { searchContacts } from "@/features/contacts/hooks/use-contacts"
import { useDebouncedValue } from "@/hooks/use-debounced-value"
import { useI18n, useT } from "@/lib/i18n"
import type { TranslateFn } from "@/lib/i18n"
import {
  addContactsToList,
  getContactListMembers,
  getListMembership,
  getWorkspaceGroup,
  materializeSmartList,
  reassignContactOwnership,
  removeContactFromList,
} from "../hooks/use-contact-lists"
import type { getContactLists } from "../hooks/use-contact-lists"
import { shownOf, totalOf } from "@/lib/format-count"

type ContactList = Awaited<ReturnType<typeof getContactLists>>[number]

export function ListDetailSheet({
  workspaceId,
  list,
  onOpenChange,
}: {
  workspaceId: string
  list: ContactList | null
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Sheet open={!!list} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-xl">
        {list && <ListDetailBody workspaceId={workspaceId} list={list} />}
      </SheetContent>
    </Sheet>
  )
}

function ListDetailBody({ workspaceId, list }: { workspaceId: string; list: ContactList }) {
  const { t, locale } = useI18n()
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("")
  const queryClient = useQueryClient()
  const archived = list.status === "archived"
  const canAdd = list.kind === "static" && !archived

  // Each tab is its own cursor-paged, server-filtered query -- a list can
  // hold tens of thousands of members; they're never all loaded at once.
  const memberQ = useDebouncedValue(filter.trim())
  const useMembers = (ownership: "owned" | "disabled") =>
    useInfiniteQuery({
      queryKey: ["contact-list-members", workspaceId, list.id, ownership, memberQ],
      queryFn: ({ pageParam }) =>
        getContactListMembers({
          data: { workspaceId, listId: list.id, ownership, q: memberQ, cursor: pageParam },
        }),
      initialPageParam: null as string | null,
      getNextPageParam: (last) => last.nextCursor ?? undefined,
    })
  const approvedQuery = useMembers("owned")
  const disabledQuery = useMembers("disabled")
  const isLoading = approvedQuery.isLoading

  // Server-side, bounded search instead of pulling the whole workspace's
  // contacts into the browser for every open list.
  const debouncedSearch = useDebouncedValue(search.trim())
  const { data: searchHits = [] } = useQuery({
    queryKey: ["contact-search", workspaceId, null, debouncedSearch],
    queryFn: () => searchContacts({ data: { workspaceId, query: debouncedSearch } }),
    enabled: canAdd && debouncedSearch.length > 0,
    staleTime: 30_000,
  })

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["contact-list-members", workspaceId, list.id] })
    queryClient.invalidateQueries({ queryKey: ["contact-lists", workspaceId] })
  }

  const addMutation = useMutation({
    mutationFn: addContactsToList,
    onSuccess: (res) => {
      invalidate()
      if (res.skipped > 0) {
        toast.warning(
          t("Added {added}. Skipped {skipped} -- no existing conversation (workspace only allows contacts you've chatted with).", {
            added: res.added,
            skipped: res.skipped,
          })
        )
      } else {
        toast.success(t("Contact added"))
      }
      setSearch("")
    },
    onError: (err: any) => toast.error(t(err?.message ?? "Couldn't add contacts.")),
  })
  const removeMutation = useMutation({
    mutationFn: removeContactFromList,
    onSuccess: invalidate,
    onError: (err: any) => toast.error(t(err?.message ?? "Couldn't remove the contact.")),
  })
  const reassignMutation = useMutation({
    mutationFn: reassignContactOwnership,
    onSuccess: () => {
      invalidate()
      toast.success(t("Ownership moved to this list"))
    },
    onError: (err: any) => toast.error(t(err?.message ?? "Couldn't reassign the contact.")),
  })
  const materializeMutation = useMutation({
    mutationFn: materializeSmartList,
    onSuccess: (res) => {
      invalidate()
      toast.success(
        res.matched === 1
          ? t("Refreshed -- {count} contact matched", { count: res.matched })
          : t("Refreshed -- {count} contacts matched", { count: res.matched })
      )
    },
    onError: (err: any) => toast.error(t(err?.message ?? "Couldn't refresh this list.")),
  })

  // Which search hits are already members -- asked for just those ids.
  const hitIds = searchHits.map((c) => c.id)
  const { data: alreadyMembers = [] } = useQuery({
    queryKey: ["contact-list-membership", workspaceId, list.id, hitIds],
    queryFn: () => getListMembership({ data: { workspaceId, listId: list.id, contactIds: hitIds } }),
    enabled: hitIds.length > 0,
    staleTime: 10_000,
  })
  const searchResults = useMemo(() => {
    if (!search.trim()) return []
    const members = new Set(alreadyMembers)
    return searchHits.filter((c) => !members.has(c.id)).slice(0, 8)
  }, [search, searchHits, alreadyMembers])

  const approved = approvedQuery.data?.pages.flatMap((p) => p.items) ?? []
  const disabled = disabledQuery.data?.pages.flatMap((p) => p.items) ?? []
  // Whole-list counts come from getContactLists, not the loaded pages.
  const approvedCount = list.stats.owned
  const disabledCount = list.stats.disabled
  const usable = !list.usableAfter || new Date(list.usableAfter) <= new Date()

  const isGroupRule = list.rule?.field === "whatsappGroup"
  const { data: ruleGroup } = useQuery({
    queryKey: ["workspace-group", workspaceId, list.rule?.value],
    queryFn: () => getWorkspaceGroup({ data: { workspaceId, groupId: list.rule!.value } }),
    enabled: isGroupRule && !!list.rule?.value,
    staleTime: 60_000,
  })

  return (
    <>
      <SheetHeader className="border-b pe-14">
        <SheetTitle className="flex items-center gap-2">
          {list.name}
          <Badge variant="outline" className="capitalize">
            {list.kind === "smart" ? t("Smart") : t("Static")}
          </Badge>
          {archived && <Badge variant="secondary">{t("Archived")}</Badge>}
        </SheetTitle>
        <SheetDescription>
          {t("{approved} approved · {disabled} disabled by another list", {
            approved: approvedCount,
            disabled: disabledCount,
          })}
        </SheetDescription>
        {!usable && list.usableAfter && !archived && (
          <p className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-500">
            <ClockIcon className="size-3.5" />
            {t("Aging -- usable for broadcasts after {date}", {
              date: new Date(list.usableAfter).toLocaleString(locale),
            })}
          </p>
        )}
      </SheetHeader>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 py-4">
        {canAdd && (
          <div className="relative">
            <PlusIcon className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Add a contact by name or phone...")}
              className="h-9 ps-8"
            />
            {searchResults.length > 0 && (
              <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-md border bg-popover shadow-md">
                {searchResults.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    disabled={addMutation.isPending}
                    className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted/50"
                    onClick={() =>
                      addMutation.mutate({
                        data: { workspaceId, listId: list.id, contactIds: [c.id] },
                      })
                    }
                  >
                    <span>
                      {c.name ?? t("Unknown")}
                      <span className="ms-2 text-xs text-muted-foreground">{c.phoneNumber}</span>
                    </span>
                    <span className="text-xs font-medium text-primary">{t("Add")}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {list.kind === "smart" && !archived && (
          <div className="flex items-center justify-between gap-3 rounded-md border p-3 text-xs">
            <span className="text-muted-foreground">
              {t("Rule:")} <span className="font-medium text-foreground">
                {isGroupRule
                  ? t('member of "{name}"', {
                      name: ruleGroup?.name ?? ruleGroup?.jid.split("@")[0] ?? t("WhatsApp group"),
                    })
                  : describeRule(list.rule, t)}
              </span>
              {list.lastMaterializedAt && (
                <> · {t("last refreshed {date}", { date: new Date(list.lastMaterializedAt).toLocaleString(locale) })}</>
              )}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => materializeMutation.mutate({ data: { workspaceId, listId: list.id } })}
              disabled={materializeMutation.isPending}
            >
              <RefreshCwIcon className={materializeMutation.isPending ? "animate-spin" : ""} />
              {t("Refresh")}
            </Button>
          </div>
        )}

        <Tabs defaultValue="approved" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <TabsList>
              <TabsTrigger value="approved">{t("Approved ({count})", { count: approvedCount })}</TabsTrigger>
              <TabsTrigger value="disabled">{t("Disabled ({count})", { count: disabledCount })}</TabsTrigger>
            </TabsList>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute start-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder={t("Filter...")}
                className="h-8 w-36 ps-8"
              />
            </div>
          </div>

          <TabsContent value="approved">
            <MemberList
              loading={isLoading}
              empty={t("No approved contacts yet.")}
              rows={approved}
              render={(m) =>
                !archived && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-7 text-muted-foreground"
                    aria-label={t("Remove from list")}
                    disabled={removeMutation.isPending}
                    onClick={() =>
                      removeMutation.mutate({
                        data: { workspaceId, listId: list.id, contactId: m.contactId },
                      })
                    }
                  >
                    <XIcon className="size-3.5" />
                  </Button>
                )
              }
            />
            <LoadMoreButton
              hasMore={!!approvedQuery.hasNextPage}
              shown={shownOf(approvedQuery.data)}
              total={totalOf(approvedQuery.data)}
              loading={approvedQuery.isFetchingNextPage}
              onLoadMore={() => approvedQuery.fetchNextPage()}
            />
          </TabsContent>
          <TabsContent value="disabled">
            <p className="mb-2 text-xs text-muted-foreground">
              {t("These contacts already belong to another list, so they won't receive broadcasts from this one.")}
            </p>
            <MemberList
              loading={isLoading}
              empty={t("No conflicts with other lists.")}
              rows={disabled}
              render={(m) =>
                !archived && (
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={reassignMutation.isPending}
                    onClick={() =>
                      reassignMutation.mutate({
                        data: { workspaceId, contactId: m.contactId, toListId: list.id },
                      })
                    }
                  >
                    <ArrowRightLeftIcon className="size-3.5" />
                    {t("Use this list")}
                  </Button>
                )
              }
            />
            <LoadMoreButton
              hasMore={!!disabledQuery.hasNextPage}
              shown={shownOf(disabledQuery.data)}
              total={totalOf(disabledQuery.data)}
              loading={disabledQuery.isFetchingNextPage}
              onLoadMore={() => disabledQuery.fetchNextPage()}
            />
          </TabsContent>
        </Tabs>
      </div>
    </>
  )
}

type Member = Awaited<ReturnType<typeof getContactListMembers>>["items"][number]

function MemberList({
  rows,
  loading,
  empty,
  render,
}: {
  rows: Member[]
  loading: boolean
  empty: string
  render: (m: Member) => React.ReactNode
}) {
  const t = useT()
  if (loading) return <p className="py-6 text-center text-sm text-muted-foreground">{t("Loading members...")}</p>
  if (rows.length === 0) return <p className="py-6 text-center text-sm text-muted-foreground">{empty}</p>
  return (
    <ul className="divide-y rounded-md border">
      {rows.map((m) => (
        <li key={m.memberId} className="flex items-center justify-between gap-3 px-3 py-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 truncate text-sm font-medium">
              {m.name ?? t("Unknown")}
              {m.doNotBroadcast && (
                <Badge variant="destructive" className="px-1 py-0 text-[10px]">
                  {t("Suppressed")}
                </Badge>
              )}
            </div>
            <div className="truncate text-xs text-muted-foreground">
              {m.phoneNumber ?? m.jid.split("@")[0]} · <span className="capitalize">{m.source}</span>
            </div>
          </div>
          {render(m)}
        </li>
      ))}
    </ul>
  )
}

function describeRule(rule: ContactList["rule"], t: TranslateFn) {
  if (!rule) return t("none")
  const labels: Record<string, string> = {
    tag: t("has tag"),
    lifecycleStage: t("stage is"),
    organizationName: t("organization contains"),
    lastContactedAt: rule.op === "after" ? t("last contacted after") : t("last contacted before"),
    customField: `${rule.key ?? t("custom field")} ${rule.op === "equals" ? t("equals") : t("contains")}`,
  }
  return `${labels[rule.field] ?? rule.field} "${rule.value}"`
}

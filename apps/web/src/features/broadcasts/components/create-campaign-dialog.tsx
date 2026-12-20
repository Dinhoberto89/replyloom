import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { z } from "zod"
import { useQuery } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"
import {
  MegaphoneIcon,
  FileTextIcon,
  Loader2Icon,
  AlertTriangleIcon,
  ClockIcon,
} from "lucide-react"
import { getSessions } from "@/features/integrations/hooks/use-sessions"
import { getContactLists, getListEligibility } from "@/features/contact-lists/hooks/use-contact-lists"
import { getTemplates } from "@/features/templates/hooks/use-templates"
import { getSendingLimits } from "@/features/broadcasts/hooks/use-broadcasts"
import { createCampaignSchema } from "@/lib/schemas"
import { useI18n } from "@/lib/i18n"
import { TYPE_TO_CONFIRM_THRESHOLD } from "../lib/confirm"
import type { CreateCampaignInput, BroadcastCampaignInput } from "@/lib/schemas"

export type { BroadcastCampaignInput } from "@/lib/schemas"

function toLocalInputValue(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function CreateCampaignDialog({
  workspaceId,
  onCreate,
  open: openProp,
  onOpenChange: onOpenChangeProp,
  initialWaSessionId,
  initialContactListId,
  hideTrigger,
}: {
  workspaceId: string
  onCreate: (data: BroadcastCampaignInput) => Promise<unknown>
  open?: boolean
  onOpenChange?: (open: boolean) => void
  initialWaSessionId?: string
  initialContactListId?: string
  hideTrigger?: boolean
}) {
  const { t, locale } = useI18n()
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
  const open = openProp ?? uncontrolledOpen
  const setOpen = onOpenChangeProp ?? setUncontrolledOpen
  const [submitting, setSubmitting] = useState(false)
  const [mediaKey, setMediaKey] = useState<string | undefined>(undefined)
  const [templateId, setTemplateId] = useState<string>("none")
  const [confirmText, setConfirmText] = useState("")

  const form = useForm<CreateCampaignInput>({
    resolver: zodResolver(createCampaignSchema),
    // Show field errors (e.g. missing personalization) as soon as a field
    // is touched -- submit stays disabled while invalid, so waiting for a
    // submit attempt would hide the reason.
    mode: "onTouched",
    defaultValues: {
      name: "",
      messageText: "",
      waSessionId: "",
      contactListId: "",
      scheduledAt: "",
    },
  })

  useEffect(() => {
    if (open) {
      if (initialWaSessionId) form.setValue("waSessionId", initialWaSessionId)
      if (initialContactListId) form.setValue("contactListId", initialContactListId)
    }
  }, [open])

  const {
    data: sessions = [],
    isLoading: sessionsLoading,
    isError: sessionsError,
  } = useQuery({
    queryKey: ["sessions", workspaceId],
    queryFn: () => getSessions({ data: { workspaceId } }),
    enabled: open,
  })

  const { data: allLists = [], isLoading: listsLoading } = useQuery({
    queryKey: ["contact-lists", workspaceId],
    queryFn: () => getContactLists({ data: { workspaceId } }),
    enabled: open,
  })
  const lists = allLists.filter((l) => l.status !== "archived")

  const { data: templates = [] } = useQuery({
    queryKey: ["templates", workspaceId],
    queryFn: () => getTemplates({ data: { workspaceId } }),
    enabled: open,
  })

  const watchContactListId = form.watch("contactListId")
  const watchWaSessionId = form.watch("waSessionId")

  const { data: sendingLimits = [] } = useQuery({
    queryKey: ["sending-limits", workspaceId],
    queryFn: () => getSendingLimits({ data: { workspaceId } }),
    enabled: open,
    staleTime: 60_000,
  })
  const sessionLimit = sendingLimits.find((l) => l.id === watchWaSessionId)
  const watchScheduledAt = form.watch("scheduledAt")

  const { data: eligibility, isFetching: eligibilityLoading } = useQuery({
    queryKey: ["list-eligibility", workspaceId, watchContactListId],
    queryFn: () => getListEligibility({ data: { workspaceId, listId: watchContactListId } }),
    enabled: open && Boolean(watchContactListId),
  })

  // A different list means a different number -- never carry a typed
  // confirmation across.
  useEffect(() => setConfirmText(""), [watchContactListId, eligibility?.eligibleCount])

  const needsTypedConfirm = Boolean(
    eligibility && eligibility.eligibleCount >= TYPE_TO_CONFIRM_THRESHOLD
  )
  const typedConfirmOk =
    !needsTypedConfirm || Number(confirmText.trim()) === eligibility?.eligibleCount

  function applyTemplate(id: string) {
    setTemplateId(id)
    if (id === "none") {
      setMediaKey(undefined)
      return
    }
    const template = templates.find((tpl) => tpl.id === id)
    if (!template) return
    form.setValue("messageText", template.body ?? "")
    setMediaKey(template.mediaKey ?? undefined)
  }

  const minSendAt = toLocalInputValue(new Date(Date.now() + 60_000))
  const isPast =
    Boolean(watchScheduledAt) && new Date(watchScheduledAt!).getTime() <= Date.now()

  function reset() {
    form.reset()
    setMediaKey(undefined)
    setTemplateId("none")
    setConfirmText("")
  }

  const blockedByList = Boolean(
    eligibility && (eligibility.overCeiling || !eligibility.usable || eligibility.eligibleCount === 0)
  )

  async function onSubmit(data: z.infer<typeof createCampaignSchema>) {
    setSubmitting(true)
    try {
      await onCreate({
        waSessionId: data.waSessionId,
        name: data.name.trim(),
        messageText: data.messageText.trim(),
        contactListId: data.contactListId,
        scheduledAt: data.scheduledAt
          ? Math.floor(new Date(data.scheduledAt).getTime() / 1000)
          : undefined,
        mediaKey,
        confirmedRecipientCount: needsTypedConfirm ? eligibility?.eligibleCount : undefined,
      })
      reset()
      setOpen(false)
    } catch {
      // Global mutation handler toasts the error
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {!hideTrigger && (
        <Button type="button" onClick={() => setOpen(true)}>
          <MegaphoneIcon />
          {t("New Broadcast")}
        </Button>
      )}
      <SheetContent side="right" className="sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{t("Create Broadcast")}</SheetTitle>
          <SheetDescription>
            {t(
              "Broadcasts target a contact list, not raw contacts -- recipients are messaged one at a time with a randomized delay to keep the session safe."
            )}
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-4"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Campaign name")}</FormLabel>
                  <FormControl>
                    <Input
                      id="campaign-name"
                      placeholder={t("e.g. September promo")}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="waSessionId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("WhatsApp session")}</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => field.onChange(value ?? "")}
                    disabled={sessionsLoading || sessionsError || sessions.length === 0}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue>
                          {(v) =>
                            v
                              ? (sessions.find((s) => s.id === v)?.label ?? "")
                              : sessionsLoading
                                ? t("Loading sessions...")
                                : sessionsError
                                  ? t("Couldn't load sessions")
                                  : sessions.length === 0
                                    ? t("No WhatsApp sessions yet")
                                    : t("Select a session to send from")
                          }
                        </SelectValue>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {sessions.map((s) => (
                        <SelectItem key={s.id} value={s.id}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {sessionsError ? (
                    <p className="text-xs text-destructive">
                      {t(
                        "We couldn't load your WhatsApp sessions. Close and reopen this form to try again."
                      )}
                    </p>
                  ) : sessions.length === 0 && !sessionsLoading ? (
                    <p className="text-xs text-muted-foreground">
                      {t("Connect WhatsApp in")}{" "}
                      <Link
                        to="/integrations"
                        className="font-medium text-foreground underline underline-offset-2"
                        onClick={() => setOpen(false)}
                      >
                        {t("Integrations")}
                      </Link>{" "}
                      {t("before creating a broadcast.")}
                    </p>
                  ) : null}
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col gap-2">
              <FormLabel>{t("Template")}</FormLabel>
              <Select
                value={templateId}
                onValueChange={(v) => applyTemplate(v ?? "none")}
                disabled={templates.length === 0}
              >
                <SelectTrigger>
                  <SelectValue>
                    {(v) =>
                      v && v !== "none"
                        ? (templates.find((tpl) => tpl.id === v)?.name ?? "")
                        : templates.length > 0
                          ? t("Write my own")
                          : t("No templates available")
                    }
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">{t("Write my own")}</SelectItem>
                  {templates.map((template) => (
                    <SelectItem key={template.id} value={template.id}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {templates.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  {t("Create a template first, or write your own message below.")}
                </p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  {t(
                    "Optional — selecting a template fills in the message and any attachment."
                  )}
                </p>
              )}
            </div>

            <FormField
              control={form.control}
              name="messageText"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Message")}</FormLabel>
                  <FormControl>
                    <textarea
                      id="campaign-message"
                      className="min-h-24 resize-none rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
                      placeholder={t(
                        "Hi {{firstName}}, ... -- must include {{name}}, {{firstName}} or {{phone}} so each recipient gets a personalized message."
                      )}
                      {...field}
                    />
                  </FormControl>
                  {mediaKey && (
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <FileTextIcon className="size-3" />{" "}
                      {t("Includes the template's attachment.")}
                    </p>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="scheduledAt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Send at (optional)")}</FormLabel>
                  <FormControl>
                    <Input
                      id="campaign-schedule"
                      type="datetime-local"
                      min={minSendAt}
                      {...field}
                    />
                  </FormControl>
                  {isPast && (
                    <p role="alert" className="text-xs font-medium text-destructive">
                      {t("Pick a time in the future.")}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {t("Leave blank to start sending immediately.")}
                  </p>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contactListId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Contact list")}</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => field.onChange(value ?? "")}
                    disabled={listsLoading || lists.length === 0}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue>
                          {(v) =>
                            v
                              ? (lists.find((l) => l.id === v)?.name ?? "")
                              : listsLoading
                                ? t("Loading lists...")
                                : lists.length === 0
                                  ? t("No contact lists yet")
                                  : t("Select a contact list")
                          }
                        </SelectValue>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {lists.map((l) => (
                        <SelectItem key={l.id} value={l.id}>
                          {l.name} ({t("{count} approved", { count: l.stats.owned })})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {lists.length === 0 && !listsLoading ? (
                    <p className="text-xs text-muted-foreground">
                      {t("Create a")}{" "}
                      <Link
                        to="/contacts"
                        search={{ tab: "lists" }}
                        className="font-medium text-foreground underline underline-offset-2"
                        onClick={() => setOpen(false)}
                      >
                        {t("contact list")}
                      </Link>{" "}
                      {t(
                        "first -- broadcasts can only target a list, never raw contacts."
                      )}
                    </p>
                  ) : null}
                  <FormMessage />
                </FormItem>
              )}
            />

            {watchContactListId && eligibility && !eligibilityLoading && (
              <div className="flex flex-col gap-1 rounded-md border p-3 text-xs">
                <p className="font-medium">
                  {eligibility.eligibleCount === 1
                    ? t("{count} eligible recipient", {
                        count: eligibility.eligibleCount,
                      })
                    : t("{count} eligible recipients", {
                        count: eligibility.eligibleCount,
                      })}
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    {t(
                      "(after suppression, ownership, and cooldown filtering — not the list's raw size)"
                    )}
                  </span>
                </p>
                {sessionLimit && eligibility.eligibleCount > sessionLimit.remainingToday && (
                  <p className="flex items-start gap-1 text-muted-foreground">
                    <ClockIcon className="mt-0.5 size-3.5 shrink-0" />
                    <span>
                      {t("This number can send {remaining} more today", {
                        remaining: sessionLimit.remainingToday,
                      })}
                      {sessionLimit.warmUpPercent < 100
                        ? t(" (still warming up, {percent}% of the full limit)", {
                            percent: sessionLimit.warmUpPercent,
                          })
                        : ""}
                      {t(". The other {count} go out over the next few days.", {
                        count:
                          eligibility.eligibleCount - sessionLimit.remainingToday,
                      })}
                    </span>
                  </p>
                )}
                {!eligibility.usable && eligibility.usableAfter && (
                  <p className="flex items-center gap-1 text-amber-600 dark:text-amber-500">
                    <ClockIcon className="size-3.5" />
                    {eligibility.recentlyUsed
                      ? t("This list was broadcast to recently — usable again at")
                      : t("This list is still aging — usable at")}{" "}
                    {new Date(eligibility.usableAfter).toLocaleString(locale)}.
                  </p>
                )}
                {eligibility.overCeiling && (
                  <p className="flex items-center gap-1 text-destructive">
                    <AlertTriangleIcon className="size-3.5" />
                    {t(
                      "Exceeds this workspace's broadcast limit of {ceiling}. Split into multiple lists/campaigns.",
                      { ceiling: eligibility.ceiling }
                    )}
                  </p>
                )}
                {eligibility.eligibleCount === 0 && (
                  <p className="flex items-center gap-1 text-destructive">
                    <AlertTriangleIcon className="size-3.5" />
                    {t(
                      "Everyone in this list is suppressed, on cooldown, or owned by another list."
                    )}
                  </p>
                )}
              </div>
            )}

            {needsTypedConfirm && !blockedByList && eligibility && (
              <div className="flex flex-col gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/5 p-3">
                <label htmlFor="confirm-recipient-count" className="text-xs font-medium">
                  {t("This will message {count} people. Type", {
                    count: eligibility.eligibleCount,
                  })}{" "}
                  <span className="font-mono">{eligibility.eligibleCount}</span>{" "}
                  {t("to confirm.")}
                </label>
                <Input
                  id="confirm-recipient-count"
                  inputMode="numeric"
                  autoComplete="off"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={String(eligibility.eligibleCount)}
                  className="h-8"
                />
              </div>
            )}

            <SheetFooter>
              <Button
                type="submit"
                disabled={
                  submitting ||
                  !form.formState.isValid ||
                  isPast ||
                  blockedByList ||
                  eligibilityLoading ||
                  !typedConfirmOk
                }
              >
                {submitting && <Loader2Icon className="animate-spin" />}
                {submitting
                  ? t("Creating...")
                  : watchScheduledAt
                    ? t("Schedule broadcast")
                    : t("Send now")}
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  )
}

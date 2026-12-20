import { useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Textarea } from "@workspace/ui/components/textarea"
import { Panel } from "@workspace/ui/components/panel"
import { Badge } from "@workspace/ui/components/badge"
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
  SheetTrigger,
} from "@workspace/ui/components/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@workspace/ui/components/empty"
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@workspace/ui/components/alert-dialog"
import { Loader2Icon, PlugIcon, PlusIcon, TrashIcon } from "lucide-react"
import {
  getAgentTools,
  createAgentTool,
  deleteAgentTool,
} from "@/features/agent/hooks/use-agent"
import { TableSkeleton } from "@/components/skeletons"
import { useI18n } from "@/lib/i18n"

export function AgentToolsPanel({ workspaceId }: { workspaceId: string }) {
  const { t } = useI18n()
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)

  const toolsQuery = useQuery({
    queryKey: ["agent-tools", workspaceId],
    queryFn: () => getAgentTools({ data: { workspaceId } }),
    staleTime: 15_000,
  })
  const tools = toolsQuery.data ?? []

  const createMutation = useMutation({
    mutationFn: (data: {
      workspaceId: string
      name: string
      description: string
      url: string
      method?: "GET" | "POST"
      parameters?: Record<string, unknown>
      authToken?: string
    }) => createAgentTool({ data }),
    onSuccess: () => {
      toast.success(t("Tool created"))
      queryClient.invalidateQueries({ queryKey: ["agent-tools", workspaceId] })
      setOpen(false)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (data: { id: string; workspaceId: string }) =>
      deleteAgentTool({ data }),
    onSuccess: () => {
      toast.success(t("Tool deleted"))
      queryClient.invalidateQueries({ queryKey: ["agent-tools", workspaceId] })
    },
  })

  return (
    <Panel className="flex flex-col gap-4 p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <PlugIcon className="size-4 text-primary" />
            <h2 className="text-lg font-semibold">{t("The tools it can use")}</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            {t("The agent always has the built-in CRM tools (customer, deals, recent conversation, hand off to human). Add your own webhook here to let it call your systems — no code changes needed.")}
          </p>
        </div>
        <CreateAgentToolSheet
          workspaceId={workspaceId}
          open={open}
          onOpenChange={setOpen}
          onCreate={(data) => createMutation.mutate(data)}
          isPending={createMutation.isPending}
        />
      </div>

      {toolsQuery.isLoading ? (
        <TableSkeleton rows={3} columns={4} />
      ) : tools.length === 0 ? (
        <Empty className="py-8">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <PlugIcon />
            </EmptyMedia>
            <EmptyTitle>{t("No custom tools yet")}</EmptyTitle>
            <EmptyDescription>
              {t("Built-ins only. Add a webhook tool to unlock your own APIs.")}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("Name")}</TableHead>
              <TableHead>{t("Endpoint")}</TableHead>
              <TableHead>{t("Auth")}</TableHead>
              <TableHead className="text-right">{""}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tools.map((tool) => (
              <TableRow key={tool.id}>
                <TableCell>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">{tool.name}</span>
                    <span className="max-w-64 truncate text-xs text-muted-foreground">
                      {tool.description}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="max-w-56 truncate font-mono text-xs">
                  {tool.url}
                </TableCell>
                <TableCell>
                  <Badge variant={tool.hasAuth ? "secondary" : "outline"}>
                    {tool.hasAuth ? t("Bearer") : t("None")}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={<Button variant="ghost" size="icon" />}
                    >
                      <TrashIcon />
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>{t("Delete tool?")}</AlertDialogTitle>
                        <AlertDialogDescription>
                          {t("“{name}” will stop being offered to the agent. This can't be undone.", { name: tool.name })}
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>{t("Cancel")}</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() =>
                            deleteMutation.mutate({ id: tool.id, workspaceId })
                          }
                        >
                          {t("Delete")}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Panel>
  )
}

export function CreateAgentToolSheet({
  workspaceId,
  open,
  onOpenChange,
  onCreate,
  isPending,
}: {
  workspaceId: string
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreate: (
    data: {
      workspaceId: string
      name: string
      description: string
      url: string
      method?: "GET" | "POST"
      parameters?: Record<string, unknown>
      authToken?: string
    }
  ) => void
  isPending: boolean
}) {
  const { t } = useI18n()
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [url, setUrl] = useState("")
  const [method, setMethod] = useState<"GET" | "POST">("POST")
  const [parameters, setParameters] = useState("")
  const [authToken, setAuthToken] = useState("")

  function reset() {
    setName("")
    setDescription("")
    setUrl("")
    setMethod("POST")
    setParameters("")
    setAuthToken("")
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !description.trim() || !url.trim()) return

    let parsedParameters: Record<string, unknown> | undefined
    if (parameters.trim()) {
      try {
        parsedParameters = JSON.parse(parameters) as Record<string, unknown>
      } catch {
        toast.error(t("Parameters must be valid JSON"))
        return
      }
    }

    onCreate({
      workspaceId,
      name: name.trim(),
      description: description.trim(),
      url: url.trim(),
      method,
      parameters: parsedParameters,
      authToken: authToken.trim() || undefined,
    })
    reset()
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger render={<Button />}>
        <PlusIcon />
        {t("New Tool")}
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{t("Add a webhook tool")}</SheetTitle>
          <SheetDescription>
            {t("Give the agent one of your endpoints to call. The auth token is applied server-side only — never shown to the model or a customer.")}
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="tool-name">{t("Name (how the agent calls it)")}</Label>
            <Input
              id="tool-name"
              placeholder={t("e.g. lookup_order")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="tool-description">
              {t("Description (tells the agent when to use it)")}
            </Label>
            <Textarea
              id="tool-description"
              className="min-h-16"
              placeholder={t("e.g. Look up a customer's order by order number")}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="tool-url">{t("Endpoint URL")}</Label>
            <Input
              id="tool-url"
              type="url"
              placeholder={t("https://your-server.com/api/orders")}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label>{t("Method")}</Label>
            <Select
              value={method}
              onValueChange={(v) =>
                // `v` is cast, not verified -- Select's own value type is a
                // plain string, so guard the fallback for real.
                // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
                setMethod((v as "GET" | "POST") ?? "POST")
              }
            >
              <SelectTrigger>
                <SelectValue>
                  {(v) => (v == null ? "" : v === "GET" ? t("GET") : t("POST"))}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="GET">{t("GET")}</SelectItem>
                <SelectItem value="POST">{t("POST")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="tool-params">{t("Parameters (JSON Schema, optional)")}</Label>
            <Textarea
              id="tool-params"
              className="min-h-20 font-mono text-xs"
              placeholder={t('{"properties":{"orderId":{"type":"string","description":"Order number"}},"required":["orderId"]}')}
              value={parameters}
              onChange={(e) => setParameters(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="tool-auth">{t("Bearer token (optional)")}</Label>
            <Input
              id="tool-auth"
              type="password"
              placeholder={t("Sent as Authorization: Bearer …")}
              value={authToken}
              onChange={(e) => setAuthToken(e.target.value)}
            />
          </div>

          <SheetFooter>
            <Button
              type="submit"
              disabled={
                !name.trim() || !description.trim() || !url.trim() || isPending
              }
            >
              {isPending && <Loader2Icon className="animate-spin" />}
              {t("Add tool")}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
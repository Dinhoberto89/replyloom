import { useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Badge } from "@workspace/ui/components/badge"
import {
  FileTextIcon,
  VideoIcon,
  FileAudioIcon,
  FileIcon,
  SearchXIcon,
  CornerDownLeftIcon,
} from "lucide-react"
import { resolveTemplate, contactTemplateVariables } from "@workspace/db"
import { waApi } from "@/lib/wa-api"
import { getTemplates } from "@/features/templates/hooks/use-templates"
import { useI18n } from "@/lib/i18n"

export function TemplatePicker({
  workspaceId,
  contact,
  disabled,
  onInsertText,
  onSendMediaTemplate,
}: {
  workspaceId: string
  /** Resolved against the picked template's {{variables}} -- see contactTemplateVariables. */
  contact: {
    name: string | null
    phoneNumber: string | null
    lifecycleStage: string | null
  } | null
  disabled?: boolean
  /** Text-only template: inserted into the draft so it can still be edited before sending. */
  onInsertText: (text: string) => void
  /** Template with an attachment: sent immediately, same as picking a file in the composer. */
  onSendMediaTemplate: (opts: {
    templateId: string
    text?: string
    mediaKey: string
  }) => void
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")

  const { data: templates = [] } = useQuery({
    queryKey: ["templates", workspaceId],
    queryFn: () => getTemplates({ data: { workspaceId } }),
    enabled: open,
  })

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return templates
    return templates.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortcut?.toLowerCase().includes(q) ||
        t.body?.toLowerCase().includes(q)
    )
  }, [templates, query])

  const { t } = useI18n()
  const vars = contactTemplateVariables(contact)

  function pick(template: (typeof templates)[number]) {
    const resolved = resolveTemplate(template.body, vars)
    if (template.mediaKey) {
      onSendMediaTemplate({
        templateId: template.id,
        text: resolved || undefined,
        mediaKey: template.mediaKey,
      })
    } else {
      onInsertText(resolved)
    }
    setOpen(false)
    setQuery("")
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="mb-0.5 shrink-0 text-muted-foreground"
            disabled={disabled}
            aria-label={t("Templates")}
            title={t("Templates")}
          />
        }
      >
        <FileTextIcon />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        side="top"
        className="w-80 gap-0 overflow-hidden p-0"
      >
        <div className="border-b border-border p-2">
          <Input
            autoFocus
            placeholder={t("Search templates…")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex max-h-72 flex-col overflow-y-auto p-1">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-1 px-3 py-6 text-center text-xs text-muted-foreground">
              <SearchXIcon className="size-4" />
              {templates.length === 0
                ? t("No templates yet — add one from Automation.")
                : t("No templates match.")}
            </div>
          ) : (
            filtered.map((template) => (
              <button
                key={template.id}
                type="button"
                onClick={() => pick(template)}
                className="group flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-left hover:bg-accent"
              >
                {template.mediaKey &&
                  (template.mediaType === "image" ? (
                    <img
                      src={waApi.mediaUrl(template.mediaKey)}
                      alt=""
                      className="mt-0.5 size-9 shrink-0 rounded-lg border border-border object-cover"
                    />
                  ) : (
                    <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
                      {template.mediaType === "video" ? (
                        <VideoIcon className="size-4 text-muted-foreground" />
                      ) : template.mediaType === "audio" ? (
                        <FileAudioIcon className="size-4 text-muted-foreground" />
                      ) : (
                        <FileIcon className="size-4 text-muted-foreground" />
                      )}
                    </div>
                  ))}
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex items-center gap-1.5 text-sm font-medium">
                    {template.name}
                    {template.shortcut && (
                      <Badge variant="outline" className="text-[10px]">
                        /{template.shortcut}
                      </Badge>
                    )}
                  </span>
                  {template.body ? (
                    <span className="truncate text-xs text-muted-foreground">
                      {template.body}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground italic">
                      {template.mediaType ?? t("file")} {t("attachment")}
                    </span>
                  )}
                </span>
                <CornerDownLeftIcon className="mt-1 size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            ))
          )}
        </div>
        <div className="border-t border-border px-3 py-1.5 text-[10px] text-muted-foreground">
          {t("Tip: type")}{" "}
          <code className="rounded bg-muted px-1 py-0.5">/shortcut</code>{" "}
          {t("in the composer")}
        </div>
      </PopoverContent>
    </Popover>
  )
}

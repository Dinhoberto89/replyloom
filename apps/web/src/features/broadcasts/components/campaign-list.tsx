import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@workspace/ui/components/empty"
import { MegaphoneIcon, TrashIcon } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"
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
import { cn } from "@workspace/ui/lib/utils"
import { useI18n } from "@/lib/i18n"

export interface Campaign {
  id: string
  name: string
  status: "draft" | "scheduled" | "running" | "completed" | "failed"
  scheduledAt: number | null
  createdAt: number
  /** Set by the worker's campaign-level circuit breaker. */
  pausedForFailureRate?: boolean
  stats: { total: number; sent: number; failed: number; pending: number }
}

const STATUS_VARIANT: Record<
  Campaign["status"],
  "default" | "secondary" | "outline" | "destructive"
> = {
  draft: "outline",
  scheduled: "outline",
  running: "secondary",
  completed: "default",
  failed: "destructive",
}

function formatDate(epochSeconds: number, locale: string) {
  return new Date(epochSeconds * 1000).toLocaleString(locale, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

function CampaignProgress({ c }: { c: Campaign }) {
  const { t } = useI18n()
  const { total, sent, failed } = c.stats
  const done = sent + failed
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  if (total === 0) return null
  return (
    <div className="flex min-w-32 flex-col items-start gap-1">
      <div className="flex w-full items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${Math.max(pct, 3)}%` }}
          />
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">
          {pct}%
        </span>
      </div>
      <span
        className={cn(
          "text-xs text-muted-foreground",
          failed > 0 && "text-destructive"
        )}
      >
        {t("{sent} sent · {failed} failed", { sent, failed })}
        {c.stats.pending > 0 &&
          ` · ${t("{count} pending", { count: c.stats.pending })}`}
      </span>
    </div>
  )
}

export function CampaignList({
  campaigns,
  onDelete,
}: {
  campaigns: Campaign[]
  onDelete: (id: string) => void
}) {
  const { t, locale } = useI18n()
  if (campaigns.length === 0) {
    return (
      <Empty className="py-10">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MegaphoneIcon />
          </EmptyMedia>
          <EmptyTitle>{t("No broadcasts yet")}</EmptyTitle>
          <EmptyDescription>
            {t("Create one to message a group of contacts safely.")}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  const canDelete = (c: Campaign) => c.status !== "running"

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("Campaign")}</TableHead>
          <TableHead>{t("Status")}</TableHead>
          <TableHead>{t("Progress")}</TableHead>
          <TableHead className="text-right">
            {t("Scheduled / Created")}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {campaigns.map((c) => (
          <TableRow key={c.id}>
            <TableCell className="font-medium">{c.name}</TableCell>
            <TableCell>
              {c.pausedForFailureRate ? (
                <Badge
                  variant="destructive"
                  title={t(
                    "Stopped automatically: too many sends to this list failed. That usually means stale numbers or the message is being blocked -- clean the list before trying again."
                  )}
                >
                  {t("Auto-stopped · high failures")}
                </Badge>
              ) : (
                <Badge variant={STATUS_VARIANT[c.status]} className="capitalize">
                  {t(`campaign.status.${c.status}`)}
                </Badge>
              )}
            </TableCell>
            <TableCell>
              <CampaignProgress c={c} />
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                <span className="text-sm text-muted-foreground">
                  {formatDate(c.scheduledAt ?? c.createdAt, locale)}
                </span>
                {canDelete(c) && (
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={t('Delete broadcast "{name}"', {
                            name: c.name,
                          })}
                        />
                      }
                    >
                      <TrashIcon className="size-4" />
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>{t("Delete broadcast?")}</AlertDialogTitle>
                        <AlertDialogDescription>
                          &ldquo;{c.name}&rdquo;{" "}
                          {t(
                            "and its recipient list will be permanently removed. This can't be undone."
                          )}
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>{t("Cancel")}</AlertDialogCancel>
                        <AlertDialogAction onClick={() => onDelete(c.id)}>
                          {t("Delete")}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
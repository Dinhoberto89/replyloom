import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Switch } from "@workspace/ui/components/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"
import { TrashIcon, ReplyIcon, PencilIcon } from "lucide-react"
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
import { useT } from "@/lib/i18n"
import type { TranslateFn } from "@/lib/i18n"

export interface AutoReplyRule {
  id: string
  keyword: string
  matchType: "exact" | "contains" | "regex"
  context: "group" | "private" | "all"
  replyText: string | null
  waSessionId: string | null
  enabled: boolean
  priority: number
}

function matchTypeLabel(value: AutoReplyRule["matchType"], t: TranslateFn) {
  if (value === "contains") return t("Contains")
  if (value === "exact") return t("Exact match")
  return t("Regex")
}

function contextLabel(value: AutoReplyRule["context"], t: TranslateFn) {
  if (value === "all") return t("All chats")
  if (value === "private") return t("Direct only")
  return t("Groups only")
}

export function AutoReplyList({
  rules,
  onToggle,
  onDelete,
  onEdit,
}: {
  rules: AutoReplyRule[]
  onToggle: (id: string, enabled: boolean) => void
  onDelete: (id: string) => void
  onEdit: (rule: AutoReplyRule) => void
}) {
  const t = useT()

  if (rules.length === 0) {
    return (
      <Empty className="py-10">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ReplyIcon />
          </EmptyMedia>
          <EmptyTitle>{t("No auto-reply rules yet")}</EmptyTitle>
          <EmptyDescription>
            {t("Add one to reply to keywords automatically.")}
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("Keyword")}</TableHead>
          <TableHead>{t("Match")}</TableHead>
          <TableHead>{t("Context")}</TableHead>
          <TableHead>{t("Reply")}</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">{""}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rules.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="font-medium">{r.keyword}</TableCell>
            <TableCell>
              <Badge variant="outline" className="capitalize">
                {matchTypeLabel(r.matchType, t)}
              </Badge>
            </TableCell>
            <TableCell className="text-sm text-muted-foreground capitalize">
              {contextLabel(r.context, t)}
            </TableCell>
            <TableCell className="max-w-64 truncate text-sm text-muted-foreground">
              {r.replyText}
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Switch
                  checked={r.enabled}
                  onCheckedChange={(next) => onToggle(r.id, next)}
                  aria-label={
                    r.enabled
                      ? t('Disable rule "{keyword}"', { keyword: r.keyword })
                      : t('Enable rule "{keyword}"', { keyword: r.keyword })
                  }
                />
                <span className="text-xs text-muted-foreground">
                  {r.enabled ? t("On") : t("Off")}
                </span>
              </div>
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t('Edit rule "{keyword}"', {
                    keyword: r.keyword,
                  })}
                  onClick={() => onEdit(r)}
                >
                  <PencilIcon className="size-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger
                    render={<Button variant="ghost" size="icon" />}
                  >
                    <TrashIcon />
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        {t("Delete auto-reply rule?")}
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        {t(
                          "This will permanently delete the rule for “{keyword}”. This can’t be undone.",
                          { keyword: r.keyword }
                        )}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>{t("Cancel")}</AlertDialogCancel>
                      <AlertDialogAction onClick={() => onDelete(r.id)}>
                        {t("Delete")}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
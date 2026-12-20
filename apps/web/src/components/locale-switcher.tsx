import { GlobeIcon } from "lucide-react"
import { cn } from "@workspace/ui/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { LOCALE_OPTIONS, useI18n } from "@/lib/i18n"

/** Compact language picker for pre-login screens (login, signup, invites). */
export function LocaleSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useI18n()
  return (
    <Select
      value={locale}
      onValueChange={(value) => {
        if (value === "en" || value === "pt-BR") setLocale(value)
      }}
    >
      <SelectTrigger
        aria-label={t("Language")}
        className={cn(
          "h-8 w-auto gap-1.5 rounded-full border-border bg-background/80 px-3 text-xs shadow-sm",
          className
        )}
      >
        <GlobeIcon className="size-3.5" />
        <SelectValue>
          {(value) =>
            LOCALE_OPTIONS.find((option) => option.value === value)?.label ?? ""
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {LOCALE_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

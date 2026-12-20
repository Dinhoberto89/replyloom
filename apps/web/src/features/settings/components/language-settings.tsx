import { Panel } from "@workspace/ui/components/panel"
import { Label } from "@workspace/ui/components/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { LanguagesIcon } from "lucide-react"
import { LOCALE_OPTIONS, useI18n } from "@/lib/i18n"

export function LanguageSettings() {
  const { locale, setLocale, t } = useI18n()

  return (
    <Panel className="flex flex-col gap-4 p-5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <LanguagesIcon className="size-4" />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">{t("Language")}</span>
          <span className="text-sm text-muted-foreground">
            {t("Choose the language used across the app.")}
          </span>
        </div>
      </div>
      <div className="flex max-w-xs flex-col gap-2">
        <Label htmlFor="language-select">{t("Interface language")}</Label>
        <Select
          value={locale}
          onValueChange={(value) => {
            if (value === "en" || value === "pt-BR") setLocale(value)
          }}
        >
          <SelectTrigger id="language-select">
            <SelectValue>
              {(value) =>
                LOCALE_OPTIONS.find((option) => option.value === value)?.label ??
                ""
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
      </div>
    </Panel>
  )
}

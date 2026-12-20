import type { TranslateFn } from "@workspace/ui/lib/i18n"
import ptBR from "./messages"

export type { Locale, TranslateFn } from "@workspace/ui/lib/i18n"

export const LOCALES = ["pt-BR", "en"] as const
export type AppLocale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: AppLocale = "pt-BR"
export const LOCALE_STORAGE_KEY = "replyloom_locale"
export const LOCALE_COOKIE = "replyloom_locale"

export function normalizeLocale(value: string | null | undefined): AppLocale {
  return value === "en" ? "en" : DEFAULT_LOCALE
}

export function interpolate(
  template: string,
  vars?: Record<string, string | number>
): string {
  if (!vars) return template
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match
  )
}

/** Pure translation lookup usable on both the client and the server. */
export function translate(
  locale: AppLocale,
  key: string,
  vars?: Record<string, string | number>
): string {
  const template = locale === "en" ? key : (ptBR[key] ?? key)
  return interpolate(template, vars)
}

export function makeTranslator(locale: AppLocale): TranslateFn {
  return (key, vars) => translate(locale, key, vars)
}

// Set by the React provider on the client so non-React code (the global
// TanStack Query error toast) follows the selected language too.
let activeTranslate: TranslateFn | null = null

export function setActiveTranslate(t: TranslateFn | null) {
  activeTranslate = t
}

export function getActiveTranslate(): TranslateFn {
  return activeTranslate ?? makeTranslator(DEFAULT_LOCALE)
}

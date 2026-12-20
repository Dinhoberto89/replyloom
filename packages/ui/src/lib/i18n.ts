import * as React from "react"

/**
 * Minimal i18n context shared between the app and the UI primitives.
 *
 * The app owns the locale, persistence and message catalogue (see
 * apps/web/src/lib/i18n); the UI package only reads the translator so
 * accessibility labels and small built-in strings (Close, Previous, ...)
 * follow the selected language too. The default is a pass-through so the
 * UI package keeps working standalone.
 */
export type Locale = "en" | "pt-BR"

export type TranslateFn = (
  key: string,
  vars?: Record<string, string | number>
) => string

export interface I18nContextValue {
  locale: Locale
  t: TranslateFn
}

function interpolate(
  template: string,
  vars?: Record<string, string | number>
): string {
  if (!vars) return template
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match
  )
}

const defaultT: TranslateFn = (key, vars) => interpolate(key, vars)

const I18nContext = React.createContext<I18nContextValue>({
  locale: "pt-BR",
  t: defaultT,
})

export function I18nProvider({
  value,
  children,
}: {
  value: I18nContextValue
  children: React.ReactNode
}) {
  return React.createElement(I18nContext.Provider, { value }, children)
}

export function useI18n(): I18nContextValue {
  return React.useContext(I18nContext)
}

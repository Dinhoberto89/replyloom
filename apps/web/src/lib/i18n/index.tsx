import * as React from "react"
import { I18nProvider } from "@workspace/ui/lib/i18n"
import type { TranslateFn } from "@workspace/ui/lib/i18n"
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_STORAGE_KEY,
  normalizeLocale,
  setActiveTranslate,
  translate,
} from "./translate"
import type { AppLocale } from "./translate"

export type { AppLocale as Locale, TranslateFn } from "./translate"

export const LOCALE_OPTIONS: { value: AppLocale; label: string }[] = [
  { value: "pt-BR", label: "Português (Brasil)" },
  { value: "en", label: "English" },
]

function readStoredLocale(): AppLocale {
  if (typeof window === "undefined") return DEFAULT_LOCALE
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (stored) return normalizeLocale(stored)
  } catch {
    /* localStorage unavailable (private mode, etc.) */
  }
  try {
    const match = document.cookie.match(
      new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]+)`)
    )
    if (match) return normalizeLocale(decodeURIComponent(match[1]))
  } catch {
    /* ignore */
  }
  return DEFAULT_LOCALE
}

interface LocaleContextValue {
  locale: AppLocale
  setLocale: (locale: AppLocale) => void
  t: TranslateFn
}

const LocaleContext = React.createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: (key, vars) => translate(DEFAULT_LOCALE, key, vars),
})

function persistLocale(locale: AppLocale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    /* ignore */
  }
  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : ""
    document.cookie = `${LOCALE_COOKIE}=${encodeURIComponent(locale)}; path=/; max-age=31536000; SameSite=Lax${secure}`
  } catch {
    /* ignore */
  }
  try {
    document.documentElement.lang = locale === "en" ? "en" : "pt-BR"
  } catch {
    /* ignore */
  }
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<AppLocale>(DEFAULT_LOCALE)

  // Sync from storage/cookie after hydration; SSR and first paint use the
  // default (pt-BR) so markup matches.
  React.useEffect(() => {
    const stored = readStoredLocale()
    setLocaleState(stored)
    document.documentElement.lang = stored === "en" ? "en" : "pt-BR"
  }, [])

  const setLocale = React.useCallback((next: AppLocale) => {
    const normalized = normalizeLocale(next)
    setLocaleState(normalized)
    persistLocale(normalized)
  }, [])

  const t = React.useMemo<TranslateFn>(
    () => (key, vars) => translate(locale, key, vars),
    [locale]
  )

  // Keep non-React consumers (query-client error toasts) in sync.
  React.useEffect(() => {
    setActiveTranslate(t)
    return () => setActiveTranslate(null)
  }, [t])

  const value = React.useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  )

  return (
    <LocaleContext.Provider value={value}>
      <I18nProvider value={value}>{children}</I18nProvider>
    </LocaleContext.Provider>
  )
}

export function useI18n(): LocaleContextValue {
  return React.useContext(LocaleContext)
}

/** Shorthand for components that only need the translator. */
export function useT(): TranslateFn {
  return React.useContext(LocaleContext).t
}

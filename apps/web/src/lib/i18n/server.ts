import { createServerOnlyFn } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  normalizeLocale,
  translate,
} from "./translate"
import type { TranslateFn } from "./translate"

// createServerOnlyFn: this module is reachable from client-imported modules
// (lib/errors.ts, lib/wa-engine.ts, hooks), so the body below -- and the
// server-only import above -- must be stripped from the client bundle, or
// TanStack Start's import protection rejects the build.
const readRequestCookie = createServerOnlyFn((): string => {
  try {
    return getRequestHeaders().get("cookie") ?? ""
  } catch {
    // No request context (tests, background jobs): no cookie to read.
    return ""
  }
})

/** Reads the interface language chosen by the caller (cookie set client-side). */
export function getRequestLocale() {
  try {
    const cookie = readRequestCookie()
    const match = cookie.match(
      new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]+)`)
    )
    return normalizeLocale(match ? decodeURIComponent(match[1]) : null)
  } catch {
    // No request context (tests, background jobs, client bundle): fall back
    // to the default.
    return DEFAULT_LOCALE
  }
}

/**
 * Server-side translation helper for user-facing messages (errors, e-mails).
 * Unknown keys pass through unchanged, so existing English text is never lost.
 */
export function st(
  key: string,
  vars?: Record<string, string | number>
): string {
  return translate(getRequestLocale(), key, vars)
}

export function getServerTranslator(): TranslateFn {
  const locale = getRequestLocale()
  return (key, vars) => translate(locale, key, vars)
}

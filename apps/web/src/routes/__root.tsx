import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router"
import { QueryClientProvider  } from "@tanstack/react-query"
import type {QueryClient} from "@tanstack/react-query";
import { Toaster } from "@workspace/ui/components/sonner"
import { ThemeProvider } from "@workspace/ui/components/theme-provider"
import { Button } from "@workspace/ui/components/button"
import { LocaleProvider, useI18n } from "@/lib/i18n"

import appCss from "@workspace/ui/globals.css?url"

interface RouterContext {
  queryClient: QueryClient
}

function NotFoundComponent() {
  const { t } = useI18n()
  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-2 p-4 text-center">
      <h1 className="text-2xl font-semibold">{t("Page not found")}</h1>
      <p className="text-muted-foreground">
        {t("The page you're looking for doesn't exist or was moved.")}
      </p>
      <Button render={<a href="/" />} nativeButton={false} className="mt-2">
        {t("Back to inbox")}
      </Button>
    </main>
  )
}

function RootErrorComponent({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  const { t } = useI18n()
  const message =
    error instanceof Error && error.message
      ? t(error.message)
      : t("An unexpected error occurred.")
  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-2 p-4 text-center">
      <h1 className="text-2xl font-semibold">{t("Something went wrong")}</h1>
      <p className="max-w-md text-muted-foreground">{message}</p>
      <div className="mt-2 flex gap-2">
        <Button variant="outline" onClick={() => reset()}>
          {t("Try again")}
        </Button>
        <Button render={<a href="/" />} nativeButton={false}>
          {t("Back to inbox")}
        </Button>
      </div>
    </main>
  )
}

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Replyloom" },
      { name: "description", content: "Replyloom: CRM de WhatsApp open-source e caixa de entrada compartilhada para equipes, na Cloudflare." },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  notFoundComponent: NotFoundComponent,
  // Previously unset: an uncaught render error anywhere in the tree fell
  // through to the router's bare default, with no branded fallback and no
  // way back into the app short of a manual URL edit. This catches it at
  // the root so one broken route can't blank the whole page.
  errorComponent: RootErrorComponent,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const { queryClient } = Route.useRouteContext()

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <LocaleProvider>
            <QueryClientProvider client={queryClient}>
              {children}
            </QueryClientProvider>
            <Toaster />
          </LocaleProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}

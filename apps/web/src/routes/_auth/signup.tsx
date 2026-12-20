import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { signup } from "@/lib/auth"
import { signupSchema } from "@/lib/schemas"
import type { SignupInput } from "@/lib/schemas"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form"
import { GoogleIcon } from "@/components/google-icon"
import { useT } from "@/lib/i18n"

export const Route = createFileRoute("/_auth/signup")({
  component: SignupPage,
  validateSearch: (search: Record<string, unknown>): { inviteId?: string } => ({
    inviteId: typeof search.inviteId === "string" ? search.inviteId : undefined,
  }),
})

function SignupPage() {
  const navigate = useNavigate()
  const t = useT()
  const { inviteId } = useSearch({ from: "/_auth/signup" })

  const form = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  })

  async function onSubmit(data: SignupInput) {
    try {
      await signup({ data: { ...data, inviteId } })
      navigate({ to: "/integrations" })
    } catch (err: any) {
      toast.error(t(err?.message ?? "Signup failed"))
    }
  }

  return (
    <div>
      <div className="mb-6 text-center">
        <h1 className="mb-1 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {t("Create your account")}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t("Set up your workspace to get started")}
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        disabled
        title={t("Google sign-in is coming soon")}
        className="mb-4 w-full gap-3 rounded-full"
      >
        <GoogleIcon className="text-lg" />
        {t("Continue with Google")}
      </Button>

      <div className="relative mb-6 flex items-center">
        <div className="grow border-t border-border" />
        <span className="px-4 text-sm text-muted-foreground">{t("or")}</span>
        <div className="grow border-t border-border" />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Name")}</FormLabel>
                <FormControl>
                  <Input
                    id="name"
                    placeholder={t("Your name")}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Email")}</FormLabel>
                <FormControl>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t("you@example.com")}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("Password")}</FormLabel>
                <FormControl>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="mt-1 w-full rounded-full bg-gradient-to-b from-primary to-primary/80 py-3.5 shadow-sm hover:opacity-90 active:scale-[0.98]"
          >
            {form.formState.isSubmitting
              ? t("Creating account...")
              : t("Create account")}
          </Button>

          <p className="mt-1 text-center text-sm text-muted-foreground">
            {t("Already have an account?")}{" "}
            <a
              href={inviteId ? `/login?inviteId=${inviteId}` : "/login"}
              className="font-semibold text-foreground hover:underline"
            >
              {t("Sign in")}
            </a>
          </p>
        </form>
      </Form>
    </div>
  )
}

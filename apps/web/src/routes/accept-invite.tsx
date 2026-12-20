import { createFileRoute, useNavigate, Link } from "@tanstack/react-router"
import { useQuery, useMutation } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/button"
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@workspace/ui/components/empty"
import { MailCheckIcon, MessageCircleIcon } from "lucide-react"
import { toast } from "sonner"
import { getCurrentUser } from "@/lib/auth"
import {
  getInvitationById,
  acceptInvitation,
} from "@/features/team/hooks/use-team"
import { DetailCardSkeleton } from "@/components/skeletons"
import { useT } from "@/lib/i18n"
import { roleLabel } from "@/lib/i18n/labels"

export const Route = createFileRoute("/accept-invite")({
  component: AcceptInvitePage,
  validateSearch: (search: Record<string, unknown>): { id?: string } => ({
    id: typeof search.id === "string" ? search.id : undefined,
  }),
})

function AcceptInvitePage() {
  const { id } = Route.useSearch()
  const navigate = useNavigate()
  const t = useT()
  const [accepted, setAccepted] = useState(false)

  const inviteQuery = useQuery({
    queryKey: ["invitation", id],
    queryFn: () => getInvitationById({ data: { invitationId: id! } }),
    enabled: !!id,
  })

  const userQuery = useQuery({
    queryKey: ["current-user-for-invite"],
    queryFn: () => getCurrentUser(),
  })

  const acceptMutation = useMutation({
    mutationFn: () =>
      acceptInvitation({
        data: {
          invitationId: id!,
          userId: userQuery.data!.user.id,
          userEmail: userQuery.data!.user.email,
        },
      }),
    onSuccess: () => {
      setAccepted(true)
      toast.success(t("You're in!"))
    },
    onError: (err: any) =>
      toast.error(t(err?.message ?? "Couldn't accept this invitation.")),
  })

  useEffect(() => {
    if (accepted) {
      const timer = setTimeout(() => navigate({ to: "/inbox" }), 1200)
      return () => clearTimeout(timer)
    }
  }, [accepted, navigate])

  if (!id) {
    return (
      <CenterCard>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MailCheckIcon />
            </EmptyMedia>
            <EmptyTitle>{t("Invalid invitation link")}</EmptyTitle>
            <EmptyDescription>
              {t("This link is missing its invitation id.")}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </CenterCard>
    )
  }

  if (inviteQuery.isLoading || userQuery.isLoading) {
    return (
      <CenterCard>
        <DetailCardSkeleton />
      </CenterCard>
    )
  }

  const invite = inviteQuery.data
  if (!invite || invite.status !== "pending") {
    return (
      <CenterCard>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <MailCheckIcon />
            </EmptyMedia>
            <EmptyTitle>
              {invite
                ? t("This invitation is no longer valid")
                : t("Invitation not found")}
            </EmptyTitle>
            <EmptyDescription>
              {t("Ask whoever invited you to send a new one.")}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </CenterCard>
    )
  }

  const user = userQuery.data?.user
  const emailMismatch =
    user && invite.emailMatches === false

  return (
    <CenterCard>
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MessageCircleIcon />
          </EmptyMedia>
          <EmptyTitle>
            {t("Join {organizationName}", {
              organizationName: invite.organizationName,
            })}
          </EmptyTitle>
          <EmptyDescription>
            {t("{email} was invited as", { email: invite.email })}{" "}
            <strong>{roleLabel(invite.role ?? "Viewer", t)}</strong>.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          {accepted ? (
            <p className="text-sm text-muted-foreground">
              {t("Redirecting you in…")}
            </p>
          ) : !user ? (
            <div className="flex gap-2">
              <Button render={<Link to="/login" search={{ inviteId: id }} />} nativeButton={false}>
                {t("Log in")}
              </Button>
              <Button
                variant="outline"
                render={<Link to="/signup" search={{ inviteId: id }} />}
              >
                {t("Create account")}
              </Button>
            </div>
          ) : emailMismatch ? (
            <p className="text-sm text-muted-foreground">
              {t(
                "You're signed in as {userEmail}, but this invite was sent to {inviteEmail}. Log out and use the right account to accept it.",
                { userEmail: user.email, inviteEmail: invite.email }
              )}
            </p>
          ) : (
            <Button
              disabled={acceptMutation.isPending}
              onClick={() => acceptMutation.mutate()}
            >
              {acceptMutation.isPending
                ? t("Joining…")
                : t("Accept and join {organizationName}", {
                    organizationName: invite.organizationName,
                  })}
            </Button>
          )}
        </EmptyContent>
      </Empty>
    </CenterCard>
  )
}

function CenterCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm">{children}</div>
    </div>
  )
}

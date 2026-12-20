import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import {
  serverCreateGroup,
  serverUpdateGroupParticipants,
  serverUpdateGroupSettings,
  serverLeaveGroup,
  serverGroupInviteLink,
  serverToggleGroupEphemeral,
} from "@/lib/wa-server"
import { useI18n } from "@/lib/i18n"

export function useCreateGroup(_workspaceId: string) {
  const { t } = useI18n()
  return useMutation({
    mutationFn: (vars: {
      sessionId: string
      subject: string
      participants: string[]
    }) => serverCreateGroup({ data: vars }),
    onError: (err: any) =>
      toast.error(err?.message ?? t("Couldn't create the group.")),
  })
}

/** Add/remove/promote/demote members + subject/description/settings edits
 * + leaving + the invite link — everything the contact-info panel's group
 * view needs, sharing one query-invalidation strategy (group members +
 * conversations both depend on this). */
export function useGroupActions(workspaceId: string, groupJid: string | null) {
  const { t } = useI18n()
  const queryClient = useQueryClient()

  function invalidate() {
    queryClient.invalidateQueries({ queryKey: ["group-members", workspaceId, groupJid] })
    queryClient.invalidateQueries({ queryKey: ["conversations", workspaceId] })
    queryClient.invalidateQueries({ queryKey: ["conversations", workspaceId, "paged"] })
  }

  const updateParticipants = useMutation({
    mutationFn: (vars: {
      sessionId: string
      participants: string[]
      action: "add" | "remove" | "promote" | "demote"
    }) =>
      serverUpdateGroupParticipants({
        data: { sessionId: vars.sessionId, groupJid: groupJid!, participants: vars.participants, action: vars.action },
      }),
    onSuccess: (_res, vars) => {
      invalidate()
      const verb = { add: t("added"), remove: t("removed"), promote: t("promoted"), demote: t("demoted") }[vars.action]
      toast.success(
        vars.participants.length > 1
          ? t("Participants {verb}", { verb })
          : t("Participant {verb}", { verb })
      )
    },
    onError: (err: any) => toast.error(err?.message ?? t("Couldn't update participants.")),
  })

  const updateSettings = useMutation({
    mutationFn: (vars: {
      sessionId: string
      subject?: string
      description?: string
      setting?: "announcement" | "not_announcement" | "locked" | "unlocked"
    }) =>
      serverUpdateGroupSettings({
        data: { sessionId: vars.sessionId, groupJid: groupJid!, subject: vars.subject, description: vars.description, setting: vars.setting },
      }),
    onSuccess: () => {
      invalidate()
      toast.success(t("Group updated"))
    },
    onError: (err: any) => toast.error(err?.message ?? t("Couldn't update the group.")),
  })

  const leave = useMutation({
    mutationFn: (vars: { sessionId: string }) =>
      serverLeaveGroup({ data: { sessionId: vars.sessionId, groupJid: groupJid! } }),
    onSuccess: () => {
      invalidate()
      toast.success(t("Left the group"))
    },
    onError: (err: any) => toast.error(err?.message ?? t("Couldn't leave the group.")),
  })

  const inviteLink = useMutation({
    mutationFn: (vars: { sessionId: string; action: "get" | "revoke" }) =>
      serverGroupInviteLink({ data: { sessionId: vars.sessionId, groupJid: groupJid!, action: vars.action } }),
    onError: (err: any) => toast.error(err?.message ?? t("Couldn't fetch the invite link.")),
  })

  const setEphemeral = useMutation({
    mutationFn: (vars: { sessionId: string; duration: number }) =>
      serverToggleGroupEphemeral({ data: { sessionId: vars.sessionId, groupJid: groupJid!, duration: vars.duration } }),
    onSuccess: () => toast.success(t("Disappearing messages updated")),
    onError: (err: any) => toast.error(err?.message ?? t("Couldn't update disappearing messages.")),
  })

  return { updateParticipants, updateSettings, leave, inviteLink, setEphemeral }
}

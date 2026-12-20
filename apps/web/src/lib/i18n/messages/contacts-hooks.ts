const messages: Record<string, string> = {
  // ── server error messages / fallbacks (use-contacts.ts) ──
  "Contact not found.": "Contato não encontrado.",
  "Couldn't save the note. Please try again.":
    "Não foi possível salvar a nota. Tente novamente.",
  "Couldn't update the contact. Please try again.":
    "Não foi possível atualizar o contato. Tente novamente.",
  "Choose either a user or a team, not both.":
    "Escolha um usuário ou uma equipe, não ambos.",
  "That user is not a member of this workspace.":
    "Esse usuário não é membro deste espaço de trabalho.",
  "That team does not belong to this workspace.":
    "Essa equipe não pertence a este espaço de trabalho.",
  "Couldn't assign the contact. Please try again.":
    "Não foi possível atribuir o contato. Tente novamente.",
  "Couldn't save the contact's profile. Please try again.":
    "Não foi possível salvar o perfil do contato. Tente novamente.",
  "Couldn't update pin. Please try again.":
    "Não foi possível atualizar a fixação. Tente novamente.",
  "Couldn't update block status. Please try again.":
    "Não foi possível atualizar o status de bloqueio. Tente novamente.",
  "Couldn't delete the contact. Please try again.":
    "Não foi possível excluir o contato. Tente novamente.",
  "Couldn't delete the selected contacts. Please try again.":
    "Não foi possível excluir os contatos selecionados. Tente novamente.",
  "WhatsApp number not found.": "Número de WhatsApp não encontrado.",
  "That doesn't look like a valid phone number ({reason}).":
    "Esse número de telefone não parece válido ({reason}).",
  "A contact with this phone number already exists for this integration.":
    "Já existe um contato com este número de telefone para esta integração.",
  "Couldn't create the contact. Please try again.":
    "Não foi possível criar o contato. Tente novamente.",
  "rows must be an array": "rows precisa ser uma lista.",
  "Import at most {max} rows per request.":
    "Importe no máximo {max} linhas por requisição.",
  "Already a contact": "Já é um contato",
  "Couldn't import contacts. Please try again.":
    "Não foi possível importar os contatos. Tente novamente.",

  // ── client toasts (use-block-contact.ts, use-refresh-contact-profile.ts) ──
  "Contact blocked": "Contato bloqueado",
  "Contact unblocked": "Contato desbloqueado",
  "Marked as blocked here, but WhatsApp couldn't confirm the block — check the session is connected.":
    "Marcado como bloqueado aqui, mas o WhatsApp não conseguiu confirmar o bloqueio — verifique se a sessão está conectada.",
  "Marked as unblocked here, but WhatsApp couldn't confirm the unblock — check the session is connected.":
    "Marcado como desbloqueado aqui, mas o WhatsApp não conseguiu confirmar o desbloqueio — verifique se a sessão está conectada.",
  "Couldn't update block status.": "Não foi possível atualizar o status de bloqueio.",
  "Couldn't refresh this contact's photo/about. Please try again.":
    "Não foi possível atualizar a foto/descrição deste contato. Tente novamente.",
}

export default messages

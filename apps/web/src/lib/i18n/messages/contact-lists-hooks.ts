const messages: Record<string, string> = {
  // ── server error messages (UserFacingError, translated by withSafeErrors/st) ──
  "List not found": "Lista não encontrada",
  "This list is archived and can't be changed":
    "Esta lista está arquivada e não pode ser alterada",
  "Enter a value for the rule.": "Informe um valor para a regra.",
  "Enter a valid date (YYYY-MM-DD).": "Informe uma data válida (AAAA-MM-DD).",
  "That WhatsApp group wasn't found in this workspace.":
    "Esse grupo de WhatsApp não foi encontrado neste espaço de trabalho.",
  "Custom field key can only use letters, numbers and underscores.":
    "A chave do campo personalizado só pode usar letras, números e sublinhados.",
  "Unsupported rule.": "Regra não suportada.",
  "Unsupported rule": "Regra não suportada",
  "You can add at most {max} contacts at a time.":
    "Você pode adicionar no máximo {max} contatos por vez.",
  "Smart lists are filled by their rule -- use Refresh instead":
    "Listas inteligentes são preenchidas pela própria regra -- use Atualizar em vez disso",
  "Contact not found": "Contato não encontrado",
  "Not a smart list, or it has no rule configured":
    "Não é uma lista inteligente ou não tem uma regra configurada",
  "This contact opted out themselves and can't be re-added to broadcasts.":
    "Este contato cancelou a inscrição por conta própria e não pode ser adicionado novamente aos disparos.",

  // ── server fallback messages (withSafeErrors) ──
  "Couldn't create the list. Please try again.":
    "Não foi possível criar a lista. Tente novamente.",
  "Couldn't archive the list. Please try again.":
    "Não foi possível arquivar a lista. Tente novamente.",
  "Couldn't add contacts to the list. Please try again.":
    "Não foi possível adicionar contatos à lista. Tente novamente.",
  "Couldn't remove the contact. Please try again.":
    "Não foi possível remover o contato. Tente novamente.",
  "Couldn't reassign the contact. Please try again.":
    "Não foi possível reatribuir o contato. Tente novamente.",
  "Couldn't refresh this smart list. Please try again.":
    "Não foi possível atualizar esta lista inteligente. Tente novamente.",
  "Couldn't update suppression. Please try again.":
    "Não foi possível atualizar a supressão. Tente novamente.",
  "Couldn't update broadcast settings. Please try again.":
    "Não foi possível atualizar as configurações de disparo. Tente novamente.",
}

export default messages

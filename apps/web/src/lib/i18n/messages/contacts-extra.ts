const messages: Record<string, string> = {
  // ── contacts route tabs ──
  "All contacts": "Todos os contatos",
  "Lists": "Listas",
  "Do not contact": "Não contatar",
  "Anti-ban settings": "Configurações anti-ban",

  // ── contacts table: toasts ──
  "Couldn't update the contact pin.":
    "Não foi possível atualizar a fixação do contato.",
  "Contact deleted": "Contato excluído",
  "Couldn't delete the contact.": "Não foi possível excluir o contato.",
  "Deleted {count} contact": "{count} contato excluído",
  "Deleted {count} contacts": "{count} contatos excluídos",
  "Couldn't delete the selected contacts.":
    "Não foi possível excluir os contatos selecionados.",
  "Added {added} to {listName}. Skipped {skipped} with no existing conversation.":
    "Adicionados {added} a {listName}. Ignorados {skipped} sem conversa existente.",
  "Added {added} to {listName}": "Adicionados {added} a {listName}",
  "Couldn't add contacts to the list.":
    "Não foi possível adicionar contatos à lista.",

  // ── contacts table: columns and row actions ──
  "Select all": "Selecionar todos",
  "Select row": "Selecionar linha",
  "Pin contact": "Fixar contato",
  "Unpin contact": "Desafixar contato",
  "Name": "Nome",
  "Unknown": "Desconhecido",
  "Blocked": "Bloqueado",
  "Stage": "Etapa",
  "Integration": "Integração",
  "Last Contacted": "Último contato",
  "Never": "Nunca",
  "Edit": "Editar",
  "View conversation": "Ver conversa",
  "Pin": "Fixar",
  "Unpin": "Desafixar",
  "Block": "Bloquear",
  "Unblock": "Desbloquear",
  "Delete": "Excluir",

  // ── contacts table: search and bulk actions ──
  "Search name, phone, or JID...": "Buscar nome, telefone ou JID...",
  "Search contacts": "Buscar contatos",
  "Clear search": "Limpar busca",
  "{count} selected": "{count} selecionados",
  "Add to list": "Adicionar à lista",
  "Add to static list": "Adicionar à lista estática",
  "No lists yet — create one": "Nenhuma lista ainda — crie uma",

  // ── contacts table: empty states ──
  "No contacts yet": "Nenhum contato ainda",
  "No matching contacts": "Nenhum contato correspondente",
  "Messages from WhatsApp will create contacts automatically.":
    "Mensagens do WhatsApp criarão contatos automaticamente.",
  'Nothing matches "{query}". Try a name, phone number, or JID.':
    'Nada corresponde a "{query}". Tente um nome, número de telefone ou JID.',

  // ── contacts table: footer and pagination ──
  "{count} match": "{count} resultado",
  "{count} matches": "{count} resultados",
  "{count} contact": "{count} contato",
  "{count} contacts": "{count} contatos",
  "{count} loaded": "{count} carregados",
  "Previous page": "Página anterior",
  "Next page": "Próxima página",
  "Page {page} of {total}": "Página {page} de {total}",

  // ── contacts table: delete dialogs ──
  "Delete {count} contact?": "Excluir {count} contato?",
  "Delete {count} contacts?": "Excluir {count} contatos?",
  "This permanently removes these contacts along with their conversations, messages and notes. This can't be undone.":
    "Isso remove permanentemente estes contatos, junto com suas conversas, mensagens e notas. Esta ação não pode ser desfeita.",
  "Delete {name}?": "Excluir {name}?",
  "this contact": "este contato",
  "This permanently removes the contact along with their conversation, messages and notes. This can't be undone.":
    "Isso remove permanentemente o contato, junto com sua conversa, mensagens e notas. Esta ação não pode ser desfeita.",
  "Cancel": "Cancelar",
}

export default messages

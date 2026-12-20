const messages: Record<string, string> = {
  // ── inbox layout / header ──
  "Back to conversations": "Voltar para as conversas",
  "Unknown": "Desconhecido",
  "Resolved": "Resolvido",
  "Pin conversation": "Fixar conversa",
  "Unpin conversation": "Desafixar conversa",
  "Mute conversation": "Silenciar conversa",
  "Unmute conversation": "Reativar notificações da conversa",
  "Archive conversation": "Arquivar conversa",
  "Unarchive conversation": "Desarquivar conversa",
  "Reopen": "Reabrir",
  "Mark resolved": "Marcar como resolvida",
  "Hide contact details": "Ocultar dados do contato",
  "Show contact details": "Mostrar dados do contato",
  "Select a conversation": "Selecione uma conversa",
  "Pick a conversation from the list to view messages and reply.":
    "Escolha uma conversa na lista para ver as mensagens e responder.",

  // ── convert to deal (toasts) ──
  "Deal created — added to the first pipeline stage":
    "Negócio criado — adicionado à primeira etapa do funil",
  "This contact already has a deal in the pipeline":
    "Este contato já tem um negócio no funil",
  "Only direct conversations can be converted to a deal":
    "Apenas conversas diretas podem ser convertidas em negócio",
  "Couldn't create the deal. Please try again.":
    "Não foi possível criar o negócio. Tente novamente.",

  // ── conversation list: time + previews ──
  "Yesterday": "Ontem",
  "No messages yet": "Nenhuma mensagem ainda",
  "You: {message}": "Você: {message}",
  "Message": "Mensagem",
  "Image": "Imagem",
  "Video": "Vídeo",
  "Audio": "Áudio",
  "Document": "Documento",
  "Sticker": "Figurinha",
  "Poll": "Enquete",
  "Location": "Localização",
  "Contact card": "Cartão de contato",
  "Template": "Modelo",

  // ── conversation list: search, new chat, tabs ──
  "Search conversations…": "Buscar conversas…",
  "Start something new": "Começar algo novo",
  "New conversation": "Nova conversa",
  "New group": "Novo grupo",
  "All": "Todas",
  "Direct": "Diretas",
  "Groups": "Grupos",
  "Unread": "Não lidas",
  "Pinned": "Fixadas",
  "Archived": "Arquivadas",
  "{count} conversations": "{count} conversas",
  "{count} direct chats": "{count} conversas diretas",

  // ── conversation list: empty states ──
  "No conversations yet": "Nenhuma conversa ainda",
  "No archived conversations": "Nenhuma conversa arquivada",
  "No matches": "Nenhum resultado",
  "Your number is connected. Chats will appear here as messages come in — history may still be syncing.":
    "Seu número está conectado. As conversas aparecerão aqui conforme as mensagens chegarem — o histórico pode ainda estar sincronizando.",
  "Connect a WhatsApp integration to start receiving messages.":
    "Conecte uma integração de WhatsApp para começar a receber mensagens.",
  "Conversations you archive will show up here.":
    "As conversas que você arquivar aparecerão aqui.",
  "Try a different search term or filter.":
    "Tente outro termo de busca ou outro filtro.",
  "Connect your first number": "Conecte seu primeiro número",
  "Manage integrations": "Gerenciar integrações",

  // ── conversation row actions ──
  "More actions": "Mais ações",
  "Mark as read": "Marcar como lida",
  "Mark as unread": "Marcar como não lida",
  "Mute": "Silenciar",
  "Unmute": "Reativar notificações",
  "Archive": "Arquivar",
  "Unarchive": "Desarquivar",
  "Loading…": "Carregando…",
  "Next conversations": "Próximas conversas",

  // ── inbox search popover ──
  "Search messages": "Buscar mensagens",
  "Search messages...": "Buscar mensagens...",
  "Search failed": "Falha na busca",
  "Something went wrong while searching.": "Algo deu errado durante a busca.",
  "No results": "Nenhum resultado",
  "Search by meaning": "Buscar por significado",
  "Try a different search term.": "Tente outro termo de busca.",
  "Find conversations even without exact words.":
    "Encontre conversas mesmo sem as palavras exatas.",
  "{percent}% match": "{percent}% de correspondência",

  // ── contact info panel: shared ──
  "Save": "Salvar",
  "Cancel": "Cancelar",
  "Disappearing messages": "Mensagens temporárias",
  "Off": "Desativado",
  "24 hours": "24 horas",
  "7 days": "7 dias",
  "90 days": "90 dias",
  "Disappearing messages updated": "Mensagens temporárias atualizadas",
  "Couldn't update disappearing messages.":
    "Não foi possível atualizar as mensagens temporárias.",
  "No linked chat": "Nenhuma conversa vinculada",

  // ── contact info panel: group ──
  "Group": "Grupo",
  "Rename group": "Renomear grupo",
  "Members": "Membros",
  "Sync members": "Sincronizar membros",
  "Synced {count} member": "Sincronizado {count} membro",
  "Synced {count} members": "Sincronizados {count} membros",
  "Couldn't sync group members.":
    "Não foi possível sincronizar os membros do grupo.",
  "Add by phone number": "Adicionar por número de telefone",
  "Add": "Adicionar",
  "Loading members…": "Carregando membros…",
  "No members synced yet.": "Nenhum membro sincronizado ainda.",
  "Member actions": "Ações do membro",
  "Remove as admin": "Remover como administrador",
  "Make admin": "Tornar administrador",
  "Remove from group": "Remover do grupo",
  "Invite link": "Link de convite",
  "Copy invite link": "Copiar link de convite",
  "Invite link copied": "Link de convite copiado",
  "Get invite link": "Obter link de convite",
  "Reset link": "Redefinir link",
  "Invite link reset": "Link de convite redefinido",
  "Leave group": "Sair do grupo",
  "Leave {group}?": "Sair de {group}?",
  "this group": "este grupo",
  "You'll stop receiving messages from this group until someone adds you back.":
    "Você deixará de receber mensagens deste grupo até que alguém o adicione de volta.",

  // ── contact info panel: contact ──
  "Unknown contact": "Contato desconhecido",
  "Refresh photo": "Atualizar foto",
  "Refresh photo & about from WhatsApp":
    "Atualizar foto e recado do WhatsApp",
  "Refresh photo & about": "Atualizar foto e recado",
  "Refreshing…": "Atualizando…",
  "Pin contact": "Fixar contato",
  "Unpin contact": "Desafixar contato",
  "Block contact": "Bloquear contato",
  "Unblock contact": "Desbloquear contato",
  "Blocked": "Bloqueado",
  "Assigned to": "Atribuído a",
  "Unassigned": "Não atribuído",
  "Team: {name}": "Equipe: {name}",
  "Assignment updated": "Atribuição atualizada",
  "Contact updated": "Contato atualizado",
  "Convert to deal": "Converter em negócio",
  "Name": "Nome",
  "Lifecycle stage": "Etapa do ciclo de vida",
  "Tags": "Tags",
  "View full contact record": "Ver ficha completa do contato",
  "Notes": "Notas",
  "Add a note about this contact…": "Adicione uma nota sobre este contato…",
  "Add note": "Adicionar nota",
  "No notes yet.": "Nenhuma nota ainda.",
  "Older notes": "Notas anteriores",
}

export default messages

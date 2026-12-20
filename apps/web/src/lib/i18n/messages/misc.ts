const messages: Record<string, string> = {
  // ── root shell / error boundaries ──
  "Page not found": "Página não encontrada",
  "The page you're looking for doesn't exist or was moved.":
    "A página que você está procurando não existe ou foi movida.",
  "Back to inbox": "Voltar para a caixa de entrada",
  "Something went wrong": "Algo deu errado",
  "An unexpected error occurred.": "Ocorreu um erro inesperado.",
  "Try again": "Tentar novamente",

  // ── worker entry rate limiting ──
  "Too many requests. Please slow down and try again shortly.":
    "Muitas requisições. Aguarde um momento e tente novamente.",

  // ── shared nav / user menu ──
  "Couldn't sign you out. Please try again.":
    "Não foi possível sair. Tente novamente.",
  "User": "Usuário",
  "Account": "Conta",

  // ── server errors (UserFacingError / withSafeErrors fallbacks) ──
  "Couldn't assign the conversation. Please try again.":
    "Não foi possível atribuir a conversa. Tente novamente.",
  "Couldn't delete the deal. Please try again.":
    "Não foi possível excluir o negócio. Tente novamente.",
  "Couldn't mark as read. Please try again.":
    "Não foi possível marcar como lida. Tente novamente.",
  "Couldn't update the conversation. Please try again.":
    "Não foi possível atualizar a conversa. Tente novamente.",
  "Couldn't update the deal. Please try again.":
    "Não foi possível atualizar o negócio. Tente novamente.",
  "Conversation not found.": "Conversa não encontrada.",
  "No linked WhatsApp session": "Nenhuma sessão do WhatsApp vinculada",
  "No readable text found in this file.":
    "Nenhum texto legível encontrado neste arquivo.",
  "Nothing to delete.": "Nada para excluir.",
  "Stage not found.": "Etapa não encontrada.",
  "This conversation has no linked WhatsApp session.":
    "Esta conversa não tem uma sessão do WhatsApp vinculada.",
  "Unsupported file type. Upload a PDF or a text file (.txt, .md, .csv, .json, .html).":
    "Tipo de arquivo não suportado. Envie um PDF ou um arquivo de texto (.txt, .md, .csv, .json, .html).",
  "\"{name}\" is still assigned to a team member — reassign them first.":
    "\"{name}\" ainda está atribuído a um membro da equipe — reatribua-o primeiro.",

  // ── format placeholders / example coordinates (not translated) ──
  "+1 555 123 4567": "+1 555 123 4567",
  "12.9716": "12.9716",
  "77.5946": "77.5946",

  // ── example input placeholders ──
  "you@example.com": "voce@exemplo.com",
  "https://your-server.com/api/orders": "https://seu-servidor.com/api/orders",
  "https://your-server.com/webhooks/whatsapp":
    "https://seu-servidor.com/webhooks/whatsapp",
  "pricing": "precos",

  // ── internal diagnostics (never shown to end users) ──
  "Chunk size must be greater than zero":
    "O tamanho do lote deve ser maior que zero.",
  "createOrganization returned no organization":
    "createOrganization returned no organization",
  "`${res.status} ${res.statusText}`": "`${res.status} ${res.statusText}`",
}

export default messages

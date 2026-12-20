const messages: Record<string, string> = {
  // ── broadcasts page / toasts ──
  "Scheduled": "Agendados",
  "Broadcast created": "Disparo criado",
  "Couldn't create the broadcast.": "Não foi possível criar o disparo.",
  "You can't delete a broadcast while it's sending.":
    "Você não pode excluir um disparo enquanto ele está sendo enviado.",
  "Broadcast deleted": "Disparo excluído",
  "Couldn't delete the broadcast.": "Não foi possível excluir o disparo.",
  "Message scheduled": "Mensagem agendada",
  "Couldn't schedule the message.": "Não foi possível agendar a mensagem.",
  "Scheduled message cancelled": "Mensagem agendada cancelada",
  "Couldn't cancel the message.": "Não foi possível cancelar a mensagem.",

  // ── campaign list ──
  "Campaign": "Campanha",
  "Status": "Status",
  "Progress": "Progresso",
  "Scheduled / Created": "Agendado / Criado",
  "No broadcasts yet": "Nenhum disparo ainda",
  "Create one to message a group of contacts safely.":
    "Crie um para enviar mensagens a um grupo de contatos com segurança.",
  "Auto-stopped · high failures": "Parado automaticamente · muitas falhas",
  "Stopped automatically: too many sends to this list failed. That usually means stale numbers or the message is being blocked -- clean the list before trying again.":
    "Parado automaticamente: muitas tentativas de envio para esta lista falharam. Isso geralmente significa que há números desatualizados ou que a mensagem está sendo bloqueada -- limpe a lista antes de tentar novamente.",
  "campaign.status.draft": "Rascunho",
  "campaign.status.scheduled": "Agendada",
  "campaign.status.running": "Em andamento",
  "campaign.status.completed": "Concluída",
  "campaign.status.failed": "Falhou",
  "Delete broadcast \"{name}\"": "Excluir disparo \"{name}\"",
  "Delete broadcast?": "Excluir disparo?",
  "and its recipient list will be permanently removed. This can't be undone.":
    "e sua lista de destinatários serão removidos permanentemente. Isso não pode ser desfeito.",
  "Cancel": "Cancelar",
  "Delete": "Excluir",
  "{sent} sent · {failed} failed": "Enviados: {sent} · Falharam: {failed}",
  "{count} pending": "Pendentes: {count}",

  // ── create campaign dialog ──
  "New Broadcast": "Novo disparo",
  "Create Broadcast": "Criar disparo",
  "Broadcasts target a contact list, not raw contacts -- recipients are messaged one at a time with a randomized delay to keep the session safe.":
    "Disparos têm como alvo uma lista de contatos, não contatos avulsos -- os destinatários recebem mensagens um por vez, com atraso aleatório, para manter a sessão segura.",
  "Campaign name": "Nome da campanha",
  "e.g. September promo": "ex.: Promoção de setembro",
  "WhatsApp session": "Sessão do WhatsApp",
  "Loading sessions...": "Carregando sessões...",
  "Couldn't load sessions": "Não foi possível carregar as sessões",
  "No WhatsApp sessions yet": "Nenhuma sessão do WhatsApp ainda",
  "Select a session to send from": "Selecione uma sessão para enviar",
  "We couldn't load your WhatsApp sessions. Close and reopen this form to try again.":
    "Não foi possível carregar suas sessões do WhatsApp. Feche e reabra este formulário para tentar novamente.",
  "Connect WhatsApp in": "Conecte o WhatsApp em",
  "before creating a broadcast.": "antes de criar um disparo.",
  "Template": "Modelo",
  "Write my own": "Escrever a minha",
  "No templates available": "Nenhum modelo disponível",
  "Create a template first, or write your own message below.":
    "Crie um modelo primeiro ou escreva sua própria mensagem abaixo.",
  "Optional — selecting a template fills in the message and any attachment.":
    "Opcional — selecionar um modelo preenche a mensagem e qualquer anexo.",
  "Message": "Mensagem",
  "Hi {{firstName}}, ... -- must include {{name}}, {{firstName}} or {{phone}} so each recipient gets a personalized message.":
    "Olá {{firstName}}, ... -- deve incluir {{name}}, {{firstName}} ou {{phone}} para que cada destinatário receba uma mensagem personalizada.",
  "Includes the template's attachment.": "Inclui o anexo do modelo.",
  "Send at (optional)": "Enviar em (opcional)",
  "Pick a time in the future.": "Escolha um horário no futuro.",
  "Leave blank to start sending immediately.":
    "Deixe em branco para começar a enviar imediatamente.",
  "Contact list": "Lista de contatos",
  "Loading lists...": "Carregando listas...",
  "No contact lists yet": "Nenhuma lista de contatos ainda",
  "Select a contact list": "Selecione uma lista de contatos",
  "{count} approved": "{count} aprovados",
  "Create a": "Crie uma",
  "contact list": "lista de contatos",
  "first -- broadcasts can only target a list, never raw contacts.":
    "primeiro -- disparos só podem ter como alvo uma lista, nunca contatos avulsos.",
  "{count} eligible recipient": "{count} destinatário elegível",
  "{count} eligible recipients": "{count} destinatários elegíveis",
  "(after suppression, ownership, and cooldown filtering — not the list's raw size)":
    "(após filtragem de supressão, propriedade e tempo de espera — não é o tamanho bruto da lista)",
  "This number can send {remaining} more today":
    "Este número pode enviar mais {remaining} hoje",
  " (still warming up, {percent}% of the full limit)":
    " (ainda em aquecimento, {percent}% do limite total)",
  ". The other {count} go out over the next few days.":
    ". Os outros {count} serão enviados nos próximos dias.",
  "This list was broadcast to recently — usable again at":
    "Esta lista recebeu um disparo recentemente — utilizável novamente em",
  "This list is still aging — usable at":
    "Esta lista ainda está em maturação — utilizável em",
  "Exceeds this workspace's broadcast limit of {ceiling}. Split into multiple lists/campaigns.":
    "Excede o limite de disparos deste espaço de trabalho de {ceiling}. Divida em várias listas/campanhas.",
  "Everyone in this list is suppressed, on cooldown, or owned by another list.":
    "Todos nesta lista estão suprimidos, em tempo de espera ou pertencem a outra lista.",
  "This will message {count} people. Type":
    "Isso enviará mensagem para {count} pessoas. Digite",
  "to confirm.": "para confirmar.",
  "Creating...": "Criando...",
  "Schedule broadcast": "Agendar disparo",
  "Send now": "Enviar agora",

  // ── create scheduled dialog ──
  "Schedule Message": "Agendar mensagem",
  "Schedule a Message": "Agendar uma mensagem",
  "Send a single message to one contact at a future time.":
    "Envie uma mensagem única para um contato em um horário futuro.",
  "Select a session": "Selecione uma sessão",
  "Contact": "Contato",
  "Search by name or number": "Buscar por nome ou número",
  "Select a contact": "Selecione um contato",
  "Pick a session first": "Escolha uma sessão primeiro",
  "Send at": "Enviar em",
  "Scheduling...": "Agendando...",
  "Schedule": "Agendar",

  // ── scheduled list ──
  "No scheduled messages yet": "Nenhuma mensagem agendada ainda",
  "One-off messages you schedule for later will show up here.":
    "Mensagens avulsas que você agendar para depois aparecerão aqui.",
  "To": "Para",
  "scheduled.status.pending": "Pendente",
  "scheduled.status.sent": "Enviada",
  "scheduled.status.failed": "Falhou",
  "scheduled.status.cancelled": "Cancelada",
  "Cancel scheduled message?": "Cancelar mensagem agendada?",
  "This message to {to} will not be sent. This can't be undone.":
    "Esta mensagem para {to} não será enviada. Isso não pode ser desfeito.",
  "Keep it": "Manter",
  "Cancel message": "Cancelar mensagem",
}

export default messages

const messages: Record<string, string> = {
  // ── settings page (workspace / team / webhooks tabs) ──
  "Workspace": "Espaço de trabalho",
  "Team": "Equipe",
  "Webhooks": "Webhooks",
  "Basic details for this workspace. Manage who has access and what they can do from the Team tab.":
    "Detalhes básicos deste espaço de trabalho. Gerencie quem tem acesso e o que cada um pode fazer na aba Equipe.",
  "Name": "Nome",
  "Members": "Membros",
  "Invite teammates and control what each role can do.":
    "Convide colegas e controle o que cada cargo pode fazer.",
  "Roles": "Cargos",
  "Assignment teams": "Equipes de atribuição",
  "Get signed HTTP callbacks for message events.":
    "Receba callbacks HTTP assinados para eventos de mensagem.",
  "Role created": "Cargo criado",
  "Role updated": "Cargo atualizado",
  "Role deleted": "Cargo excluído",
  "Couldn't create the role.": "Não foi possível criar o cargo.",
  "Couldn't update the role.": "Não foi possível atualizar o cargo.",
  "Couldn't delete the role.": "Não foi possível excluir o cargo.",
  "Team created": "Equipe criada",
  "Team members updated": "Membros da equipe atualizados",
  "Member removed": "Membro removido",
  "Invitation sent": "Convite enviado",
  "Couldn't send the invitation.": "Não foi possível enviar o convite.",
  "Invitation canceled": "Convite cancelado",
  "Couldn't cancel the invitation.":
    "Não foi possível cancelar o convite.",
  "Webhook created": "Webhook criado",
  "Signing secret (shown once): {secret}":
    "Segredo de assinatura (exibido uma única vez): {secret}",
  "Copy": "Copiar",
  "Signing secret copied": "Segredo de assinatura copiado",
  "Couldn't create the webhook.": "Não foi possível criar o webhook.",
  "Couldn't update the webhook.": "Não foi possível atualizar o webhook.",
  "Webhook deleted": "Webhook excluído",
  "Couldn't delete the webhook.": "Não foi possível excluir o webhook.",

  // ── account form ──
  "Please choose an image file (JPG, PNG, WebP…).":
    "Escolha um arquivo de imagem (JPG, PNG, WebP…).",
  "Couldn't upload that image.": "Não foi possível enviar essa imagem.",
  "Profile photo": "Foto do perfil",
  "Uploading…": "Enviando…",
  "Upload photo": "Enviar foto",
  "Remove": "Remover",
  "JPG, PNG or WebP, up to 5 MB.": "JPG, PNG ou WebP, até 5 MB.",
  "Your name": "Seu nome",
  "Email": "E-mail",
  "Saving…": "Salvando…",
  "Save changes": "Salvar alterações",

  // ── auto-reply list ──
  "No auto-reply rules yet": "Nenhuma resposta automática ainda",
  "Add one to reply to keywords automatically.":
    "Adicione uma para responder a palavras-chave automaticamente.",
  "Keyword": "Palavra-chave",
  "Match": "Correspondência",
  "Context": "Contexto",
  "Reply": "Resposta",
  "Contains": "Contém",
  "Exact match": "Correspondência exata",
  "Regex": "Regex",
  "All chats": "Todas as conversas",
  "Direct only": "Somente diretas",
  "Groups only": "Somente grupos",
  'Disable rule "{keyword}"': 'Desativar regra "{keyword}"',
  'Enable rule "{keyword}"': 'Ativar regra "{keyword}"',
  "On": "Ligado",
  "Off": "Desligado",
  'Edit rule "{keyword}"': 'Editar regra "{keyword}"',
  "Delete auto-reply rule?": "Excluir resposta automática?",
  "This will permanently delete the rule for “{keyword}”. This can’t be undone.":
    "Isso vai excluir permanentemente a regra para “{keyword}”. Não é possível desfazer.",
  "Cancel": "Cancelar",
  "Delete": "Excluir",

  // ── create/edit auto-reply sheet ──
  "New Rule": "Nova regra",
  "Edit Auto-Reply Rule": "Editar resposta automática",
  "Create Auto-Reply Rule": "Criar resposta automática",
  "Reply automatically when an incoming message matches a keyword.":
    "Responda automaticamente quando uma mensagem recebida corresponder a uma palavra-chave.",
  "e.g. pricing": "ex.: preços",
  "Match type": "Tipo de correspondência",
  "Applies to session": "Aplica-se à sessão",
  "Every session": "Todas as sessões",
  "Reply text": "Texto da resposta",
  "Saving...": "Salvando...",
  "Create rule": "Criar regra",

  // ── create webhook sheet ──
  "New Webhook": "Novo webhook",
  "Create Webhook": "Criar webhook",
  "We'll POST a signed JSON payload to this URL for each event you subscribe to.":
    "Enviaremos um payload JSON assinado via POST para esta URL a cada evento que você assinar.",
  "Endpoint URL": "URL do endpoint",
  "Events": "Eventos",
  "Message received": "Mensagem recebida",
  "Message sent": "Mensagem enviada",
  "Creating…": "Criando…",
  "Create webhook": "Criar webhook",

  // ── notification settings ──
  "Your browser doesn't support desktop notifications.":
    "Seu navegador não oferece suporte a notificações na área de trabalho.",
  "Notifications are blocked for this site. Allow them in your browser's site settings first.":
    "As notificações estão bloqueadas para este site. Permita-as nas configurações do site no navegador primeiro.",
  "Desktop notifications need permission from your browser to turn on.":
    "As notificações na área de trabalho precisam de permissão do navegador para serem ativadas.",
  "Desktop notifications on":
    "Notificações na área de trabalho ativadas",
  "You'll be alerted here when new WhatsApp messages come in.":
    "Você será avisado aqui quando novas mensagens do WhatsApp chegarem.",
  "Desktop notifications": "Notificações na área de trabalho",
  "Blocked by your browser — allow notifications for this site to turn it on.":
    "Bloqueadas pelo navegador — permita notificações para este site para ativar.",
  "Get a system notification when a new message arrives while you're away from this tab.":
    "Receba uma notificação do sistema quando chegar uma nova mensagem enquanto você estiver fora desta aba.",
  "Message sound": "Som das mensagens",
  "Play a short chime whenever a new message comes into the inbox.":
    "Toque um breve sinal sempre que uma nova mensagem chegar à caixa de entrada.",
  "Email digest": "Resumo por e-mail",
  "Coming soon": "Em breve",
  "A daily summary of unread conversations, sent to your email.":
    "Um resumo diário das conversas não lidas, enviado para seu e-mail.",

  // ── webhook list ──
  "No webhooks yet": "Nenhum webhook ainda",
  "Add one to receive message events on your own server.":
    "Adicione um para receber eventos de mensagem no seu próprio servidor.",
  "Disable webhook for {url}": "Desativar webhook de {url}",
  "Enable webhook for {url}": "Ativar webhook de {url}",
  "Delete webhook?": "Excluir webhook?",
  "This will stop sending events to": "Isso vai parar de enviar eventos para",
  "This can’t be undone.": "Isso não pode ser desfeito.",

  // ── server-side messages (translated by st()/t()) ──
  "Couldn't update your profile. Please try again.":
    "Não foi possível atualizar seu perfil. Tente novamente.",
  "Couldn't upload your photo. Please try again.":
    "Não foi possível enviar sua foto. Tente novamente.",
  "Couldn't save your notification preferences. Please try again.":
    "Não foi possível salvar suas preferências de notificação. Tente novamente.",
  "Couldn't create the rule. Please try again.":
    "Não foi possível criar a regra. Tente novamente.",
  "Couldn't update the rule. Please try again.":
    "Não foi possível atualizar a regra. Tente novamente.",
  "Couldn't delete the rule. Please try again.":
    "Não foi possível excluir a regra. Tente novamente.",
  "Couldn't create the webhook. Please try again.":
    "Não foi possível criar o webhook. Tente novamente.",
  "Couldn't update the webhook. Please try again.":
    "Não foi possível atualizar o webhook. Tente novamente.",
  "Couldn't delete the webhook. Please try again.":
    "Não foi possível excluir o webhook. Tente novamente.",
  "Couldn't verify the webhook URL's DNS right now. Please try again.":
    "Não foi possível verificar o DNS da URL do webhook agora. Tente novamente.",
  "Webhook URL rejected: {error}": "URL do webhook rejeitada: {error}",

  // ── auto-reply regex validation (packages/db) ──
  "Pattern can't be empty.": "O padrão não pode ficar vazio.",
  "Pattern is too long (max 200 characters).":
    "O padrão é muito longo (máximo de 200 caracteres).",
  "That isn't a valid regular expression.":
    "Essa não é uma expressão regular válida.",
  "Nested repetition like (a+)+ or (a|b)* can freeze message handling. Simplify the pattern.":
    "Repetição aninhada como (a+)+ ou (a|b)* pode travar o processamento de mensagens. Simplifique o padrão.",
  "Backreferences and lookbehind aren't allowed in auto-reply patterns.":
    "Referências anteriores e lookbehind não são permitidos em padrões de resposta automática.",

  // ── webhook URL validation details (packages/db) ──
  "Invalid URL": "URL inválida",
  "Only http/https URLs are allowed":
    "Apenas URLs http/https são permitidas",
  "URL credentials are not allowed":
    "Credenciais na URL não são permitidas",
  "Invalid URL hostname": "Host da URL inválido",
  "IPv6 literals are not allowed":
    "Endereços IPv6 literais não são permitidos",
  "URL targets a private or link-local IP address":
    "A URL aponta para um endereço IP privado ou link-local",
  "URL targets a reserved/private host":
    "A URL aponta para um host reservado/privado",
  "URL CNAME targets a reserved/private host":
    "O CNAME da URL aponta para um host reservado/privado",
  "Malformed DNS A record": "Registro DNS A malformado",
  "Malformed DNS AAAA record": "Registro DNS AAAA malformado",
  "URL hostname resolves to a private or reserved IP address":
    "O host da URL resolve para um endereço IP privado ou reservado",
  "URL hostname did not resolve to any public IP address":
    "O host da URL não resolveu para nenhum endereço IP público",
  "Failed to verify hostname DNS records":
    "Falha ao verificar os registros DNS do host",
}

export default messages

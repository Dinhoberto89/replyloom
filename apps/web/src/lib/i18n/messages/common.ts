const common: Record<string, string> = {
  // ── packages/ui primitives ──
  "Close": "Fechar",
  "Toggle theme": "Alternar tema",
  "Toggle Sidebar": "Alternar barra lateral",
  "Sidebar": "Barra lateral",
  "Displays the mobile sidebar.": "Exibe a barra lateral no celular.",
  "More": "Mais",
  "More pages": "Mais páginas",
  "Previous": "Anterior",
  "Next": "Próximo",
  "Go to previous page": "Ir para a página anterior",
  "Go to next page": "Ir para a próxima página",
  "Scroll to end": "Rolar até o fim",
  "Scroll to start": "Rolar até o início",
  "pagination": "Paginação",

  // ── pagination / lists ──
  "Load more": "Carregar mais",
  "Showing {shown} of {total}": "Mostrando {shown} de {total}",

  // ── automation sub-navigation (shared shell) ──
  "Library": "Biblioteca",
  "Gallery": "Galeria",
  "Templates": "Modelos",
  "Auto-Reply": "Resposta automática",
  "AI Agent": "Agente de IA",
  "Setup": "Configuração",
  "Knowledge": "Conhecimento",
  "Tools": "Ferramentas",
  "Escalations": "Escalonamentos",

  // ── language preference / account ──
  "Your name and photo, as teammates see them.":
    "Seu nome e foto, como a equipe os vê.",
  "Choose how you're alerted about new messages.":
    "Escolha como você é avisado sobre novas mensagens.",
  "Choose how the app looks and behaves for you.":
    "Escolha como o aplicativo aparece e se comporta para você.",
  "Profile updated": "Perfil atualizado",
  "Refreshing to show your changes…": "Recarregando para mostrar suas alterações…",
  "Couldn't update your profile.": "Não foi possível atualizar seu perfil.",
  "Couldn't save your notification preferences.":
    "Não foi possível salvar suas preferências de notificação.",

  // ── server-side messages (translated by st()/t()) ──
  "Something went wrong. Please try again.":
    "Algo deu errado. Tente novamente.",
  "Unauthorized": "Não autorizado.",
  "You do not have permission to perform this action.":
    "Você não tem permissão para realizar esta ação.",
  "Invalid page cursor. Please refresh.":
    "Cursor de página inválido. Recarregue a página.",
  "Too many attempts. Please wait a minute and try again.":
    "Muitas tentativas. Aguarde um minuto e tente novamente.",
  "Couldn't create your account. Please try again.":
    "Não foi possível criar sua conta. Tente novamente.",
  "Couldn't sign you in. Please try again.":
    "Não foi possível entrar. Tente novamente.",
  "This invitation no longer exists.": "Este convite não existe mais.",
  "This invitation has already been used or canceled.":
    "Este convite já foi usado ou cancelado.",
  "This invitation has expired.": "Este convite expirou.",
  "This invitation was sent to a different email address.":
    "Este convite foi enviado para outro endereço de e-mail.",
  "Couldn't send the invitation email.":
    "Não foi possível enviar o e-mail de convite.",
  "WhatsApp worker request failed ({status}).":
    "A requisição ao motor do WhatsApp falhou ({status}).",
  "You need to sign in again.": "Você precisa entrar novamente.",
  "Name can't be empty.": "O nome não pode ficar vazio.",
  "Please choose a JPG, PNG, WebP or GIF image.":
    "Escolha uma imagem JPG, PNG, WebP ou GIF.",
  "No image data received.": "Nenhum dado de imagem recebido.",
  "That image is too large (max 5 MB).":
    "Essa imagem é muito grande (máximo de 5 MB).",
  "WhatsApp number not found in this workspace.":
    "Número de WhatsApp não encontrado neste espaço de trabalho.",
  "Webhook URLs must use https://": "As URLs de webhook devem usar https://",

  // ── Better Auth API errors (common) ──
  "Invalid email or password": "E-mail ou senha inválidos.",
  "Invalid email or password.": "E-mail ou senha inválidos.",
  "User already exists": "Já existe uma conta com este e-mail.",
  "User already exists.": "Já existe uma conta com este e-mail.",
  "Invalid email": "E-mail inválido.",
  "Invalid password": "Senha inválida.",
  "Password too short": "A senha é muito curta.",
  "Password too long": "A senha é muito longa.",
  "Email already exists": "Este e-mail já está cadastrado.",
  "Email not verified": "E-mail não verificado.",
  "Invalid token": "Token inválido.",
  "Session expired": "Sessão expirada.",

  // ── navigation / shell ──
  "Inbox": "Caixa de entrada",
  "Contacts": "Contatos",
  "Pipeline": "Funil",
  "Broadcasts": "Disparos",
  "Automation": "Automação",
  "Integrations": "Integrações",
  "Settings": "Configurações",
  "Get Help": "Ajuda",
  "Account": "Conta",
  "Notifications": "Notificações",
  "Preferences": "Preferências",
  "Log out": "Sair",
  "User": "Usuário",
  "Profile": "Perfil",
  "Workspaces": "Espaços de trabalho",
  "Search": "Buscar",
  "Page not found": "Página não encontrada",
  "The page you're looking for doesn't exist or was moved.":
    "A página que você procura não existe ou foi movida.",
  "Back to inbox": "Voltar para a caixa de entrada",
  "Something went wrong": "Algo deu errado",
  "An unexpected error occurred.": "Ocorreu um erro inesperado.",
  "Try again": "Tentar novamente",
  "Couldn't sign you out. Please try again.":
    "Não foi possível sair. Tente novamente.",
  "Replyloom: open-source, self-hosted WhatsApp CRM and shared team inbox on Cloudflare.":
    "Replyloom: CRM de WhatsApp e caixa de entrada compartilhada para equipes, open-source e auto-hospedado na Cloudflare.",

  // ── language preference ──
  "Language": "Idioma",
  "Interface language": "Idioma da interface",
  "Choose the language used across the app.":
    "Escolha o idioma usado em todo o aplicativo.",
  "Português (Brasil)": "Português (Brasil)",
  "English": "English",
  "Language updated": "Idioma atualizado",

  // ── roles (stored values stay in English; only display labels translate) ──
  "role.owner": "Proprietário",
  "role.admin": "Administrador",
  "role.agent": "Atendente",
  "role.viewer": "Visualizador",

  // ── contact lifecycle stages (stored lowercase) ──
  "lifecycle.lead": "Lead",
  "lifecycle.active": "Ativo",
  "lifecycle.customer": "Cliente",
  "lifecycle.churned": "Inativo",

  // ── form validation (lib/schemas.ts, shown through FormMessage) ──
  "Email is required": "O e-mail é obrigatório.",
  "Invalid email address": "Endereço de e-mail inválido.",
  "Password is required": "A senha é obrigatória.",
  "Name is required": "O nome é obrigatório.",
  "Password must be at least 8 characters":
    "A senha deve ter pelo menos 8 caracteres.",
  "Workspace name is required": "O nome do espaço de trabalho é obrigatório.",
  "Please select a WhatsApp integration":
    "Selecione uma integração de WhatsApp.",
  "Phone number is required": "O número de telefone é obrigatório.",
  "Role is required": "O cargo é obrigatório.",
  "URL is required": "A URL é obrigatória.",
  "Please enter a valid URL": "Informe uma URL válida.",
  "Select at least one event": "Selecione pelo menos um evento.",
  "Title is required": "O título é obrigatório.",
  "Please select a contact": "Selecione um contato.",
  "Please select a stage": "Selecione uma etapa.",
  "Please select a session": "Selecione uma sessão.",
  "Message is required": "A mensagem é obrigatória.",
  "Send time is required": "O horário de envio é obrigatório.",
  "Campaign name is required": "O nome da campanha é obrigatório.",
  "Please select a contact list": "Selecione uma lista de contatos.",
  "Keyword is required": "A palavra-chave é obrigatória.",
  "Reply text is required": "O texto da resposta é obrigatório.",
  "Please enter a search term": "Digite um termo de busca.",
  "Role name is required": "O nome do cargo é obrigatório.",
  "Personalize the message -- include {{name}}, {{firstName}} or {{phone}} so each recipient gets a different text.":
    "Personalize a mensagem -- inclua {{name}}, {{firstName}} ou {{phone}} para que cada destinatário receba um texto diferente.",

  // ── agent / AI settings ──
  "On": "Ativo",
  "Off": "Inativo",
  "Active": "Ativo",
  "Standing by": "Em espera",
  "Business name": "Nome da empresa",
  "e.g. Acme Coffee Roasters": "ex. Acme Coffee Roasters",
  "How the agent introduces itself.": "Como o agente se apresenta.",
  "Reply in groups": "Responder em grupos",
  "Off by default — it only answers private chats.":
    "Desativado por padrão — responde apenas a chats privados.",
  "Enable AI agent": "Habilitar agente de IA",
  "What you support": "O que você suporta",
  "Custom system prompt": "Prompt de sistema personalizado",
  "Add business-specific instructions for how the AI should respond. These are added to the support agent's base rules and knowledge grounding.":
    "Adicione instruções específicas do negócio para como a IA deve responder. Elas são adicionadas às regras base do agente de suporte e ao grounding de conhecimento.",
  "Example:\\n- Be warm and concise.\\n- Always mention our 30-day return policy for refund questions.\\n- Ask for the order number before checking an order.":
    "Exemplo:\\n- Seja caloroso e conciso.\\n- Sempre mencione nossa política de devolução de 30 dias para questões de reembolso.\\n- Peça o número do pedido antes de verificar um pedido.",
  "Do not include API keys, passwords, or other secrets.":
    "Não inclua chaves de API, senhas ou outros segredos.",
  "Agent settings saved": "Configurações do agente salvas",
  "Saving…": "Salvando…",

  // ── agent escalations ──
  "Human hand-offs": "Transferências para humano",
  "waiting": "aguardando",
  "Reason": "Motivo",
  "Status": "Status",
  "No escalations yet": "Nenhuma escalação ainda",
  "Mark resolved": "Marcar como resolvido",

  // ── agent knowledge base ──
  "Knowledge base": "Base de conhecimento",
  "Documents your agent can answer from. The agent only ever answers from this content — anything else gets handed to a human.":
    "Documentos dos quais seu agente pode responder. O agente só responde com base neste conteúdo — qualquer outra coisa é encaminhada a um humano.",
  "Source name": "Nome da fonte",
  "e.g. shipping-policy": "ex. shipping-policy",
  "Document ID (optional)": "ID do documento (opcional)",
  "Re-uploading the same ID replaces it": "Re-enviando o mesmo ID substitui",
  "Document content": "Conteúdo do documento",
  "Paste the doc the agent should know — policies, FAQs, product specs…":
    "Cole o documento que o agente deve saber — políticas, perguntas frequentes, especificações de produtos…",
  "characters": "caracteres",
  "Upload file": "Enviar arquivo",
  "Ingest document": "Ingerir documento",
  "No documents yet": "Nenhum documento ainda",
  "Ingest your policies and FAQs above so the agent can answer from them.":
    "Ingira suas políticas e perguntas frequentes acima para que o agente possa responder com base nelas.",
  "Source": "Fonte",
  "Document ID": "ID do documento",
  "Chunks": "Fragmentos",
  "Remove document?": "Remover documento?",
  "Remove": "Remover",

  // ── agent test ──
  "Try it": "Experimente",
  "Test": "Testar",
  "Cached": "Em cache",
  "Refused — ": "Recusado — ",
  "source": "fonte",
  "Prompt only": "Apenas prompt",
  "(no reply)": "(sem resposta)",
  "Tools: ": "Ferramentas: ",

  // ── scheduled messages ──
  "Schedule Message": "Agendar mensagem",
  "Schedule a Message": "Agendar uma mensagem",
  "Send a single message to one contact at a future time.":
    "Enviar uma única mensagem para um contato em um horário futuro.",
  "Pick a session first": "Escolha uma sessão primeiro",
  "Pick a time in the future.": "Escolha um horário no futuro.",
  "Scheduling...": "Agendando...",

  // ── broadcasts scheduled list ──
  "No scheduled messages yet": "Nenhuma mensagem agendada ainda",
  "One-off messages you schedule for later will show up here.":
    "Mensagens avulsas que você agenda para depois aparecerão aqui.",
  "Cancel scheduled message?": "Cancelar mensagem agendada?",
  "This message to {jid} will not be sent. This can't be undone.":
    "Esta mensagem para {jid} não será enviada. Isso não pode ser desfeito.",
  "Keep it": "Manter",
  "Cancel message": "Cancelar mensagem",

  // ── sending limits ──
  "Daily sending limit per number": "Limite diário de envio por número",
  "New numbers warm up gradually: 10% of the full limit for the first 3 days, then 25%, 50%, 75%, and 100% after 4 weeks. Broadcast messages over today's limit wait and go out the next day. They are never dropped.":
    "Novos números aquecem gradualmente: 10% do limite completo nos primeiros 3 dias, depois 25%, 50%, 75% e 100% após 4 semanas. Mensagens de disparo acima do limite de hoje aguardam e saem no dia seguinte. Elas nunca são descartadas.",
  "Fully warmed": "Totalmente aquecido",
  "{pct}% of limit": "{pct}% do limite",
  "resets {time}": "reinicia em {time}",
  "{remaining} left": "{remaining} restante(s)",

  // ── suppression tab ──
  "Search suppressed contacts...": "Pesquisar contatos suprimidos...",
  "Contacts here never receive broadcasts — replying to STOP adds them automatically.":
    "Contatos aqui nunca recebem disparos — responder com STOP os adiciona automaticamente.",
  "No matches": "Sem correspondências",
  "Nobody is suppressed": "Ninguém está suprimido",
  'Nothing matches "{query}".': 'Nada corresponde a "{query}".',
  "Contacts who opt out or are suppressed by an admin show up here.":
    "Contatos que optam por não participar ou são suprimidos por um administrador aparecem aqui.",
  "Unknown": "Desconhecido",
  "This contact opted out themselves — only they can opt back in":
    "Este contato optou por não participar — apenas ele pode optar por participar novamente",
  "Clear": "Limpar",

  // ── inbox message actions ──
  "React": "Reagir",
  "Edit": "Editar",
  "Forward": "Encaminhar",
  "Forward to:": "Encaminhar para:",
  "Phone number or JID": "Número de telefone ou JID",
  "Pin message": "Fixar mensagem",
  "Unpin message": "Desfixar mensagem",
  "Delete message?": "Excluir mensagem?",
  "Delete for me": "Excluir para mim",
  "Delete for everyone": "Excluir para todos",
  "Message pinned": "Mensagem fixada",
  "Message unpinned": "Mensagem desfixada",
  "Couldn't update the pin. Please try again.":
    "Não foi possível atualizar a fixação. Tente novamente.",

  // ── inbox media ──
  "Pause": "Pausar",
  "Play": "Reproduzir",
  "View photo": "Ver foto",
  "Photo": "Foto",
  "{label} unavailable": "{label} indisponível",
  "Sticker": "Figurinha",
  "Document": "Documento",

  // ── inbox rich content ──
  "Poll": "Enquete",
  "Location": "Localização",
  "Contact": "Contato",
  "Shared location": "Localização compartilhada",
  "Shared contact": "Contato compartilhado",

  // ── inbox group creation ──
  "Pick which number creates the group.": "Escolha o número que cria o grupo.",
  "Give the group a name.": "Dê um nome ao grupo.",
  "Add at least one participant's phone number.":
    "Adicione pelo menos o número de telefone de um participante.",
  "{name} created — it'll appear in your inbox shortly.":
    "{name} criado — aparecerá em sua caixa de entrada em breve.",
  "New group": "Novo grupo",
  "Create a WhatsApp group from one of your connected numbers.":
    "Crie um grupo do WhatsApp a partir de um de seus números conectados.",
  "From number": "De qual número",
  "Choose a connected number": "Escolha um número conectado",
  "No connected numbers yet": "Nenhum número conectado ainda",
  "Group name": "Nome do grupo",
  "Project Falcon": "Projeto Falcão",
  "Participants (phone numbers)": "Participantes (números de telefone)",
  "Add participant": "Adicionar participante",
  "Create group": "Criar grupo",

  // ── inbox media send ──
  "Send media": "Enviar mídia",
  "Upload a new file or pick one from your gallery — any type, PDFs included.":
    "Envie um novo arquivo ou escolha um da sua galeria — qualquer tipo, PDFs incluídos.",
  "Choose a different file…": "Escolher outro arquivo…",
  "Click to upload a file": "Clique para enviar um arquivo",
  "Images, video, audio, PDF, docs, spreadsheets, archives — anything":
    "Imagens, vídeo, áudio, PDF, documentos, planilhas, arquivos — qualquer coisa",
  "Add a caption… (Enter to send)": "Adicione uma legenda… (Enter para enviar)",
  "Send {type}": "Enviar {type}",
  "photo": "foto",
  "video": "vídeo",
  "audio": "áudio",
  "document": "documento",
  "file": "arquivo",
  "attachment": "anexo",

  // ── inbox template picker ──
  "Search templates…": "Pesquisar modelos…",
  "No templates yet — add one from Automation.":
    "Nenhum modelo ainda — adicione um na Automação.",
  "No templates match.": "Nenhum modelo corresponde.",
  "Tip: type": "Dica: digite",
  "in the composer": "no compositor",

  // ── emoji category labels ──
  "Smileys & People": "Sorrisos e Pessoas",
  "Animals & Nature": "Animais e Natureza",
  "Food & Drink": "Comida e Bebida",
  "Activities": "Atividades",
  "Travel & Places": "Viagens e Locais",
  "Objects": "Objetos",
  "Symbols": "Símbolos",

  // ── inbox new conversation ──
  "Please select a WhatsApp integration first.":
    "Selecione uma integração do WhatsApp primeiro.",
  "Message sent — conversation will appear shortly.":
    "Mensagem enviada — a conversa aparecerá em breve.",
  "Failed to send message.": "Falha ao enviar a mensagem.",
  "New conversation": "Nova conversa",
  "Search a contact or enter a phone number to start chatting.":
    "Pesquise um contato ou digite um número de telefone para começar a conversar.",
  "Send from": "Enviar de",
  "Select integration": "Selecionar integração",
  "Which number to send from?": "De qual número enviar?",
  "Search contacts": "Pesquisar contatos",
  "Search by name or phone…": "Pesquisar por nome ou telefone…",
  "No contacts found. Try a different search or enter a phone number below.":
    "Nenhum contato encontrado. Tente uma pesquisa diferente ou digite um número de telefone abaixo.",
  "or enter a new number": "ou digite um número novo",
  "Phone number": "Número de telefone",
  "Change": "Alterar",
  "Sending via {label}": "Enviando via {label}",
  "This contact already has a conversation. Your message will be added to the existing thread.":
    "Este contato já tem uma conversa. Sua mensagem será adicionada ao tópico existente.",
  "Type your first message…": "Digite sua primeira mensagem…",
  "Enter to send · Shift+Enter for a new line":
    "Enter para enviar · Shift+Enter para nova linha",
  "Send message": "Enviar mensagem",
  "Emoji": "Emoji",

  // ── inbox share extras ──
  "Share more": "Compartilhar mais",
  "Send a poll, a location, or a contact card.":
    "Envie uma enquete, uma localização ou um cartão de contato.",
  "Question": "Pergunta",
  "What should we order?": "O que devemos pedir?",
  "Options": "Opções",
  "Option {n}": "Opção {n}",
  "Remove option": "Remover opção",
  "Add option": "Adicionar opção",
  "Allow multiple answers": "Permitir múltiplas respostas",
  "Send poll": "Enviar enquete",
  "Use my current location": "Usar minha localização atual",
  "Latitude": "Latitude",
  "Longitude": "Longitude",
  "Place name (optional)": "Nome do local (opcional)",
  "Address (optional)": "Endereço (opcional)",
  "Our office": "Nosso escritório",
  "123 Main St": "123 Rua Principal",
  "Send location": "Enviar localização",
  "No contacts found.": "Nenhum contato encontrado.",
  "{count} contacts": "{count} contatos",

  // ── message composer ──
  "This session isn't connected — reconnect it from Sessions to reply.":
    "Esta sessão não está conectada — reconecte-a em Sessões para responder.",
  "Attach a file": "Anexar um arquivo",
  "Type a message…": "Digite uma mensagem…",
  "Message {first}…": "Mensagem {first}…",
  "Message failed to send.": "Falha ao enviar a mensagem.",
  "Template failed to send.": "Falha ao enviar o modelo.",
  "Attachment failed to send.": "Falha ao enviar o anexo.",
  "Media failed to send.": "Falha ao enviar a mídia.",
  "Send (Enter)": "Enviar (Enter)",
  "Select with ↑↓ and Enter": "Selecionar com ↑↓ e Enter",

  // ── server error messages (translated by st() via withSafeErrors) ──
  "Session not found": "Sessão não encontrada",
  "Session worker request failed ({status}).": "A requisição ao worker da sessão falhou ({status}).",
  "Couldn't create the session. Please try again.": "Não foi possível criar a sessão. Tente novamente.",
  "Couldn't delete the session. Please try again.": "Não foi possível excluir a sessão. Tente novamente.",
  "Couldn't save the asset. Please try again.": "Não foi possível salvar o arquivo. Tente novamente.",
  "Couldn't delete the asset. Please try again.": "Não foi possível excluir o arquivo. Tente novamente.",
  "Media asset not found": "Arquivo de mídia não encontrado",
  '"Owner" is a reserved role name.': '"Proprietário" é um nome de cargo reservado.',
  "Only an Owner can grant the Owner role.": "Apenas um Proprietário pode conceder o cargo de Proprietário.",
  "That role does not belong to this workspace.": "Esse cargo não pertence a este espaço de trabalho.",
  "You can't grant a role with more access than your own.":
    "Você não pode conceder um cargo com mais acesso do que o seu.",
  "Member not found.": "Membro não encontrado.",
  "Only an Owner can change or remove another Owner.":
    "Apenas um Proprietário pode alterar ou remover outro Proprietário.",

  // ── teams ──
  "A team can have at most 500 members.":
    "Uma equipe pode ter no máximo 500 membros.",
  "Team not found.": "Equipe não encontrada.",
  "Every team member must belong to this workspace.":
    "Todo membro da equipe deve pertencer a este espaço de trabalho.",
  "Couldn't create the team. Its name might already be in use.":
    "Não foi possível criar a equipe. O nome já pode estar em uso.",
  "Couldn't update the team members.":
    "Não foi possível atualizar os membros da equipe.",

  // ── roles ──
  "Couldn't create the role. Its name might already be in use.":
    "Não foi possível criar o cargo. O nome já pode estar em uso.",
  "Role not found.": "Cargo não encontrado.",
  "The Owner role can't be edited.": "O cargo de Proprietário não pode ser editado.",

  // ── invitations/members ──
  "Couldn't send the invitation. Please try again.":
    "Não foi possível enviar o convite. Tente novamente.",
  "Couldn't cancel the invitation. Please try again.":
    "Não foi possível cancelar o convite. Tente novamente.",
  "This person is already a member of the workspace.":
    "Esta pessoa já é membro do espaço de trabalho.",
  "Workspace not found.": "Espaço de trabalho não encontrado.",
  "The built-in Owner/Admin/Agent/Viewer roles can't be deleted.":
    "Os cargos internos (Proprietário, Administrador, Atendente, Visualizador) não podem ser excluídos.",
  '"{role}" is still assigned to a team member — reassign them first.':
    'O cargo "{role}" ainda está atribuído a um membro da equipe — reatribua-o primeiro.',
  "Couldn't delete the role. Please try again.":
    "Não foi possível excluir o cargo. Tente novamente.",
  "Couldn't update this member's role. Please try again.":
    "Não foi possível atualizar o cargo deste membro. Tente novamente.",
  "Couldn't remove this member. Please try again.":
    "Não foi possível remover este membro. Tente novamente.",

  // ── invitation e-mail ──
  "You've been invited to join {org}": "Você foi convidado para participar de {org}",
  "You've been invited to join as {role}": "Você foi convidado para participar como {role}",
  "Accept invitation": "Aceitar convite",
  "This invite expires in 7 days. If the button doesn't work, copy this link:":
    "Este convite expira em 7 dias. Se o botão não funcionar, copie este link:",

  // ── templates ──
  "Couldn't create the template. A shortcut may already be in use.":
    "Não foi possível criar o modelo. O atalho pode já estar em uso.",
  "Couldn't update the template. A shortcut may already be in use.":
    "Não foi possível atualizar o modelo. O atalho pode já estar em uso.",
  "Couldn't delete the template. Please try again.":
    "Não foi possível excluir o modelo. Tente novamente.",

  // ── search ──
  "Search query is too long.": "A consulta de busca é muito longa.",
  "Search failed": "A busca falhou",
  "Search failed. Please try again.": "A busca falhou. Tente novamente.",

  // ── integrations page ──
  "Session created": "Sessão criada",
  "Session deleted": "Sessão excluída",
  "Couldn't disconnect this session. Please try again.":
    "Não foi possível desconectar esta sessão. Tente novamente.",
  "Connect WhatsApp numbers so your team can send and receive messages from one inbox.":
    "Conecte números do WhatsApp para que sua equipe possa enviar e receber mensagens de uma única caixa de entrada.",
  "No integrations yet": "Nenhuma integração ainda",
  "Add a WhatsApp number to start sending and receiving messages.":
    "Adicione um número do WhatsApp para começar a enviar e receber mensagens.",
  "Create your first integration": "Criar sua primeira integração",

  // ── search page ──
  "Semantic search across your message history — find what was said, even without the exact words.":
    "Busca semântica pelo seu histórico de mensagens — encontre o que foi dito, mesmo sem as palavras exatas.",
  "e.g. customer asking about refund": "ex. cliente perguntando sobre reembolso",

  // ── onboarding checklist ──
  "Connect a WhatsApp number": "Conectar um número do WhatsApp",
  "Link your business number to start sending and receiving.":
    "Vincule o número do seu negócio para começar a enviar e receber mensagens.",
  "Receive your first message": "Receber sua primeira mensagem",
  "Send yourself a test message to see it appear in the inbox.":
    "Envie uma mensagem de teste para você mesmo para vê-la aparecer na caixa de entrada.",
  "Set up auto-replies": "Configurar respostas automáticas",
  "Reply to keywords automatically — no coding needed.":
    "Responda a palavras-chave automaticamente — sem necessidade de código.",
  "Get started with Replyloom": "Começar com o Replyloom",
  "All done — you're ready to go!": "Tudo pronto — você pode começar!",
  "{completedCount} of {stepsLength} done — a couple more steps and you're ready.":
    "{completedCount} de {stepsLength} feitos — mais um par de etapas e você estará pronto.",
  "Collapse checklist": "Recortar lista de verificação",
  "Expand checklist": "Expandir lista de verificação",
  "Dismiss checklist": "Dispensar lista de verificação",

  // ── scheduled message statuses ──
  "pending": "pendente",
  "sent": "enviada",
  "failed": "falhou",
  "cancelled": "cancelada",

  // ── integrations components ──
  "Connect a WhatsApp Number": "Conectar um número do WhatsApp",
  "Give it a name your team will recognize — you'll scan a QR code to link it next.":
    "Dê um nome que sua equipe reconheça — você vai escanear um código QR para vinculá-lo em seguida.",
  "Name": "Nome",
  "e.g. Sales Team, Support Line": "ex. Equipe de Vendas, Linha de Suporte",
  "Phone number (optional)": "Número de telefone (opcional)",
  "e.g. +1 234 567 890": "ex. +55 11 91234-5678",
  "Continue": "Continuar",
  "Add Number": "Adicionar número",
  "Not connected — connect a number to start sending and receiving messages.":
    "Não conectado — conecte um número para começar a enviar e receber mensagens.",
  "Connecting…": "Conectando…",
  "Waiting for a QR code scan to finish linking.":
    "Aguardando a leitura do código QR para concluir a vinculação.",
  "Authenticating…": "Autenticando…",
  "Active and receiving messages.": "Ativo e recebendo mensagens.",
  "Disconnected — reconnect to resume sending and receiving.":
    "Desconectado — reconecte para retomar o envio e recebimento de mensagens.",
  "Not linked to a number yet": "Não vinculado a um número ainda",
  "View integration": "Ver integração",
  "Show QR code": "Mostrar código QR",
  "Connect": "Conectar",
  "Disconnect": "Desconectar",
  "Delete integration": "Excluir integração",
  "Disconnect {label}?": "Desconectar {label}?",
  "This integration will stop sending and receiving messages until you scan a new QR code to reconnect it.":
    "Esta integração parará de enviar e receber mensagens até que você escaneie um novo código QR para reconectá-la.",
  "Cancel": "Cancelar",
  "Delete {label}?": "Excluir {label}?",
  "This permanently deletes this integration and everything synced from it — conversations, messages, contacts, groups, campaigns and automations for this number. To pause it and keep your data, use Disconnect instead. This can't be undone.":
    "Isso exclui permanentemente esta integração e tudo sincronizado com ela — conversas, mensagens, contatos, grupos, campanhas e automações para este número. Para pausá-la e manter seus dados, use Desconectar em vez disso. Isso não pode ser desfeito.",
  "Type {label} to confirm": "Digite {label} para confirmar",
  "Connect {label}": "Conectar {label}",
  "This number is linked and syncing.": "Este número está vinculado e sincronizando.",
  "Scan this code with WhatsApp to link the number.":
    "Escaneie este código com o WhatsApp para vincular o número.",
  "Connected": "Conectado",
  "Import chat history": "Importar histórico de conversas",
  "Sync group members": "Sincronizar membros do grupo",
  "These were set when the number was linked and only apply at pairing time. To change them, delete this integration and connect the number again.":
    "Isso foi definido quando o número foi vinculado e só se aplica no momento do pareamento. Para alterar, exclua esta integração e conecte o número novamente.",
  "Bring in this number's existing conversations. On by default -- turn off to only record messages from now on.":
    "Traga as conversas existentes deste número. Ativado por padrão -- desative para registrar apenas mensagens a partir de agora.",
  "Add every group's participants as contacts automatically. Off by default -- you can always sync a specific group's members later.":
    "Adicione automaticamente os participantes de todos os grupos como contatos. Desativado por padrão -- você pode sempre sincronizar os membros de um grupo específico depois.",
  "Connection failed": "Falha na conexão",
  "Could not reach the WhatsApp service. Check your network and try again.":
    "Não foi possível alcançar o serviço do WhatsApp. Verifique sua rede e tente novamente.",
  "WhatsApp closed the connection before a QR code was ready. This can happen from network issues, WhatsApp rotating the QR, or a rejected pairing request.":
    "O WhatsApp fechou a conexão antes de um código QR estar pronto. Isso pode acontecer por problemas de rede, rotação do QR pelo WhatsApp ou uma solicitação de pareamento rejeitada.",
  "Retry connection": "Tentar conectar novamente",
  "Open WhatsApp on your phone": "Abra o WhatsApp no seu telefone",
  "Go to Settings → Linked Devices": "Vá em Configurações → Dispositivos vinculados",
  "Tap \"Link a Device\" and scan this code": "Toque em \"Vincular um dispositivo\" e escaneie este código",
  "Waiting for scan…": "Aguardando leitura…",
  "Preparing your connection…": "Preparando sua conexão…",

  // ── inbox layout ──
  "Deal created — added to the first pipeline stage":
    "Negócio criado — adicionado à primeira etapa do funil",
  "This contact already has a deal in the pipeline":
    "Este contato já tem um negócio no funil",
  "Only direct conversations can be converted to a deal":
    "Apenas conversas diretas podem ser convertidas em negócio",
  "Couldn't create the deal. Please try again.":
    "Não foi possível criar o negócio. Tente novamente.",
  "Back to conversations": "Voltar para conversas",
  "Resolved": "Resolvida",
  "Unpin conversation": "Desafixar conversa",
  "Pin conversation": "Fixar conversa",
  "Unmute conversation": "Reativar notificações da conversa",
  "Mute conversation": "Silenciar conversa",
  "Unarchive conversation": "Desarquivar conversa",
  "Archive conversation": "Arquivar conversa",
  "Reopen": "Reabrir",
  "Hide contact details": "Ocultar detalhes do contato",
  "Show contact details": "Mostrar detalhes do contato",
  "Select a conversation": "Selecione uma conversa",
  "Pick a conversation from the list to view messages and reply.":
    "Escolha uma conversa na lista para ver as mensagens e responder.",
}

export default common

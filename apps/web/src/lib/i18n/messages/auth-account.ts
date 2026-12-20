const messages: Record<string, string> = {
  // ── auth layout marketing panel (routes/_auth.tsx) ──
  "One inbox for every WhatsApp conversation your business has.":
    "Uma caixa de entrada para todas as conversas de WhatsApp do seu negócio.",
  "Multi-session messaging, contacts, pipeline and broadcasts — unified, searchable and automated.":
    "Mensagens com várias sessões, contatos, funil e disparos — tudo unificado, pesquisável e automatizado.",
  "Unified inbox across every connected number":
    "Caixa de entrada unificada para todos os números conectados",
  "Contacts, pipeline and lifecycle stages built in":
    "Contatos, funil e etapas do ciclo de vida integrados",
  "Auto-replies, broadcasts and webhooks on autopilot":
    "Respostas automáticas, disparos e webhooks no piloto automático",

  // ── login / signup ──
  "Login failed": "Não foi possível entrar.",
  "Signup failed": "Não foi possível criar a conta.",
  "Welcome back": "Bem-vindo de volta",
  "Sign in to your Replyloom workspace":
    "Entre no seu espaço de trabalho do Replyloom",
  "Google sign-in is coming soon":
    "O login com Google estará disponível em breve",
  "Continue with Google": "Continuar com o Google",
  "or": "ou",
  "Email": "E-mail",
  "Password": "Senha",
  "Signing in...": "Entrando...",
  "Sign in": "Entrar",
  "Don't have an account?": "Não tem uma conta?",
  "Sign up": "Criar conta",
  "Create your account": "Crie sua conta",
  "Set up your workspace to get started":
    "Configure seu espaço de trabalho para começar",
  "Name": "Nome",
  "Your name": "Seu nome",
  "Creating account...": "Criando conta...",
  "Create account": "Criar conta",
  "Already have an account?": "Já tem uma conta?",

  // ── create workspace ──
  "Workspace created": "Espaço de trabalho criado",
  "Couldn't create the workspace.":
    "Não foi possível criar o espaço de trabalho.",
  "Create your workspace": "Crie seu espaço de trabalho",
  "You're signed in, but not part of a workspace yet. Create one to get started -- you'll be its owner.":
    "Você entrou, mas ainda não faz parte de nenhum espaço de trabalho. Crie um para começar -- você será o proprietário.",
  "Workspace name": "Nome do espaço de trabalho",
  "e.g. Acme Support": "ex.: Suporte Acme",
  "Creating…": "Criando…",
  "Create workspace": "Criar espaço de trabalho",

  // ── accept invite ──
  "You're in!": "Você entrou!",
  "Couldn't accept this invitation.":
    "Não foi possível aceitar este convite.",
  "Invalid invitation link": "Link de convite inválido",
  "This link is missing its invitation id.":
    "Este link não tem o ID do convite.",
  "This invitation is no longer valid": "Este convite não é mais válido",
  "Invitation not found": "Convite não encontrado",
  "Ask whoever invited you to send a new one.":
    "Peça a quem te convidou para enviar um novo convite.",
  "Join {organizationName}": "Entrar em {organizationName}",
  "{email} was invited as": "{email} foi convidado(a) como",
  "Redirecting you in…": "Redirecionando você em instantes…",
  "Log in": "Entrar",
  "You're signed in as {userEmail}, but this invite was sent to {inviteEmail}. Log out and use the right account to accept it.":
    "Você entrou como {userEmail}, mas este convite foi enviado para {inviteEmail}. Saia e use a conta correta para aceitá-lo.",
  "Joining…": "Entrando…",
  "Accept and join {organizationName}":
    "Aceitar e entrar em {organizationName}",

  // ── verification e-mail (lib/auth-server.ts) ──
  "Verify your email address": "Verifique seu endereço de e-mail",
  "Confirm your email": "Confirme seu e-mail",
  "Confirm {email} to finish setting up your account.":
    "Confirme {email} para concluir a configuração da sua conta.",
  "Verify email": "Verificar e-mail",
  "If you didn't sign up, you can safely ignore this email.":
    "Se você não criou uma conta, pode ignorar este e-mail com segurança.",

  // ── default personal workspace name (lib/auth.ts) ──
  "{name}'s Workspace": "Espaço de trabalho de {name}",

  // ── runtime input validation (lib/validate.ts) ──
  "Invalid {field}.": "Valor inválido para {field}.",

  // ── desktop notifications (hooks/use-desktop-notifications.ts) ──
  "New message": "Nova mensagem",
  "Sent an image": "Enviou uma imagem",
  "Sent a video": "Enviou um vídeo",
  "Sent an audio": "Enviou um áudio",
  "Sent a document": "Enviou um documento",
  "Sent a sticker": "Enviou uma figurinha",
  "Sent a location": "Enviou uma localização",
  "Sent a contact": "Enviou um contato",
  "Sent a poll": "Enviou uma enquete",
  "Sent a file": "Enviou um arquivo",
}

export default messages

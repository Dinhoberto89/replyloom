const messages: Record<string, string> = {
  // ── invitations list ──
  "Pending invitations": "Convites pendentes",
  "Invited as {role}": "Convidado como {role}",
  "Pending": "Pendente",
  "Cancel invitation to {email}?": "Cancelar convite para {email}?",
  "The invite link they were sent will stop working.":
    "O link de convite enviado a essa pessoa deixará de funcionar.",
  "Keep it": "Manter",
  "Cancel invite": "Cancelar convite",

  // ── invite member dialog ──
  "Invite member": "Convidar membro",
  "Invite a teammate": "Convidar um colega",
  "They'll get an email with a link to join — the role you pick decides what they can do here.":
    "A pessoa receberá um e-mail com um link para entrar — o cargo que você escolher define o que ela pode fazer aqui.",
  "Email": "E-mail",
  "teammate@company.com": "colega@empresa.com",
  "Role": "Cargo",
  "Choose a role": "Escolha um cargo",
  "Sending…": "Enviando…",
  "Send invite": "Enviar convite",

  // ── members list ──
  "No members yet.": "Nenhum membro ainda.",
  "(you)": "(você)",
  "The workspace owner can't be removed":
    "O proprietário do espaço de trabalho não pode ser removido",
  "Remove from workspace": "Remover do espaço de trabalho",
  "Remove {name}?": "Remover {name}?",
  "They'll immediately lose access to this workspace. You can invite them again later.":
    "Eles perderão o acesso a este espaço de trabalho imediatamente. Você pode convidá-los novamente mais tarde.",
  "Cancel": "Cancelar",
  "Remove": "Remover",

  // ── roles list ──
  "Name": "Nome",
  "e.g. Support Lead": "ex.: Líder de suporte",
  "Description (optional)": "Descrição (opcional)",
  "What is this role for?": "Para que serve este cargo?",
  "Permissions": "Permissões",
  "New role": "Novo cargo",
  "Create a role": "Criar um cargo",
  "Pick exactly what this role should be able to do.":
    "Escolha exatamente o que este cargo pode fazer.",
  "Create role": "Criar cargo",
  "No permissions granted": "Nenhuma permissão concedida",
  "+{count} more": "+{count} mais",
  "Edit {name}": "Editar {name}",
  "This is a built-in role — you can still adjust its permissions.":
    "Este é um cargo integrado — você ainda pode ajustar suas permissões.",
  "Update this role's name, description or permissions.":
    "Atualize o nome, a descrição ou as permissões deste cargo.",
  "Save changes": "Salvar alterações",
  "Delete the {name} role?": "Excluir o cargo {name}?",
  "This can't be undone. You can only delete a role that no one currently has.":
    "Isso não pode ser desfeito. Você só pode excluir um cargo que ninguém esteja usando no momento.",
  "Delete": "Excluir",

  // ── permission catalog (packages/db PERMISSIONS) ──
  "Manage team": "Gerenciar equipe",
  "Invite teammates, change roles, remove members.":
    "Convidar colegas, alterar cargos e remover membros.",
  "Manage roles": "Gerenciar cargos",
  "Create and edit custom roles and their permissions.":
    "Criar e editar cargos personalizados e suas permissões.",
  "Manage integrations": "Gerenciar integrações",
  "Connect, disconnect or delete WhatsApp numbers.":
    "Conectar, desconectar ou excluir números de WhatsApp.",
  "Manage contacts": "Gerenciar contatos",
  "Edit, delete and bulk-import contacts.":
    "Editar, excluir e importar contatos em massa.",
  "Send messages": "Enviar mensagens",
  "Reply in the inbox and send scheduled messages.":
    "Responder na caixa de entrada e enviar mensagens agendadas.",
  "Manage broadcasts": "Gerenciar disparos",
  "Create and send broadcast campaigns.":
    "Criar e enviar campanhas de disparo.",
  "Manage workspace settings": "Gerenciar configurações do espaço de trabalho",
  "Auto-reply rules, webhooks and workspace configuration.":
    "Regras de resposta automática, webhooks e configuração do espaço de trabalho.",
  "View inbox": "Ver caixa de entrada",
  "Read conversations and contact history.":
    "Ler conversas e o histórico de contatos.",
  "Assign conversations": "Atribuir conversas",
  "Assign conversations and leads to workspace members.":
    "Atribuir conversas e leads a membros do espaço de trabalho.",

  // ── default role descriptions (packages/db DEFAULT_ROLE_PRESETS) ──
  "Full access to everything in this workspace.":
    "Acesso total a tudo neste espaço de trabalho.",
  "Can manage the team, integrations and all CRM data.":
    "Pode gerenciar a equipe, as integrações e todos os dados do CRM.",
  "Handles conversations, contacts and broadcasts day to day.":
    "Cuida das conversas, dos contatos e dos disparos no dia a dia.",
  "Read-only access to the inbox and contacts.":
    "Acesso somente leitura à caixa de entrada e aos contatos.",

  // ── teams list ──
  "New team name": "Nome da nova equipe",
  "Create team": "Criar equipe",
  "Save members": "Salvar membros",

  // ── server errors (use-team.ts, translated by withSafeErrors/st) ──
  '"Owner" is a reserved role name.': '"Owner" é um nome de cargo reservado.',
  "Only an Owner can grant the Owner role.":
    "Somente um Proprietário pode conceder o cargo de Proprietário.",
  "That role does not belong to this workspace.":
    "Esse cargo não pertence a este espaço de trabalho.",
  "You can't grant a role with more access than your own.":
    "Você não pode conceder um cargo com mais acesso do que o seu.",
  "Member not found.": "Membro não encontrado.",
  "Only an Owner can change or remove another Owner.":
    "Somente um Proprietário pode alterar ou remover outro Proprietário.",
  "Couldn't create the team. Its name might already be in use.":
    "Não foi possível criar a equipe. O nome já pode estar em uso.",
  "A team can have at most 500 members.":
    "Uma equipe pode ter no máximo 500 membros.",
  "Team not found.": "Equipe não encontrada.",
  "Every team member must belong to this workspace.":
    "Todos os membros da equipe devem pertencer a este espaço de trabalho.",
  "Couldn't update the team members.":
    "Não foi possível atualizar os membros da equipe.",
  "Couldn't create the role. Its name might already be in use.":
    "Não foi possível criar o cargo. O nome já pode estar em uso.",
  "Role not found.": "Cargo não encontrado.",
  "The Owner role can't be edited.":
    "O cargo de Proprietário não pode ser editado.",
  "Couldn't update the role. Please try again.":
    "Não foi possível atualizar o cargo. Tente novamente.",
  "The built-in Owner/Admin/Agent/Viewer roles can't be deleted.":
    "Os cargos integrados Proprietário/Administrador/Atendente/Visualizador não podem ser excluídos.",
  '"{name}" is still assigned to a team member — reassign them first.':
    '"{name}" ainda está atribuído a um membro da equipe — reatribua-o primeiro.',
  "Couldn't delete the role. Please try again.":
    "Não foi possível excluir o cargo. Tente novamente.",
  "Couldn't update this member's role. Please try again.":
    "Não foi possível atualizar o cargo deste membro. Tente novamente.",
  "Couldn't remove this member. Please try again.":
    "Não foi possível remover este membro. Tente novamente.",
  "This person is already a member of the workspace.":
    "Esta pessoa já é membro do espaço de trabalho.",
  "Workspace not found.": "Espaço de trabalho não encontrado.",
  "Couldn't send the invitation. Please try again.":
    "Não foi possível enviar o convite. Tente novamente.",
  "Couldn't cancel the invitation. Please try again.":
    "Não foi possível cancelar o convite. Tente novamente.",
  "Invalid invitation.": "Convite inválido.",
  "this workspace": "este espaço de trabalho",
  "Please sign in to accept this invitation.":
    "Entre para aceitar este convite.",
  "Couldn't accept the invitation. Please try again.":
    "Não foi possível aceitar o convite. Tente novamente.",

  // ── invitation e-mail (server-side HTML) ──
  "You've been invited to join {workspace}":
    "Você foi convidado para entrar em {workspace}",
  "You're invited to {workspace}": "Você foi convidado para {workspace}",
  "You've been invited to join as":
    "Você foi convidado para entrar como",
  "Accept invitation": "Aceitar convite",
  "This invite expires in 7 days. If the button doesn't work, copy this link: {url}":
    "Este convite expira em 7 dias. Se o botão não funcionar, copie este link: {url}",
}

export default messages

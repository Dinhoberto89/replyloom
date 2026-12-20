const messages: Record<string, string> = {
  // ── create workspace dialog ──
  "Create a new workspace": "Criar um novo espaço de trabalho",
  "A fresh workspace with its own sessions, contacts and team — you'll be its owner and it becomes your active workspace right away.":
    "Um espaço de trabalho novo, com suas próprias sessões, contatos e equipe — você será o proprietário e ele se tornará seu espaço de trabalho ativo imediatamente.",
  "Workspace name": "Nome do espaço de trabalho",
  "e.g. Acme Support": "ex.: Acme Suporte",
  "Creating…": "Criando…",
  "Create workspace": "Criar espaço de trabalho",

  // ── workspaces panel / switcher ──
  "Switch between workspaces you belong to, or start a new one.":
    "Alterne entre os espaços de trabalho dos quais você faz parte ou crie um novo.",
  "Workspace created": "Espaço de trabalho criado",
  "Couldn't create the workspace.": "Não foi possível criar o espaço de trabalho.",
  "Couldn't switch workspaces.": "Não foi possível alternar de espaço de trabalho.",
  "Active": "Ativo",
  "Switch to this": "Alternar para este",
  "Your workspaces": "Seus espaços de trabalho",

  // ── server-side messages (use-workspaces.ts, translated via withSafeErrors) ──
  "Workspace name can't be empty.":
    "O nome do espaço de trabalho não pode ficar vazio.",
  "Couldn't create the workspace. Please try again.":
    "Não foi possível criar o espaço de trabalho. Tente novamente.",
  "Couldn't switch workspaces. Please try again.":
    "Não foi possível alternar de espaço de trabalho. Tente novamente.",
}

export default messages

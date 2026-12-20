const messages: Record<string, string> = {
  // ── add contact dialog ──
  "Contact added": "Contato adicionado",
  "Add Contact": "Adicionar contato",
  "Add contact": "Adicionar contato",
  "Create a single contact under one of your WhatsApp integrations.":
    "Crie um único contato em uma de suas integrações de WhatsApp.",
  "WhatsApp integration": "Integração de WhatsApp",
  "Which number does this contact belong to?":
    "A qual número este contato pertence?",
  "Name (optional)": "Nome (opcional)",
  "e.g. Priya Sharma": "ex.: Maria Silva",
  "Phone number": "Número de telefone",
  "+1 234 567 8901": "+55 11 91234-5678",
  "Default country code (optional)": "Código do país padrão (opcional)",
  "e.g. 1 or 44 -- used if the number has none":
    "ex.: 55 ou 44 -- usado se o número não tiver",
  "Adding…": "Adicionando…",

  // ── bulk import dialog ──
  "Import CSV": "Importar CSV",
  "Bulk import contacts": "Importar contatos em massa",
  "Upload a CSV with these columns:": "Envie um CSV com estas colunas:",
  "and": "e",
  "A header row is optional. Every number is purified — cleaned up and checked — before anything is saved, so a broadcast never gets sent to a malformed number.":
    "O cabeçalho é opcional. Todo número é purificado — limpo e verificado — antes de ser salvo, para que um disparo nunca seja enviado a um número malformado.",
  "Choose which number these contacts belong to":
    "Escolha a qual número estes contatos pertencem",
  "e.g. 1 or 44 — used for numbers with no country code":
    "ex.: 55 ou 44 — usado em números sem código do país",
  "CSV file": "Arquivo CSV",
  "No file selected": "Nenhum arquivo selecionado",
  "Pick a CSV to preview the contacts before importing.":
    "Escolha um CSV para pré-visualizar os contatos antes de importar.",
  "1 valid": "1 válido",
  "{count} valid": "{count} válidos",
  "1 invalid": "1 inválido",
  "{count} invalid": "{count} inválidos",
  "Name": "Nome",
  "Number": "Número",
  "Status": "Status",
  "Valid": "Válido",
  "Invalid": "Inválido",
  "Importing…": "Importando…",
  "Import contacts": "Importar contatos",
  "Import {count} contact": "Importar {count} contato",
  "Import {count} contacts": "Importar {count} contatos",
  "That file has {rows} rows — import at most {max} at a time.":
    "Esse arquivo tem {rows} linhas — importe no máximo {max} por vez.",
  "Couldn't import contacts.": "Não foi possível importar os contatos.",
  "Imported {count} new contact": "Importado {count} novo contato",
  "Imported {count} new contacts": "Importados {count} novos contatos",
  "{count} contact updated": "{count} contato atualizado",
  "{count} contacts updated": "{count} contatos atualizados",
  "{count} duplicate skipped": "{count} duplicado ignorado",
  "{count} duplicates skipped": "{count} duplicados ignorados",

  // ── phone normalization reasons (tooltip in bulk import preview) ──
  "Empty": "Vazio",
  "No digits found": "Nenhum dígito encontrado",
  "Too short to be a real phone number":
    "Curto demais para ser um número de telefone real",
  "Too long to be a real phone number":
    "Longo demais para ser um número de telefone real",
  "All zeros": "Somente zeros",

  // ── contact detail sheet ──
  "Contact updated": "Contato atualizado",
  "Unknown contact": "Contato desconhecido",
  "Blocked": "Bloqueado",
  "Unblock contact": "Desbloquear contato",
  "Block contact": "Bloquear contato",
  "Unpin contact": "Desafixar contato",
  "Pin contact": "Fixar contato",
  "Save": "Salvar",
  "Lifecycle stage": "Etapa do ciclo de vida",
  "Tags": "Tags",
  "Open conversation": "Abrir conversa",
  "Notes": "Notas",
  "Add a note about this contact…": "Adicione uma nota sobre este contato…",
  "Add note": "Adicionar nota",
  "No notes yet.": "Nenhuma nota ainda.",
  "Older notes": "Notas mais antigas",
}

export default messages

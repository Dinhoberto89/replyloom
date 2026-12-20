const messages: Record<string, string> = {
  // ── agent config ──
  "Answers messages the keyword rules don't catch — grounded in your knowledge base and handed to a human when it's out of scope.":
    "Responde mensagens que as regras de palavra-chave não capturam — com base na sua base de conhecimento e transferindo para uma pessoa quando estiver fora do escopo.",
  "Anything outside this is politely refused and handed to a human.":
    "Qualquer coisa fora disso é recusada educadamente e transferida para uma pessoa.",
  "e.g. Coffee subscriptions, order questions, machine advice. We don't do custom roasting requests.":
    "ex.: Assinaturas de café, dúvidas sobre pedidos, orientação sobre máquinas. Não fazemos torras personalizadas.",

  // ── agent escalations ──
  "Escalation marked resolved": "Escalonamento marcado como resolvido",
  "Every time the agent can't answer confidently, it flags the conversation here so a person follows up.":
    "Sempre que o agente não conseguir responder com confiança, ele sinaliza a conversa aqui para que uma pessoa dê continuidade.",
  "When the agent can't answer, it'll show up here.":
    "Quando o agente não conseguir responder, aparecerá aqui.",

  // ── agent knowledge ──
  "“{source}” ({chunks} chunk{s}) will stop being used as grounding. This can't be undone.":
    "“{source}” ({chunks} trecho{s}) deixará de ser usado como base de conhecimento. Isso não pode ser desfeito.",
  "Couldn't read that file.": "Não foi possível ler esse arquivo.",
  "Document removed from the knowledge base":
    "Documento removido da base de conhecimento",

  // ── agent test ──
  "{count} source": "{count} fonte",
  "{count} sources": "{count} fontes",
  "e.g. \"Where is my order?\"": "ex.: \"Onde está meu pedido?\"",
  "Send a sample customer message and preview the real pipeline — intent check, knowledge base, tools.":
    "Envie uma mensagem de exemplo de cliente e visualize o fluxo real — verificação de intenção, base de conhecimento, ferramentas.",
  "The agent is off — turn it on in the panel above to test it.":
    "O agente está desligado — ative-o no painel acima para testá-lo.",

  // ── agent tools ──
  "“{name}” will stop being offered to the agent. This can't be undone.":
    "“{name}” deixará de ser oferecido ao agente. Isso não pode ser desfeito.",
  "Add a webhook tool": "Adicionar ferramenta webhook",
  "Add tool": "Adicionar ferramenta",
  "Auth": "Autenticação",
  "Bearer": "Bearer",
  "Bearer token (optional)": "Token Bearer (opcional)",
  "Built-ins only. Add a webhook tool to unlock your own APIs.":
    "Apenas ferramentas nativas. Adicione uma ferramenta webhook para liberar suas próprias APIs.",
  "Delete tool?": "Excluir ferramenta?",
  "Description (tells the agent when to use it)":
    "Descrição (diz ao agente quando usá-la)",
  "e.g. Look up a customer's order by order number":
    "ex.: Consultar o pedido de um cliente pelo número do pedido",
  "e.g. lookup_order": "ex.: consultar_pedido",
  "Endpoint": "Endpoint",
  "GET": "GET",
  "POST": "POST",
  "Give the agent one of your endpoints to call. The auth token is applied server-side only — never shown to the model or a customer.":
    "Dê ao agente um dos seus endpoints para chamar. O token de autenticação é aplicado apenas no servidor — nunca é mostrado ao modelo nem ao cliente.",
  "Method": "Método",
  "Name (how the agent calls it)": "Nome (como o agente o chama)",
  "New Tool": "Nova ferramenta",
  "No custom tools yet": "Nenhuma ferramenta personalizada ainda",
  "None": "Nenhum",
  "Parameters (JSON Schema, optional)": "Parâmetros (JSON Schema, opcional)",
  "Sent as Authorization: Bearer …": "Enviado como Authorization: Bearer …",
  "The agent always has the built-in CRM tools (customer, deals, recent conversation, hand off to human). Add your own webhook here to let it call your systems — no code changes needed.":
    "O agente sempre tem as ferramentas nativas de CRM (cliente, negócios, conversa recente, transferir para humano). Adicione seu próprio webhook aqui para que ele chame seus sistemas — sem alterações no código.",
  "The tools it can use": "As ferramentas que ele pode usar",
  "Tool created": "Ferramenta criada",
  "Tool deleted": "Ferramenta excluída",
  "{\"properties\":{\"orderId\":{\"type\":\"string\",\"description\":\"Order number\"}},\"required\":[\"orderId\"]}":
    "{\"properties\":{\"orderId\":{\"type\":\"string\",\"description\":\"Order number\"}},\"required\":[\"orderId\"]}",

  // ── ingest document sheet ──
  "Add document": "Adicionar documento",
  "Add to the knowledge base": "Adicionar à base de conhecimento",
  "Give the same ID to a newer version to swap it in place.":
    "Use o mesmo ID em uma versão mais recente para substituí-lo no lugar.",
  "Ingesting…": "Processando…",
  "Re-adding the same ID replaces it":
    "Adicionar o mesmo ID novamente o substitui",
  "That's over the {max}-character limit.":
    "Isso ultrapassa o limite de {max} caracteres.",
  "The agent only answers from this content — anything else gets handed to a human.":
    "O agente só responde com base neste conteúdo — qualquer outra coisa é transferida para uma pessoa.",
  "Parameters must be valid JSON":
    "Os parâmetros devem ser um JSON válido",
}

export default messages

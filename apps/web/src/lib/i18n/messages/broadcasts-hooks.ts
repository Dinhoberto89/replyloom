const messages: Record<string, string> = {
  // ── broadcast campaign validation / server errors ──
  "Contact list not found": "Lista de contatos não encontrada.",
  "This list is archived and can't be used for broadcasts.":
    "Esta lista está arquivada e não pode ser usada para disparos.",
  "This list isn't usable yet -- it's still aging (usable at {date}). New members must sit for 24h before a list can be broadcast to.":
    "Esta lista ainda não pode ser usada -- ela ainda está em maturação (disponível em {date}). Novos membros precisam aguardar 24h antes de a lista poder receber disparos.",
  "This list was already used for a broadcast recently. It can be used again after {date}.":
    "Esta lista já foi usada em um disparo recentemente. Ela poderá ser usada novamente após {date}.",
  "No eligible recipients -- everyone in this list is suppressed, on cooldown, or owned by another list.":
    "Nenhum destinatário elegível -- todos nesta lista estão suprimidos, em período de espera ou pertencem a outra lista.",
  "This list resolves to {count} eligible contacts, which exceeds this workspace's broadcast limit of {limit}. Split it into multiple lists/campaigns spread over multiple days.":
    "Esta lista resulta em {count} contatos elegíveis, o que excede o limite de disparos deste espaço de trabalho, de {limit}. Divida-a em várias listas/campanhas distribuídas ao longo de vários dias.",
  "This broadcast goes to {count} people. Type that number to confirm before sending.":
    "Este disparo será enviado para {count} pessoas. Digite esse número para confirmar antes de enviar.",

  // ── withSafeErrors fallbacks ──
  "Couldn't create the campaign. Please try again.":
    "Não foi possível criar a campanha. Tente novamente.",
  "Couldn't delete the broadcast. Please try again.":
    "Não foi possível excluir o disparo. Tente novamente.",
  "Couldn't schedule the message. Please try again.":
    "Não foi possível agendar a mensagem. Tente novamente.",
  "Couldn't cancel the scheduled message. Please try again.":
    "Não foi possível cancelar a mensagem agendada. Tente novamente.",

  // ── scheduled messages ──
  "This workspace already has {count} scheduled messages waiting (limit {limit}). Use a broadcast to a contact list for bulk sends.":
    "Este espaço de trabalho já tem {count} mensagens agendadas aguardando (limite {limit}). Use um disparo para uma lista de contatos em envios em massa.",
  "There's already a scheduled message waiting for this contact.":
    "Já existe uma mensagem agendada aguardando para este contato.",
  "This contact is on the do-not-contact list, so automated messages can't be scheduled to them.":
    "Este contato está na lista de não contatar, portanto não é possível agendar mensagens automáticas para ele.",
  "Scheduled message not found": "Mensagem agendada não encontrada.",
}

export default messages

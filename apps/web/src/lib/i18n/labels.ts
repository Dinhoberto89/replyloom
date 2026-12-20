import type { TranslateFn } from "@workspace/ui/lib/i18n"

/**
 * Display labels for stored enum-like values. The database keeps the
 * original English values (so behavior and queries never change); only
 * what the user sees is translated. Unknown/custom values pass through.
 */
const ROLE_KEYS: Record<string, string> = {
  owner: "role.owner",
  admin: "role.admin",
  agent: "role.agent",
  viewer: "role.viewer",
}

export function roleLabel(role: string, t: TranslateFn): string {
  const key = ROLE_KEYS[role.trim().toLowerCase()]
  if (!key) return role
  const translated = t(key)
  return translated === key ? role : translated
}

const LIFECYCLE_KEYS: Record<string, string> = {
  lead: "lifecycle.lead",
  active: "lifecycle.active",
  customer: "lifecycle.customer",
  churned: "lifecycle.churned",
}

export function lifecycleStageLabel(stage: string, t: TranslateFn): string {
  const key = LIFECYCLE_KEYS[stage.trim().toLowerCase()]
  if (!key) return stage
  const translated = t(key)
  return translated === key ? stage : translated
}

// Built-in pipeline stages are stored in English. Workspaces created while
// the defaults were seeded in Portuguese keep those names, so map them back
// to the canonical key before translating.
const PIPELINE_STAGE_KEYS: Record<string, string> = {
  "new lead": "New Lead",
  "novo lead": "New Lead",
  contacted: "Contacted",
  contatado: "Contacted",
  qualified: "Qualified",
  qualificado: "Qualified",
  won: "Won",
  ganho: "Won",
  lost: "Lost",
  perdido: "Lost",
}

export function pipelineStageLabel(name: string, t: TranslateFn): string {
  const key = PIPELINE_STAGE_KEYS[name.trim().toLowerCase()] ?? name
  return t(key)
}

import common from "./common"
import authAccount from "./auth-account"
import settings from "./settings"
import team from "./team"
import workspaces from "./workspaces"
import inboxUi from "./inbox-ui"
import inboxThread from "./inbox-thread"
import inboxExtra from "./inbox-extra"
import inboxCompose from "./inbox-compose"
import inboxHooks from "./inbox-hooks"
import contactsUi from "./contacts-ui"
import contactsExtra from "./contacts-extra"
import contactsHooks from "./contacts-hooks"
import contactLists from "./contact-lists"
import contactListsHooks from "./contact-lists-hooks"
import broadcasts from "./broadcasts"
import broadcastsHooks from "./broadcasts-hooks"
import automation from "./automation"
import automationRoute from "./automation-route"
import templates from "./templates"
import integrations from "./integrations"
import pipeline from "./pipeline"
import media from "./media"
import search from "./search"
import onboarding from "./onboarding"
import misc from "./misc"

/**
 * Portuguese (Brazil) catalogue, keyed by the English source string used in
 * the code. Missing keys fall back to the key itself (English), so the app
 * always renders something sensible.
 */
const ptBR: Record<string, string> = {
  ...common,
  ...authAccount,
  ...settings,
  ...team,
  ...workspaces,
  ...inboxUi,
  ...inboxThread,
  ...inboxExtra,
  ...inboxCompose,
  ...inboxHooks,
  ...contactsUi,
  ...contactsExtra,
  ...contactsHooks,
  ...contactLists,
  ...contactListsHooks,
  ...broadcasts,
  ...broadcastsHooks,
  ...automation,
  ...automationRoute,
  ...templates,
  ...integrations,
  ...pipeline,
  ...media,
  ...search,
  ...onboarding,
  ...misc,
}

export default ptBR

import { knowledgeBase } from "../../client/src/data/profile"
import type { ChatMessage } from "./orchestrator"

const MAX_MESSAGES = 20
const MAX_CHARS = 4000

/**
 * The parts of a chat request the server uses, shared by the Netlify function
 * and its dev twin. The profile the assistant answers from is built here from
 * the site's own data: a caller cannot send its own (the old `knowledge` field
 * is ignored), so nobody can make the assistant say things about the owner.
 */
export function chatRequest(body: { messages?: ChatMessage[]; email?: string } | undefined) {
  const messages = (body?.messages || [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
  return { messages, baseProfile: knowledgeBase(), askerEmail: body?.email }
}

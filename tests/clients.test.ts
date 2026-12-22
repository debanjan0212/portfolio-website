import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"

// Client names stay in general terms on the public site, the same as on LinkedIn and the résumé.
const NAMES = /toyota|\btmna\b|royal mail|charter communications|comcast|\boracle\b/i

test("no client is named on the site or by the chat assistant", () => {
  const files = ["client/src", "shared", "server", "netlify"].flatMap((dir) =>
    readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => /\.(ts|tsx|mts|md)$/.test(f)).map((f) => join(dir, f)),
  )
  assert.ok(files.length > 20)
  assert.deepEqual(files.filter((f) => NAMES.test(readFileSync(f, "utf8"))), [])
})

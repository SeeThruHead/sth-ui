import { describe, expect, it } from "@effect/vitest"
import { Effect } from "effect"
import { init, Message, ResetAfter, update, WriteClipboard } from "./model.ts"

describe("CopyButton model", () => {
  it("copies, shows copied until the timeout, and ignores stale results", () => {
    const pressed = update(init(), Message.Pressed({ value: "https://mantine.dev" }))
    expect(pressed.model.generation).toBe(1)
    expect(pressed.commands).toHaveLength(1)
    const copied = update(pressed.model, Message.Copied({ generation: 1 }), { timeout: 2000 })
    expect(copied.model.copied).toBe(true)
    expect(copied.commands).toHaveLength(1)
    expect(update(pressed.model, Message.Copied({ generation: 0 })).model).toBe(pressed.model)
    expect(update(copied.model, Message.TimedOut({ generation: 0 })).model.copied).toBe(true)
    expect(update(copied.model, Message.TimedOut({ generation: 1 })).model.copied).toBe(false)
    expect(update(copied.model, Message.Failed()).model.copied).toBe(false)
    expect(update(pressed.model, Message.Copied({ generation: 1 })).commands).toHaveLength(1)
  })

  it.effect("reports a clipboard that can't be written and times out", () =>
    Effect.gen(function* () {
      const written = yield* WriteClipboard({ value: "x", generation: 1 }).effect
      const reset = yield* ResetAfter({ generation: 3, timeout: 0 }).effect
      expect(written).toEqual(Message.Failed())
      expect(reset).toEqual(Message.TimedOut({ generation: 3 }))
    })
  )
})

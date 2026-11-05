import { describe, expect, it } from "@effect/vitest"
import { Effect } from "effect"
import { ClearAfter, HideAfter, init, Message, nextProgress, Tick, update } from "./model.ts"

describe("NavigationProgress, as Mantine's nprogress store", () => {
  it("steps faster at the start and stops at 100", () => {
    expect(nextProgress(0)).toBe(10)
    expect(nextProgress(30)).toBe(34)
    expect(nextProgress(60)).toBe(62)
    expect(nextProgress(90)).toBe(91)
    expect(nextProgress(100)).toBe(100)
    expect(nextProgress(-5)).toBe(-4.5)
  })

  it("starts, ticks on its interval and stops", () => {
    const started = update(init({ stepInterval: 200 }), Message.Started())
    expect(started.model).toMatchObject({ progress: 10, mounted: true, running: true, generation: 1 })
    expect(started.commands).toHaveLength(1)
    const ticked = update(started.model, Message.Ticked({ generation: 1 }))
    expect(ticked.model.progress).toBe(20)
    expect(update(started.model, Message.Ticked({ generation: 0 })).model).toBe(started.model)
    const stopped = update(ticked.model, Message.Stopped()).model
    expect(stopped.running).toBe(false)
    expect(update(stopped, Message.Ticked({ generation: stopped.generation })).model).toBe(stopped)
  })

  it("sets, increments, decrements and resets", () => {
    expect(update(init(), Message.Set({ value: 140 })).model).toMatchObject({ progress: 100, mounted: true })
    expect(update(init(), Message.Set({ value: -3 })).model.progress).toBe(0)
    expect(update(init({ initialProgress: 40 }), Message.Incremented()).model).toMatchObject({
      progress: 41,
      mounted: true
    })
    const full = update(init({ initialProgress: 99.5 }), Message.Incremented())
    expect(full.model).toMatchObject({ progress: 100, mounted: false })
    expect(full.commands).toHaveLength(1)
    expect(update(init({ initialProgress: 0.5 }), Message.Decremented()).model.progress).toBe(0)
    expect(update(init({ initialProgress: 50 }), Message.Reset()).model).toMatchObject({ progress: 0, mounted: false })
  })

  it("completes, hides and clears unless something newer happened", () => {
    const completed = update(update(init(), Message.Started()).model, Message.Completed())
    expect(completed.model).toMatchObject({ progress: 100, running: false, generation: 2 })
    expect(completed.commands).toHaveLength(2)
    const hidden = update(completed.model, Message.Hid({ generation: 2 })).model
    expect(hidden.mounted).toBe(false)
    expect(update(completed.model, Message.Hid({ generation: 1 })).model).toBe(completed.model)
    expect(update(hidden, Message.Cleared({ generation: 2, full: false })).model.progress).toBe(0)
    expect(update(hidden, Message.Cleared({ generation: 2, full: true })).model.generation).toBe(3)
    expect(update(hidden, Message.Cleared({ generation: 1, full: true })).model).toBe(hidden)
  })

  it.effect("schedules its timers", () =>
    Effect.gen(function* () {
      const tick = yield* Tick({ generation: 4, delay: 0 }).effect
      const hide = yield* HideAfter({ generation: 4, delay: 0 }).effect
      const clear = yield* ClearAfter({ generation: 4, delay: 0, full: true }).effect
      expect(tick).toEqual(Message.Ticked({ generation: 4 }))
      expect(hide).toEqual(Message.Hid({ generation: 4 }))
      expect(clear).toEqual(Message.Cleared({ generation: 4, full: true }))
    })
  )
})

import { describe, expect, it } from "@effect/vitest"
import { Action, activeIndex, init, Message, update } from "./model.ts"

describe("TableOfContents", () => {
  it("picks the heading closest to the offset, the last of equals", () => {
    expect(activeIndex([])).toBe(-1)
    expect(activeIndex([-300, -20, 400])).toBe(1)
    expect(activeIndex([-300, 20, 400], 100)).toBe(1)
    expect(activeIndex([10, 10])).toBe(1)
    expect(activeIndex([500])).toBe(0)
  })

  it("keeps the scanned headings and the active one", () => {
    const model = init({ id: "toc" })
    const headings = [{ depth: 1, value: "Intro", id: "intro" }]
    const scanned = update(model, Message.Scanned({ headings, active: 0 }))
    expect(scanned.model).toMatchObject({ headings, active: 0, initialized: true })
    expect(update(scanned.model, Message.Scrolled({ active: 0 })).model).toBe(scanned.model)
    expect(update(scanned.model, Message.Scrolled({ active: -1 })).model.active).toBe(-1)
    expect(update(model, Message.ScrolledTo({ index: 2 })).actions).toEqual([Action.ScrollTo({ index: 2 })])
    expect(update(model, Message.Reinitialized()).model.generation).toBe(1)
    expect(update(model, Message.CompletedScroll()).model).toBe(model)
  })
})

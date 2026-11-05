import { describe, expect, it } from "@effect/vitest"
import { Action, init, Message, scrollState, update } from "./model.ts"

describe("Scroller", () => {
  const model = init({ id: "scroller" })

  it("tracks whether it can scroll either way", () => {
    expect(scrollState({ scrollLeft: 0, scrollWidth: 500, clientWidth: 200, rtl: false })).toEqual({
      canScrollStart: false,
      canScrollEnd: true
    })
    expect(scrollState({ scrollLeft: 300, scrollWidth: 500, clientWidth: 200, rtl: false })).toEqual({
      canScrollStart: true,
      canScrollEnd: false
    })
    expect(scrollState({ scrollLeft: -150, scrollWidth: 500, clientWidth: 200, rtl: true })).toEqual({
      canScrollStart: true,
      canScrollEnd: true
    })
    const scrolled = update(model, Message.Scrolled({ canScrollStart: true, canScrollEnd: false, scrollLeft: 40 }))
    expect(scrolled.model).toMatchObject({ canScrollStart: true, canScrollEnd: false, scrollLeft: 40 })
    expect(update(model, Message.CompletedScroll()).model).toBe(model)
  })

  it("scrolls by the scroll amount from the controls", () => {
    expect(update(model, Message.PressedEnd()).actions).toEqual([Action.ScrollBy({ amount: 200 })])
    expect(update(model, Message.PressedStart()).actions).toEqual([Action.ScrollBy({ amount: -200 })])
    expect(update(model, Message.PressedEnd(), { scrollAmount: 50 }).actions).toEqual([Action.ScrollBy({ amount: 50 })])
    expect(update(model, Message.PressedStart(), { scrollAmount: 300 }).actions).toEqual([
      Action.ScrollBy({ amount: -300 })
    ])
  })

  it("drags the content", () => {
    const at = { ...model, scrollLeft: 100 }
    const pressed = update(at, Message.Pressed({ x: 50 }))
    expect(pressed.model.drag).toEqual({ startX: 50, startScroll: 100 })
    expect(update(pressed.model, Message.Moved({ x: 10 })).actions).toEqual([Action.ScrollTo({ left: 140 })])
    expect(update(pressed.model, Message.Released()).model.drag).toBeNull()
    expect(update(model, Message.Moved({ x: 1 })).actions).toEqual([])
    expect(update(model, Message.Released()).model).toBe(model)
    expect(update(model, Message.Pressed({ x: 1 }), { draggable: false }).model.drag).toBeNull()
  })
})

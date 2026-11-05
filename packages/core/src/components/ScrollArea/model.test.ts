import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import {
  edgesOf,
  init,
  Message,
  OutMessage,
  overflowsX,
  overflowsY,
  progressOf,
  scrollFromPointer,
  thumbRatio,
  thumbSize,
  update
} from "./model.ts"
import type { Metrics } from "./model.ts"

const metrics = (overrides: Partial<Metrics> = {}): Metrics => ({
  scrollTop: 0,
  scrollLeft: 0,
  scrollHeight: 1000,
  scrollWidth: 300,
  clientHeight: 200,
  clientWidth: 300,
  ...overrides
})

const track = { start: 100, size: 200, paddingStart: 2, paddingEnd: 2 }

const sizes = { content: 1000, viewport: 200, track }

describe("ScrollArea model", () => {
  it("sizes and places the thumb like Mantine", () => {
    expect(thumbRatio(200, 1000)).toBe(0.2)
    expect(thumbRatio(0, 0)).toBe(0)
    expect(thumbSize(sizes)).toBeCloseTo(39.2)
    expect(thumbSize({ content: 100000, viewport: 200, track })).toBe(18)
    expect(scrollFromPointer(100, 0, sizes)).toBeCloseTo(400)
    expect(scrollFromPointer(2 + 10, 10, sizes)).toBe(0)
    expect(
      scrollFromPointer(50, 0, {
        content: 200,
        viewport: 200,
        track: { ...track, size: 0, paddingStart: 0, paddingEnd: 0 }
      })
    ).toBe(0)
    expect(scrollFromPointer(50, 0, { content: 200, viewport: 200, track })).toBe(0)
  })

  it("reads overflow, progress and the edges", () => {
    expect(overflowsY(metrics())).toBe(true)
    expect(overflowsX(metrics())).toBe(false)
    expect(progressOf(metrics({ scrollTop: 400 }), "y")).toBe(0.5)
    expect(progressOf(metrics({ scrollLeft: 50 }), "x")).toBe(0)
    expect(progressOf(metrics({ scrollTop: 9000 }), "y")).toBe(1)
    expect(edgesOf(metrics({ scrollTop: 800 }))).toEqual({ top: false, bottom: true, left: true, right: true })
  })

  it("measures and reports overflow changes after the first measure", () => {
    const first = update(init({ id: "area" }), Message.Measured({ metrics: metrics() }))
    expect(first.outMessages).toEqual([])
    expect(first.model.overflowing).toEqual(Option.some(true))
    const shrunk = update(first.model, Message.Measured({ metrics: metrics({ scrollHeight: 200 }) }))
    expect(shrunk.outMessages).toEqual([OutMessage.OverflowChanged({ overflowing: false })])
    expect(update(shrunk.model, Message.Measured({ metrics: metrics({ scrollHeight: 200 }) })).outMessages).toEqual([])
  })

  it("reports the scroll position and each edge it reaches", () => {
    const start = update(init({ id: "area" }), Message.Measured({ metrics: metrics({ scrollWidth: 600 }) })).model
    const bottom = update(start, Message.Scrolled({ metrics: metrics({ scrollTop: 800, scrollWidth: 600 }) }))
    expect(bottom.outMessages).toEqual([OutMessage.ScrollPositionChanged({ x: 0, y: 800 }), OutMessage.BottomReached()])
    const middle = update(
      bottom.model,
      Message.Scrolled({ metrics: metrics({ scrollTop: 300, scrollWidth: 600, scrollLeft: 300 }) })
    )
    expect(middle.outMessages).toEqual([
      OutMessage.ScrollPositionChanged({ x: 300, y: 300 }),
      OutMessage.RightReached()
    ])
    const back = update(middle.model, Message.Scrolled({ metrics: metrics({ scrollWidth: 600 }) }))
    expect(back.outMessages).toEqual([
      OutMessage.ScrollPositionChanged({ x: 0, y: 0 }),
      OutMessage.TopReached(),
      OutMessage.LeftReached()
    ])
    expect(back.effect).toEqual({ _tag: "None" })
  })

  it("shows scrollbars while scrolling and hides them after the delay", () => {
    const measured = update(init({ id: "area" }), Message.Measured({ metrics: metrics() })).model
    const scrolled = update(measured, Message.Scrolled({ metrics: metrics({ scrollTop: 10 }) }), {
      type: "scroll"
    })
    expect(scrolled.model.shown).toBe(true)
    expect(scrolled.effect).toEqual({ _tag: "HideAfterDelay", generation: 1 })
    expect(scrolled.outMessages).toHaveLength(2)
    expect(update(scrolled.model, Message.HideElapsed({ generation: 0 })).model.shown).toBe(true)
    expect(update(scrolled.model, Message.HideElapsed({ generation: 1 })).model.shown).toBe(false)
  })

  it("shows scrollbars on hover and hides them after leaving", () => {
    const hovered = update(init({ id: "area" }), Message.HoveredScrollbar({ hovered: true }))
    expect(hovered.model.scrollbarHovered).toBe(true)
    expect(update(hovered.model, Message.HoveredScrollbar({ hovered: false })).model.scrollbarHovered).toBe(false)
    const entered = update(init({ id: "area" }), Message.EnteredRoot())
    expect(entered.model.shown).toBe(true)
    const left = update(entered.model, Message.LeftRoot(), { type: "hover" })
    expect(left.effect).toEqual({ _tag: "HideAfterDelay", generation: 2 })
    expect(update(entered.model, Message.LeftRoot()).effect._tag).toBe("HideAfterDelay")
    expect(update(entered.model, Message.LeftRoot(), { type: "auto" }).model).toBe(entered.model)
  })

  it("drags the thumb and scrolls with the wheel", () => {
    const measured = update(init({ id: "area" }), Message.Measured({ metrics: metrics() })).model
    const pressed = update(measured, Message.PressedScrollbar({ axis: "y", pointer: 200, offset: 0, track }))
    expect(pressed.effect).toEqual({ _tag: "ScrollTo", axis: "y", position: expect.closeTo(400) })
    const moved = update(pressed.model, Message.MovedPointer({ x: 0, y: 300 }))
    expect(moved.effect).toEqual({ _tag: "ScrollTo", axis: "y", position: expect.closeTo(910.2, 1) })
    const sideways = update(
      update(measured, Message.PressedScrollbar({ axis: "x", pointer: 100, offset: 5, track })).model,
      Message.MovedPointer({ x: 150, y: 0 })
    )
    expect(sideways.effect._tag).toBe("ScrollTo")
    expect(update(pressed.model, Message.ReleasedPointer()).model.drag).toEqual(Option.none())
    expect(update(measured, Message.MovedPointer({ x: 0, y: 0 })).effect).toEqual({ _tag: "None" })
    const blind = init({ id: "area" })
    expect(update(blind, Message.PressedScrollbar({ axis: "y", pointer: 200, offset: 0, track })).effect).toEqual({
      _tag: "None"
    })
    expect(update(measured, Message.Wheeled({ axis: "y", delta: 40 })).effect).toEqual({
      _tag: "ScrollTo",
      axis: "y",
      position: 40
    })
    expect(update(measured, Message.Wheeled({ axis: "x", delta: 40 })).effect).toEqual({
      _tag: "ScrollTo",
      axis: "x",
      position: 40
    })
    expect(update(blind, Message.Wheeled({ axis: "y", delta: 40 })).effect).toEqual({ _tag: "None" })
    expect(update(blind, Message.CompletedScroll()).model).toBe(blind)
  })
})

import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import { init, Message, OutMessage, placementOf, update } from "./model.ts"
import type { FloatingWindowRules, Gesture, Model } from "./model.ts"

const gesture = (kind: "drag" | "resize", overrides: Partial<Gesture> = {}): Gesture => ({
  kind,
  startX: 100,
  startY: 100,
  left: 50,
  top: 40,
  width: 200,
  height: 120,
  viewportWidth: 800,
  viewportHeight: 600,
  ...overrides
})

const pressed = (kind: "drag" | "resize", overrides: Partial<Gesture> = {}): Model =>
  update(init({ id: "window" }), Message.Pressed({ gesture: gesture(kind, overrides) })).model

const moveTo = (model: Model, x: number, y: number, rules?: FloatingWindowRules) =>
  update(model, Message.MovedPointer({ x, y }), rules)

describe("FloatingWindow model", () => {
  it("places the window once, and setPosition moves it again", () => {
    const placed = update(init({ id: "window" }), Message.Placed({ x: 10, y: 20 }))
    expect(placed.model.position).toEqual(Option.some({ x: 10, y: 20 }))
    expect(placed.outMessages).toEqual([OutMessage.PositionChanged({ x: 10, y: 20 })])
    expect(update(placed.model, Message.Placed({ x: 99, y: 99 })).model.position).toEqual(Option.some({ x: 10, y: 20 }))
    expect(update(placed.model, Message.Unplaced()).model).toBe(placed.model)
    expect(update(placed.model, Message.Positioned({ x: 99, y: 99 })).model.position).toEqual(
      Option.some({ x: 99, y: 99 })
    )
  })

  it("drags by the pointer's travel, clamped to the viewport", () => {
    const dragging = pressed("drag")
    expect(update(init({ id: "window" }), Message.Pressed({ gesture: gesture("drag") })).outMessages).toEqual([
      OutMessage.DragStarted()
    ])
    expect(moveTo(dragging, 130, 160).model.position).toEqual(Option.some({ x: 80, y: 100 }))
    expect(moveTo(dragging, 2000, 2000).model.position).toEqual(Option.some({ x: 600, y: 480 }))
    expect(moveTo(dragging, -500, -500).model.position).toEqual(Option.some({ x: 0, y: 0 }))
    expect(moveTo(dragging, 2000, 2000, { constrainOffset: 20 }).model.position).toEqual(
      Option.some({ x: 580, y: 460 })
    )
    expect(moveTo(dragging, 2000, 2000, { constrainToViewport: false }).model.position).toEqual(
      Option.some({ x: 1950, y: 1940 })
    )
    expect(moveTo(dragging, 130, 160, { axis: "x" }).model.position).toEqual(Option.some({ x: 80, y: 40 }))
    expect(moveTo(dragging, 130, 160, { axis: "y" }).model.position).toEqual(Option.some({ x: 50, y: 100 }))
  })

  it("ends a drag or a resize, and ignores pointers without one", () => {
    const idle = init({ id: "window" })
    expect(update(pressed("drag"), Message.ReleasedPointer()).outMessages).toEqual([OutMessage.DragEnded()])
    expect(update(pressed("resize"), Message.ReleasedPointer()).outMessages).toEqual([OutMessage.ResizeEnded()])
    expect(update(idle, Message.ReleasedPointer()).outMessages).toEqual([])
    expect(moveTo(idle, 10, 10)).toEqual({ model: idle, commands: [], outMessages: [] })
  })

  it("resizes from the corner within the dimensions and the viewport", () => {
    const resizing = pressed("resize")
    expect(update(init({ id: "window" }), Message.Pressed({ gesture: gesture("resize") })).outMessages).toEqual([
      OutMessage.ResizeStarted()
    ])
    expect(moveTo(resizing, 150, 130).model.size).toEqual(Option.some({ width: 250, height: 150 }))
    expect(moveTo(resizing, 150, 130).outMessages).toEqual([OutMessage.SizeChanged({ width: 250, height: 150 })])
    const dimensions = { minWidth: 180, maxWidth: 300, minHeight: 100, maxHeight: 200 }
    expect(moveTo(resizing, 1000, 1000, { dimensions }).model.size).toEqual(Option.some({ width: 300, height: 200 }))
    expect(moveTo(resizing, -1000, -1000, { dimensions }).model.size).toEqual(Option.some({ width: 180, height: 100 }))
    expect(moveTo(resizing, 5000, 5000).model.size).toEqual(Option.some({ width: 750, height: 560 }))
    expect(moveTo(resizing, 5000, 5000, { constrainOffset: 10 }).model.size).toEqual(
      Option.some({ width: 740, height: 550 })
    )
    expect(moveTo(resizing, 5000, 5000, { constrainToViewport: false }).model.size).toEqual(
      Option.some({ width: 5100, height: 5020 })
    )
  })

  it("resizes from the keyboard in steps of 10", () => {
    const dimensions = { initialWidth: 200, initialHeight: 150, maxWidth: 205, minHeight: 145 }
    const right = update(init({ id: "window" }), Message.PressedResizeKey({ key: "ArrowRight" }), { dimensions })
    expect(right.model.size).toEqual(Option.some({ width: 205, height: 150 }))
    const up = update(right.model, Message.PressedResizeKey({ key: "ArrowUp" }), { dimensions })
    expect(up.model.size).toEqual(Option.some({ width: 205, height: 145 }))
    const plain = update(init({ id: "window" }), Message.PressedResizeKey({ key: "ArrowDown" }))
    expect(plain.model.size).toEqual(Option.some({ width: 0, height: 10 }))
    const left = update(plain.model, Message.PressedResizeKey({ key: "ArrowLeft" }))
    expect(left.model.size).toEqual(Option.some({ width: -10, height: 10 }))
    expect(update(left.model, Message.PressedResizeKey({ key: "Enter" })).model).toBe(left.model)
  })

  it("places from any side, falling back to where the window is", () => {
    const box = { left: 30, top: 40, width: 200, height: 100 }
    const viewport = { width: 800, height: 600 }
    expect(placementOf(box, viewport, { left: 10, top: 20 }, {})).toEqual({ x: 10, y: 20 })
    expect(placementOf(box, viewport, { right: 20, bottom: 30 }, {})).toEqual({ x: 580, y: 470 })
    expect(placementOf(box, viewport, {}, {})).toEqual({ x: 30, y: 40 })
    expect(placementOf(box, viewport, { left: -50, top: 900 }, {})).toEqual({ x: 0, y: 500 })
    expect(placementOf(box, viewport, { left: -50 }, { constrainToViewport: false })).toEqual({ x: -50, y: 40 })
  })
})

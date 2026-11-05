import { describe, expect, it } from "@effect/vitest"
import {
  angleAt,
  findClosestNumber,
  init,
  keyValue,
  Message,
  normalizeRadialValue,
  OutMessage,
  update
} from "./model.ts"

const center = { x: 100, y: 100 }

describe("AngleSlider math, as Mantine's", () => {
  it("measures the angle clockwise from the top", () => {
    expect(angleAt({ x: 100, y: 50 }, center)).toBeCloseTo(0)
    expect(angleAt({ x: 150, y: 100 }, center)).toBeCloseTo(90)
    expect(angleAt({ x: 100, y: 150 }, center)).toBeCloseTo(180)
    expect(angleAt({ x: 50, y: 100 }, center)).toBeCloseTo(270)
  })

  it("normalizes to the step and finds the closest mark", () => {
    expect(normalizeRadialValue(359.6, 1)).toBe(0)
    expect(normalizeRadialValue(44.2, 1)).toBe(45)
    expect(normalizeRadialValue(44.2, 15)).toBe(45)
    expect(normalizeRadialValue(10.123, 0.5)).toBe(10.5)
    expect(normalizeRadialValue(-5, 1)).toBe(0)
    expect(findClosestNumber(100, [0, 90, 180])).toBe(90)
    expect(findClosestNumber(5, [])).toBe(5)
  })

  it("steps with the keyboard and wraps around", () => {
    expect(keyValue("ArrowRight", { value: 10 })).toBe(11)
    expect(keyValue("ArrowUp", { value: 359 })).toBe(0)
    expect(keyValue("ArrowLeft", { value: 0 })).toBe(359)
    expect(keyValue("ArrowDown", { value: 30, step: 15 })).toBe(15)
    expect(keyValue("Home", { value: 30 })).toBe(0)
    expect(keyValue("End", { value: 30 })).toBe(359)
    expect(keyValue("Enter", { value: 30 })).toBe(30)
    const marks = [0, 90, 180, 270]
    expect(keyValue("ArrowRight", { value: 90, marks, restrictToMarks: true })).toBe(180)
    expect(keyValue("ArrowRight", { value: 270, marks, restrictToMarks: true })).toBe(0)
    expect(keyValue("ArrowLeft", { value: 0, marks, restrictToMarks: true })).toBe(270)
    expect(keyValue("ArrowLeft", { value: 180, marks, restrictToMarks: true })).toBe(90)
    expect(keyValue("End", { value: 90, marks, restrictToMarks: true })).toBe(270)
    expect(keyValue("ArrowRight", { value: 100, marks, restrictToMarks: true })).toBe(90)
    expect(keyValue("ArrowRight", { value: 10, marks })).toBe(11)
  })
})

describe("AngleSlider updates", () => {
  const model = init({ id: "angle" })

  it("drags around the centre", () => {
    const pressed = update(model, Message.Pressed({ x: 150, y: 100, center }), { value: 0 })
    expect(pressed.outMessages).toEqual([OutMessage.Changed({ value: 90 }), OutMessage.ScrubStarted()])
    expect(update(pressed.model, Message.Moved({ x: 100, y: 150 }), { value: 90 }).outMessages).toEqual([
      OutMessage.Changed({ value: 180 })
    ])
    const released = update(pressed.model, Message.Released(), { value: 180 })
    expect(released.outMessages).toEqual([OutMessage.ChangeEnded({ value: 180 }), OutMessage.ScrubEnded()])
    expect(
      update(pressed.model, Message.Moved({ x: 60, y: 100 }), {
        value: 0,
        marks: [0, 90, 180, 270],
        restrictToMarks: true
      }).outMessages
    ).toEqual([OutMessage.Changed({ value: 270 })])
    expect(released.model.dragging).toBe(false)
    expect(update(model, Message.Moved({ x: 1, y: 1 }), { value: 0 }).outMessages).toEqual([])
    expect(update(model, Message.Released(), { value: 0 }).outMessages).toEqual([])
    expect(
      update(model, Message.Pressed({ x: 150, y: 100, center }), { value: 0, restrictToMarks: true, marks: [] })
        .outMessages[0]
    ).toEqual(OutMessage.Changed({ value: 90 }))
  })

  it("takes keys and ignores everything while disabled", () => {
    expect(update(model, Message.PressedKey({ key: "ArrowUp" }), { value: 5 }).outMessages).toEqual([
      OutMessage.Changed({ value: 6 }),
      OutMessage.ChangeEnded({ value: 6 })
    ])
    expect(update(model, Message.PressedKey({ key: "ArrowUp" }), { value: 5, disabled: true }).outMessages).toEqual([])
  })
})

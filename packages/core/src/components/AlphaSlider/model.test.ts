import { describe, expect, it } from "@effect/vitest"
import { fractionAt, handledKeys, init, Message, OutMessage, update, valueAt } from "./model.ts"

const alpha = { value: 0.5, maxValue: 1, round: false, decimals: 2 }

const hue = { value: 180, maxValue: 360, round: true }

const track = { left: 100, width: 200 }

describe("colour slider values", () => {
  it("rounds like Mantine's alpha and hue sliders", () => {
    expect(valueAt(0.123456, alpha)).toBe(0.12)
    expect(valueAt(0.5004, hue)).toBe(180)
    expect(valueAt(0.25, { value: 0, maxValue: 4, round: false })).toBe(1)
    expect(fractionAt(150, track)).toBe(0.25)
    expect(fractionAt(50, track)).toBe(0)
    expect(fractionAt(400, track)).toBe(1)
    expect(fractionAt(10, { left: 0, width: 0 })).toBe(0)
    expect([...handledKeys]).toEqual(["ArrowRight", "ArrowLeft"])
  })
})

describe("colour slider dragging", () => {
  it("starts on press, follows the pointer and ends on release", () => {
    const model = init({ id: "alpha" })
    const pressed = update(model, Message.Pressed({ x: 250, track }), alpha)
    expect(pressed.model.dragging).toBe(true)
    expect(pressed.outMessages).toEqual([OutMessage.ScrubStarted(), OutMessage.Changed({ value: 0.75 })])
    const moved = update(pressed.model, Message.Moved({ x: 120 }), alpha)
    expect(moved.outMessages).toEqual([OutMessage.Changed({ value: 0.1 })])
    const released = update(moved.model, Message.Released(), alpha)
    expect(released.model.dragging).toBe(false)
    expect(released.outMessages).toEqual([OutMessage.ChangeEnded({ value: 0.1 }), OutMessage.ScrubEnded()])
    expect(update(model, Message.Moved({ x: 120 }), alpha).outMessages).toEqual([])
    expect(update(model, Message.Released(), alpha).outMessages).toEqual([])
  })

  it("steps five percent with the arrow keys", () => {
    const model = init({ id: "hue" })
    expect(update(model, Message.PressedKey({ key: "ArrowRight" }), hue).outMessages).toEqual([
      OutMessage.Changed({ value: 198 }),
      OutMessage.ChangeEnded({ value: 198 })
    ])
    expect(update(model, Message.PressedKey({ key: "ArrowLeft" }), { ...hue, value: 0 }).outMessages).toEqual([
      OutMessage.Changed({ value: 0 }),
      OutMessage.ChangeEnded({ value: 0 })
    ])
    expect(update(model, Message.PressedKey({ key: "Enter" }), hue).outMessages).toEqual([])
  })
})

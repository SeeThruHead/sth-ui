import { describe, expect, it } from "@effect/vitest"
import { Message as SliderMessage } from "../AlphaSlider/model.ts"
import { init, Message, OutMessage, saturationKeys, setValue, update } from "./model.ts"

const box = { left: 0, top: 0, width: 200, height: 100 }

describe("ColorPicker saturation", () => {
  it("picks saturation and brightness by dragging", () => {
    const model = init({ id: "picker", value: "#ff0000" })
    const pressed = update(model, Message.PressedSaturation({ x: 100, y: 50, box }), {})
    expect(pressed.model.color).toEqual({ h: 0, s: 50, v: 50, a: 1 })
    expect(pressed.outMessages).toEqual([OutMessage.Changed({ value: "#804040" })])
    const moved = update(pressed.model, Message.MovedSaturation({ x: 300, y: -10 }), { format: "rgb" })
    expect(moved.outMessages).toEqual([OutMessage.Changed({ value: "rgb(255, 0, 0)" })])
    const released = update(moved.model, Message.ReleasedSaturation(), {})
    expect(released.outMessages).toEqual([OutMessage.ChangeEnded({ value: "#ff0000" })])
    expect(update(model, Message.MovedSaturation({ x: 1, y: 1 }), {}).outMessages).toEqual([])
    expect(update(model, Message.ReleasedSaturation(), {}).outMessages).toEqual([])
    const empty = update(model, Message.PressedSaturation({ x: 5, y: 5, box: { ...box, width: 0, height: 0 } }), {})
    expect(empty.model.color).toMatchObject({ s: 0, v: 100 })
    expect(init({ id: "white" }).color).toEqual({ h: 0, s: 0, v: 100, a: 1 })
  })

  it("moves with the arrow keys", () => {
    const model = init({ id: "picker", value: "#ff0000" })
    expect(update(model, Message.PressedSaturationKey({ key: "ArrowLeft" }), {}).outMessages).toEqual([
      OutMessage.Changed({ value: "#ff0d0d" }),
      OutMessage.ChangeEnded({ value: "#ff0d0d" })
    ])
    expect(update(model, Message.PressedSaturationKey({ key: "ArrowDown" }), {}).model.color.v).toBe(95)
    expect(update(model, Message.PressedSaturationKey({ key: "ArrowUp" }), {}).model.color.v).toBe(100)
    expect(update(model, Message.PressedSaturationKey({ key: "ArrowRight" }), {}).model.color.s).toBe(100)
    expect(update(model, Message.PressedSaturationKey({ key: "Enter" }), {}).outMessages).toEqual([])
    expect(saturationKeys.has("ArrowUp")).toBe(true)
  })
})

describe("ColorPicker hue, alpha and swatches", () => {
  const model = init({ id: "picker", value: "#ff0000" })

  it("takes hue and alpha from the sliders", () => {
    const hue = update(model, Message.GotHue({ message: SliderMessage.PressedKey({ key: "ArrowRight" }) }), {})
    expect(hue.model.color.h).toBe(18)
    expect(hue.outMessages).toEqual([
      OutMessage.Changed({ value: "#ff4d00" }),
      OutMessage.ChangeEnded({ value: "#ff4d00" })
    ])
    const alpha = update(model, Message.GotAlpha({ message: SliderMessage.PressedKey({ key: "ArrowLeft" }) }), {
      format: "rgba"
    })
    expect(alpha.outMessages).toEqual([
      OutMessage.Changed({ value: "rgba(255, 0, 0, 0.95)" }),
      OutMessage.ChangeEnded({ value: "rgba(255, 0, 0, 0.95)" })
    ])
    const dragging = update(
      model,
      Message.GotHue({ message: SliderMessage.Pressed({ x: 50, track: { left: 0, width: 100 } }) }),
      {}
    )
    expect(dragging.model.hue.dragging).toBe(true)
    expect(dragging.model.color.h).toBe(180)
    expect(update(dragging.model, Message.GotHue({ message: SliderMessage.Released() }), {}).outMessages).toEqual([
      OutMessage.ChangeEnded({ value: "#00ffff" })
    ])
  })

  it("picks swatches and follows the value", () => {
    const picked = update(model, Message.PickedSwatch({ color: "#00f" }), { format: "rgb" })
    expect(picked.outMessages).toEqual([
      OutMessage.Changed({ value: "#00f" }),
      OutMessage.SwatchClicked({ value: "rgb(0, 0, 255)" }),
      OutMessage.ChangeEnded({ value: "rgb(0, 0, 255)" })
    ])
    expect(setValue(model, "#00ff00").color.h).toBe(120)
    expect(setValue(model, "nope")).toBe(model)
    expect(setValue({ ...model, dragging: true }, "#00ff00")).toEqual({ ...model, dragging: true })
  })
})

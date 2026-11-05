import { afterEach, describe, expect, it, vi } from "@effect/vitest"
import { Effect } from "effect"
import { Message as PickerMessage } from "../ColorPicker/model.ts"
import { init, isRemembered, Message, OpenEyeDropper, OutMessage, setValue, update } from "./model.ts"

const context = { value: "#ff0000" }

describe("ColorInput typing and blurring", () => {
  it("opens on focus and click and reports typed values", () => {
    const model = init({ id: "color", value: "#ff0000", eyeDropperSupported: false })
    expect(model.picker.color.h).toBe(0)
    expect(update(model, Message.Focused(), context).model.opened).toBe(true)
    expect(update(model, Message.Clicked(), context).model.opened).toBe(true)
    const typed = update(model, Message.Typed({ value: "#00f" }), { ...context, format: "rgb" })
    expect(typed.outMessages).toEqual([
      OutMessage.Changed({ value: "#00f" }),
      OutMessage.ChangeEnded({ value: "rgb(0, 0, 255)" })
    ])
    expect(typed.model.lastValidValue).toBe("#00f")
    expect(typed.model.picker.color.h).toBe(240)
    const partial = update(model, Message.Typed({ value: "#00" }), context)
    expect(partial.outMessages).toEqual([OutMessage.Changed({ value: "#00" })])
    expect(partial.model.lastValidValue).toBe("#ff0000")
    expect(init({ id: "empty" }).lastValidValue).toBe("")
    expect(init({ id: "empty" }).picker.color).toEqual({ h: 0, s: 0, v: 0, a: 1 })
    expect(init({ id: "bad", value: "nope" }).lastValidValue).toBe("")
    expect(isRemembered("  ")).toBe(true)
  })

  it("puts the last valid value back on blur", () => {
    const model = { ...init({ id: "color", value: "#ff0000" }), opened: true }
    const fixed = update(model, Message.Blurred(), { value: "#ff" })
    expect(fixed.model.opened).toBe(false)
    expect(fixed.outMessages).toEqual([OutMessage.Changed({ value: "#ff0000" })])
    expect(update(model, Message.Blurred(), { value: "#ff0000" }).outMessages).toEqual([])
    expect(update(model, Message.Blurred(), { value: "#ff", fixOnBlur: false }).outMessages).toEqual([])
    expect(setValue(model, "#00ff00").picker.color.h).toBe(120)
  })
})

describe("ColorInput picker and eye dropper", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("follows the picker and closes on a swatch when asked", () => {
    const model = { ...init({ id: "color", value: "#ff0000" }), opened: true }
    const keyed = update(
      model,
      Message.GotPicker({ message: PickerMessage.PressedSaturationKey({ key: "ArrowLeft" }) }),
      context
    )
    expect(keyed.outMessages).toEqual([
      OutMessage.Changed({ value: "#ff0d0d" }),
      OutMessage.ChangeEnded({ value: "#ff0d0d" })
    ])
    expect(keyed.model.lastValidValue).toBe("#ff0d0d")
    const swatch = PickerMessage.PickedSwatch({ color: "#00f" })
    expect(update(model, Message.GotPicker({ message: swatch }), context).model.opened).toBe(true)
    expect(
      update(model, Message.GotPicker({ message: swatch }), { ...context, closeOnColorSwatchClick: true }).model.opened
    ).toBe(false)
  })

  it("opens the eye dropper and takes its colour", () => {
    const model = init({ id: "color", value: "#ff0000" })
    expect(update(model, Message.PressedEyeDropper(), context).commands).toHaveLength(1)
    const picked = update(model, Message.PickedWithEyeDropper({ color: "#00ff00" }), { ...context, format: "rgba" })
    expect(picked.outMessages).toEqual([
      OutMessage.Changed({ value: "rgba(0, 255, 0, 1)" }),
      OutMessage.ChangeEnded({ value: "rgba(0, 255, 0, 1)" })
    ])
    expect(update(model, Message.ClosedEyeDropper(), context).model).toBe(model)
    expect(update(model, Message.Anchored(), context).model).toBe(model)
  })

  it.effect("runs the eye dropper where the browser has one", () =>
    Effect.gen(function* () {
      const missing = yield* OpenEyeDropper({ id: "color" }).effect
      expect(missing).toEqual(Message.ClosedEyeDropper())
      vi.stubGlobal(
        "EyeDropper",
        class {
          open = () => Promise.resolve({ sRGBHex: "#228be6" })
        }
      )
      expect(init({ id: "color" }).eyeDropperSupported).toBe(true)
      const picked = yield* OpenEyeDropper({ id: "color" }).effect
      expect(picked).toEqual(Message.PickedWithEyeDropper({ color: "#228be6" }))
      vi.stubGlobal(
        "EyeDropper",
        class {
          open = () => Promise.reject(new Error("cancelled"))
        }
      )
      const cancelled = yield* OpenEyeDropper({ id: "color" }).effect
      expect(cancelled).toEqual(Message.ClosedEyeDropper())
    })
  )
})

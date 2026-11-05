import { describe, expect, it } from "@effect/vitest"
import * as FoldkitSlider from "@foldkit/ui/slider"
import { restrictedValue, SliderOutMessage, updateWith } from "./model.ts"

const model = FoldkitSlider.init({ id: "slider", min: 0, max: 100, step: 1 })

const marks = [{ value: 0 }, { value: 25 }, { value: 50 }, { value: 100 }]

describe("Slider extras, as Mantine's", () => {
  it("clamps to the domain, rounds to the precision and snaps to marks", () => {
    expect(restrictedValue({ value: 50, domain: [20, 80] }, 90, false)).toBe(80)
    expect(restrictedValue({ value: 50, precision: 1 }, 33.333, false)).toBe(33.3)
    expect(restrictedValue({ value: 50, marks, restrictToMarks: true }, 40, false)).toBe(50)
    expect(restrictedValue({ value: 50, marks, restrictToMarks: true }, 51, true)).toBe(100)
    expect(restrictedValue({ value: 50, marks, restrictToMarks: true }, 49, true)).toBe(25)
    expect(restrictedValue({ value: 100, marks, restrictToMarks: true }, 101, true)).toBe(100)
    expect(restrictedValue({ value: 50, marks: [], restrictToMarks: true }, 42, false)).toBe(42)
    expect(restrictedValue({ value: 50, marks }, 42, false)).toBe(42)
  })

  it("reports changed values and the end of a change", () => {
    const keyed = updateWith(
      model,
      FoldkitSlider.Message.PressedKeyboardNavigation({ direction: "StepIncrement", value: 40 }),
      { value: 40 }
    )
    expect(keyed.outMessages).toEqual([
      SliderOutMessage.ChangedValue({ value: 41 }),
      SliderOutMessage.ChangeEnded({ value: 41 })
    ])
    const pressed = updateWith(model, FoldkitSlider.Message.PressedPointer({ value: 30, originValue: 40 }), {
      value: 40
    })
    expect(pressed.outMessages).toEqual([SliderOutMessage.ChangedValue({ value: 30 })])
    const released = updateWith(pressed.model, FoldkitSlider.Message.ReleasedDragPointer(), { value: 30 })
    expect(released.outMessages).toEqual([SliderOutMessage.ChangeEnded({ value: 30 })])
    expect(updateWith(model, FoldkitSlider.Message.CancelledDrag(), { value: 30 }).outMessages).toEqual([])
  })
})

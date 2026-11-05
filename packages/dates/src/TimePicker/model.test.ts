import { describe, expect, it } from "@effect/vitest"
import { emptyFields } from "../time/clock.ts"
import { FocusField } from "./focus.ts"
import { boundsOf, fieldId, formatOf, hiddenValue, init, Message, OutMessage, setValue, update } from "./model.ts"
import type { TimePickerContext } from "./model.ts"

const twelve: TimePickerContext = { format: "12h" }
const seconds: TimePickerContext = { withSeconds: true }

const focusOn = (field: string) => [{ selector: `#t-${field}` }]

const targets = (commands: ReadonlyArray<unknown>) => commands.map((command) => Reflect.get(Object(command), "args"))

const empty = init({ id: "t" })

const filled = init({ id: "t", value: "14:30" })

const type = (field: "hours" | "minutes" | "seconds", text: string) => Message.Typed({ field, text })

const key = (field: "hours" | "minutes" | "seconds", pressed: string, wholeSelected = false) =>
  Message.PressedKey({ field, key: pressed, wholeSelected })

describe("time picker state, as Mantine's useTimePicker", () => {
  it("reads the value into fields", () => {
    expect(filled.fields).toEqual({ hours: 14, minutes: 30, seconds: null, amPm: null })
    expect(filled.wasInvalid).toBe(false)
    expect(empty.wasInvalid).toBe(true)
    expect(init({ id: "t", value: "14:30" }, twelve).fields).toEqual({
      hours: 2,
      minutes: 30,
      seconds: null,
      amPm: "PM"
    })
    expect(fieldId("t", "amPm")).toBe("t-amPm")
    expect(formatOf({ type: "duration", format: "12h" })).toBe("24h")
  })

  it("bounds each field by the format and steps", () => {
    expect(boundsOf("hours", {})).toEqual({ min: 0, max: 23, step: 1 })
    expect(boundsOf("hours", { ...twelve, hoursStep: 2 })).toEqual({ min: 1, max: 12, step: 2 })
    expect(boundsOf("hours", { type: "duration" }).max).toBe(Number.POSITIVE_INFINITY)
    expect(boundsOf("minutes", { minutesStep: 5 })).toEqual({ min: 0, max: 59, step: 5 })
    expect(boundsOf("seconds", { secondsStep: 10 })).toEqual({ min: 0, max: 59, step: 10 })
  })

  it("reports the value once the shown fields are filled, and empty once when it stops being whole", () => {
    const hours = update(empty, type("hours", "9"))
    expect(hours.model.fields.hours).toBe(9)
    expect(hours.outMessages).toEqual([])
    expect(targets(hours.commands)).toEqual(focusOn("minutes"))
    const minutes = update(hours.model, type("minutes", "07"))
    expect(minutes.outMessages).toEqual([OutMessage.Changed({ value: "09:07" })])
    const cleared = update(minutes.model, key("minutes", "Backspace"))
    expect(cleared.outMessages).toEqual([OutMessage.Changed({ value: "" })])
    expect(update(cleared.model, key("hours", "Backspace")).outMessages).toEqual([])
    expect(targets(update(empty, type("hours", "1")).commands)).toEqual(focusOn("hours"))
    expect(update(empty, type("hours", "x"))).toEqual({ model: empty, commands: [], outMessages: [] })
  })

  it("moves between fields with the keys and auto-advance", () => {
    expect(targets(update(filled, key("hours", "ArrowRight")).commands)).toEqual(focusOn("minutes"))
    expect(targets(update(filled, key("hours", "ArrowLeft")).commands)).toEqual([])
    expect(targets(update(filled, key("minutes", "ArrowLeft")).commands)).toEqual(focusOn("hours"))
    expect(targets(update(filled, key("minutes", "ArrowRight")).commands)).toEqual([])
    expect(targets(update(filled, key("minutes", "ArrowRight"), seconds).commands)).toEqual(focusOn("seconds"))
    expect(targets(update(filled, key("seconds", "ArrowLeft"), seconds).commands)).toEqual(focusOn("minutes"))
    expect(targets(update(filled, key("minutes", "ArrowRight"), twelve).commands)).toEqual(focusOn("amPm"))
    expect(targets(update(filled, key("seconds", "ArrowRight"), { ...twelve, withSeconds: true }).commands)).toEqual(
      focusOn("amPm")
    )
    expect(update(filled, key("hours", "ArrowUp")).outMessages).toEqual([OutMessage.Changed({ value: "15:30" })])
    expect(update(filled, key("hours", "x"))).toEqual({ model: filled, commands: [], outMessages: [] })
    expect(targets(update(empty, type("hours", "5"), { type: "duration" }).commands)).toEqual(focusOn("hours"))
  })

  it("wraps 12 hour input and turns a left-behind zero into 12", () => {
    const pm = init({ id: "t", value: "14:30" }, twelve)
    expect(update(pm, Message.ChoseNumber({ field: "hours", value: 13 }), twelve).model.fields.hours).toBe(1)
    expect(update(pm, Message.LeftHours({ text: "00" }), twelve).outMessages).toEqual([
      OutMessage.Changed({ value: "12:30" })
    ])
    expect(update(pm, Message.LeftHours({ text: "05" }), twelve).outMessages).toEqual([])
    expect(update(pm, Message.LeftHours({ text: "" }), twelve).outMessages).toEqual([])
    expect(update(filled, Message.LeftHours({ text: "00" })).outMessages).toEqual([])
  })

  it("follows Mantine's am/pm keys", () => {
    const pm = init({ id: "t", value: "14:30" }, twelve)
    const amPm = (pressed: string, code = "") => update(pm, Message.PressedAmPmKey({ key: pressed, code }), twelve)
    expect(amPm("Home").outMessages).toEqual([OutMessage.Changed({ value: "02:30" })])
    expect(amPm("a", "KeyA").model.fields.amPm).toBe("AM")
    expect(amPm("End").model.fields.amPm).toBe("PM")
    expect(amPm("p", "KeyP").model.fields.amPm).toBe("PM")
    expect(amPm("ArrowUp").model.fields.amPm).toBe("AM")
    expect(
      update(
        { ...pm, fields: { ...pm.fields, amPm: "AM" } },
        Message.PressedAmPmKey({ key: "ArrowDown", code: "" }),
        twelve
      ).model.fields.amPm
    ).toBe("PM")
    expect(amPm("Backspace").model.fields.amPm).toBeNull()
    const blank = { ...pm, fields: { ...pm.fields, amPm: null } }
    expect(targets(update(blank, Message.PressedAmPmKey({ key: "Delete", code: "" }), twelve).commands)).toEqual(
      focusOn("minutes")
    )
    expect(targets(amPm("ArrowLeft").commands)).toEqual(focusOn("minutes"))
    const fromAmPm = update(pm, Message.PressedAmPmKey({ key: "ArrowLeft", code: "" }), {
      ...twelve,
      withSeconds: true
    })
    expect(targets(fromAmPm.commands)).toEqual(focusOn("seconds"))
    expect(amPm("x").outMessages).toEqual([])
    expect(update(pm, Message.ChoseAmPm({ value: "AM" }), twelve).outMessages).toEqual([
      OutMessage.Changed({ value: "02:30" })
    ])
  })

  it("parses and clamps a paste", () => {
    expect(update(empty, Message.Pasted({ text: "25:61" }), { max: "20:00" }).outMessages).toEqual([
      OutMessage.Changed({ value: "20:00" })
    ])
    expect(update(empty, Message.Pasted({ text: "07:15" })).model.fields).toEqual({
      hours: 7,
      minutes: 15,
      seconds: null,
      amPm: null
    })
    expect(
      update(empty, Message.Pasted({ text: "30:00:00" }), { type: "duration", withSeconds: true }).outMessages
    ).toEqual([OutMessage.Changed({ value: "30:00:00" })])
    expect(update(empty, Message.Pasted({ text: "nope" })).outMessages).toEqual([])
    expect(
      update(empty, Message.Pasted({ text: "7.15" }), {
        pasteSplit: () => ({ hours: 7, minutes: 15, seconds: null, amPm: null })
      }).outMessages
    ).toEqual([OutMessage.Changed({ value: "07:15" })])
  })

  it("opens on focus, reports focus once, and clamps on leaving", () => {
    const opened = update(empty, Message.FocusedField())
    expect(opened.model).toMatchObject({ opened: true, focused: true })
    expect(opened.outMessages).toEqual([OutMessage.Focused()])
    expect(update(opened.model, Message.FocusedField()).outMessages).toEqual([])
    expect(update(empty, Message.FocusedField(), { disabled: true }).model.opened).toBe(false)
    expect(targets(update(empty, Message.ClickedRoot()).commands)).toEqual(focusOn("hours"))
    const late = { ...filled, opened: true, focused: true }
    const clamped = update(late, Message.LeftFields(), { max: "12:00" })
    expect(clamped.model).toMatchObject({ opened: false, focused: false, fields: { hours: 12, minutes: 0 } })
    expect(clamped.outMessages).toEqual([OutMessage.Changed({ value: "12:00" }), OutMessage.Blurred()])
    expect(update(late, Message.LeftFields(), { min: "12:00" }).outMessages).toEqual([OutMessage.Blurred()])
    expect(update(late, Message.LeftFields()).outMessages).toEqual([OutMessage.Blurred()])
  })

  it("clears, takes presets and ignores edits when read only", () => {
    const cleared = update(filled, Message.Cleared())
    expect(cleared.model).toEqual({ ...filled, fields: emptyFields, wasInvalid: true })
    expect(targets(cleared.commands)).toEqual(focusOn("hours"))
    expect(cleared.outMessages).toEqual([OutMessage.Changed({ value: "" })])
    expect(FocusField({ selector: "#x" }).name).toBe("TimePickerFocusField")
    const open = { ...filled, opened: true }
    expect(update(open, Message.ChosePreset({ value: "09:15" })).model).toMatchObject({
      opened: true,
      fields: { hours: 9, minutes: 15 }
    })
    expect(
      update(open, Message.ChosePreset({ value: "09:15" }), { closeDropdownOnPresetSelect: true }).model.opened
    ).toBe(false)
    expect(update(filled, type("hours", "9"), { readOnly: true })).toEqual({
      model: filled,
      commands: [],
      outMessages: []
    })
    expect(update(filled, Message.FocusedField(), { readOnly: true }).model.focused).toBe(true)
    expect(update(filled, Message.CompletedFocus())).toEqual({ model: filled, commands: [], outMessages: [] })
  })

  it("can be given a value and gives the hidden value", () => {
    expect(setValue(empty, "08:05").fields.hours).toBe(8)
    expect(setValue(filled, "").wasInvalid).toBe(true)
    expect(hiddenValue(filled)).toBe("14:30")
    expect(hiddenValue(empty)).toBe("")
  })
})

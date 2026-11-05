import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import * as Calendar from "../Calendar/model.ts"
import { init, Message, OutMessage, setValue, update } from "./model.ts"

const today = "2024-05-09"

const empty = init({ id: "d", today })

const filled = init({ id: "d", today, value: "2024-05-14" })

describe("date input state, as Mantine's DateInput", () => {
  it("shows the value in its format and opens on the value's month", () => {
    expect(filled.text).toBe("May 14, 2024")
    expect(filled.calendar.date).toBe("2024-05-01")
    expect(init({ id: "d", today, value: "2024-05-14" }, { valueFormat: "DD/MM/YYYY" }).text).toBe("14/05/2024")
    expect(init({ id: "d", today, value: null }).text).toBe("")
    expect(empty.calendar.date).toBe("2024-05-01")
  })

  it("opens on focus and click, and closes on Escape", () => {
    expect(update(empty, Message.Focused()).model.opened).toBe(true)
    const open = update(empty, Message.Clicked()).model
    expect(open.opened).toBe(true)
    expect(update(open, Message.PressedEscape()).model.opened).toBe(false)
    expect(update(open, Message.Anchored())).toEqual({ model: open, outMessages: [] })
  })

  it("takes a typed date that parses and is within the limits", () => {
    const typed = update(empty, Message.Typed({ text: "June 3, 2024" }))
    expect(typed.outMessages).toEqual([OutMessage.Changed({ value: "2024-06-03" })])
    expect(typed.model.calendar.date).toBe("2024-06-01")
    expect(typed.model.text).toBe("June 3, 2024")
    expect(typed.model.opened).toBe(true)
    expect(update(empty, Message.Typed({ text: "June 3" })).outMessages).toEqual([])
    expect(update(empty, Message.Typed({ text: "2024-06-03" }), { maxDate: "2024-05-31" }).outMessages).toEqual([])
    expect(
      update(empty, Message.Typed({ text: "3.6.24" }), { dateParser: () => Option.some("2024-06-03") }).model.value
    ).toBe("2024-06-03")
  })

  it("clears on empty text only when clearable or deselectable", () => {
    expect(update(filled, Message.Typed({ text: " " })).outMessages).toEqual([])
    expect(update(filled, Message.Typed({ text: "" }), { clearable: true }).outMessages).toEqual([
      OutMessage.Changed({ value: null })
    ])
    expect(update(filled, Message.Typed({ text: "" }), { allowDeselect: true }).model.value).toBeNull()
  })

  it("puts the formatted value back on blur unless fixOnBlur is off", () => {
    const half = update({ ...filled, opened: true }, Message.Typed({ text: "May 1" })).model
    expect(update(half, Message.Blurred()).model).toEqual({ ...half, opened: false, text: "May 14, 2024" })
    expect(update(half, Message.Blurred(), { fixOnBlur: false }).model.text).toBe("May 1")
  })

  it("picks a day, deselecting it when clearable", () => {
    const picked = update({ ...empty, opened: true }, Message.PickedDay({ date: "2024-05-20" }))
    expect(picked.model).toMatchObject({ value: "2024-05-20", text: "May 20, 2024", opened: false })
    expect(update(filled, Message.PickedDay({ date: "2024-05-14" })).model.value).toBe("2024-05-14")
    expect(update(filled, Message.PickedDay({ date: "2024-05-14" }), { clearable: true }).model).toMatchObject({
      value: null,
      text: ""
    })
    expect(
      update(filled, Message.PickedDay({ date: "2024-05-14" }), { clearable: true, allowDeselect: false }).model.value
    ).toBe("2024-05-14")
  })

  it("applies presets, clears and pages", () => {
    expect(update(empty, Message.ChosePreset({ value: "2023-12-25" })).model).toMatchObject({
      value: "2023-12-25",
      calendar: { date: "2023-12-01" }
    })
    expect(update(filled, Message.ChosePreset({ value: null })).model.value).toBeNull()
    expect(update(filled, Message.Cleared())).toEqual({
      model: { ...filled, value: null, text: "" },
      outMessages: [OutMessage.Changed({ value: null })]
    })
    expect(update(empty, Message.GotCalendar({ message: Calendar.Message.Next() })).model.calendar.date).toBe(
      "2024-06-01"
    )
  })

  it("can be given a value", () => {
    expect(setValue(empty, "2025-01-02")).toMatchObject({
      value: "2025-01-02",
      text: "January 2, 2025",
      calendar: { date: "2025-01-01" }
    })
    expect(setValue(filled, null)).toMatchObject({ value: null, text: "", calendar: { date: "2024-05-01" } })
  })
})

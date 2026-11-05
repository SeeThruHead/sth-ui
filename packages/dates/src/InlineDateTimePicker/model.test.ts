import { describe, expect, it } from "@effect/vitest"
import * as Picker from "../picker/model.ts"
import * as TimePicker from "../TimePicker/model.ts"
import {
  completedFocus,
  dateLimits,
  init,
  liftTime,
  Message,
  OutMessage,
  pickerOptions,
  setValue,
  timeContext,
  update
} from "./model.ts"

const today = "2024-05-09"

const pick = (date: string) => Message.GotPicker({ message: Picker.Message.Picked({ date }) })

const startTime = (field: "hours" | "minutes", text: string) =>
  Message.GotStart({ message: TimePicker.Message.Typed({ field, text }) })

const endTime = (field: "hours" | "minutes", text: string) =>
  Message.GotEnd({ message: TimePicker.Message.Typed({ field, text }) })

const targets = (commands: ReadonlyArray<unknown>) => commands.map((command) => Reflect.get(Object(command), "name"))

describe("date and time state, as Mantine's InlineDateTimePicker", () => {
  it("starts from the value's dates and times", () => {
    const model = init({ id: "dt", today, value: ["2024-05-14 10:30:00"] })
    expect(model.picker.selection.value).toEqual(["2024-05-14"])
    expect(model.startTime).toBe("10:30")
    expect(model.start.fields).toMatchObject({ hours: 10, minutes: 30 })
    expect(init({ id: "dt", today, value: ["2024-05-14 10:30:05"] }, { withSeconds: true }).startTime).toBe("10:30:05")
    expect(init({ id: "dt", today }, { defaultTimeValue: "09:00" })).toMatchObject({
      startTime: "09:00",
      endTime: "09:00"
    })
    expect(init({ id: "dt", today, type: "range", value: ["2024-05-01 08:00", "2024-05-03 18:00"] })).toMatchObject({
      startTime: "08:00",
      endTime: "18:00"
    })
    expect(init({ id: "dt", today, date: "2024-01-01" }).picker.calendar.date).toBe("2024-01-01")
  })

  it("puts a picked day at the chosen time, clamped to the limits, and focuses the time", () => {
    const model = init({ id: "dt", today, value: ["2024-05-14 10:30:00"] })
    const picked = update(model, pick("2024-05-20"))
    expect(picked.outMessages).toEqual([OutMessage.Changed({ value: ["2024-05-20 10:30:00"] })])
    expect(targets(picked.commands)).toEqual(["TimePickerFocusField"])
    expect(update(init({ id: "dt", today }), pick("2024-05-20")).outMessages).toEqual([
      OutMessage.Changed({ value: ["2024-05-20 00:00:00"] })
    ])
    expect(update(init({ id: "dt", today }), pick("2024-05-20"), { defaultTimeValue: "12:00" }).model.value).toEqual([
      "2024-05-20 12:00:00"
    ])
    expect(
      update(init({ id: "dt", today }), pick("2024-05-20"), { minDate: "2024-05-20 09:30:00" }).model.value
    ).toEqual(["2024-05-20 09:30:00"])
    const deselected = update(picked.model, pick("2024-05-20"), { allowDeselect: true })
    expect(deselected.outMessages).toEqual([])
    expect(deselected.model.value).toEqual(["2024-05-20 10:30:00"])
  })

  it("sets the time of the picked day, and keeps a time with no day for the next pick", () => {
    const empty = init({ id: "dt", today })
    const typed = update(update(empty, startTime("hours", "14")).model, startTime("minutes", "45"))
    expect(typed.model.startTime).toBe("14:45")
    expect(typed.outMessages).toEqual([])
    expect(update(typed.model, pick("2024-05-02")).model.value).toEqual(["2024-05-02 14:45:00"])
    const dated = init({ id: "dt", today, value: ["2024-05-14 10:30:00"] })
    expect(update(dated, startTime("hours", "16")).outMessages).toEqual([
      OutMessage.Changed({ value: ["2024-05-14 16:30:00"] })
    ])
    expect(update(dated, Message.GotStart({ message: TimePicker.Message.Cleared() })).outMessages).toEqual([])
    expect(update(dated, Message.GotStart({ message: TimePicker.Message.CompletedFocus() })).outMessages).toEqual([])
  })

  it("picks a range at the start and end times", () => {
    const context = { defaultTimeValue: "09:00" }
    const range = init({ id: "dt", today, type: "range" }, context)
    const started = update(range, pick("2024-05-10"), context)
    expect(started.outMessages).toEqual([OutMessage.Changed({ value: ["2024-05-10 09:00:00"] })])
    expect(started.commands).toEqual([])
    const done = update(started.model, pick("2024-05-12"), context)
    expect(done.outMessages).toEqual([OutMessage.Changed({ value: ["2024-05-10 09:00:00", "2024-05-12 09:00:00"] })])
    expect(targets(done.commands)).toEqual(["TimePickerFocusField"])
    expect(update(done.model, endTime("hours", "18")).model.value).toEqual([
      "2024-05-10 09:00:00",
      "2024-05-12 18:00:00"
    ])
    expect(update(started.model, endTime("hours", "18")).outMessages).toEqual([])
    const typedEnd = update(
      update(started.model, endTime("hours", "18"), context).model,
      endTime("minutes", "15"),
      context
    )
    expect(typedEnd.model.endTime).toBe("18:15")
    expect(update(typedEnd.model, pick("2024-05-12"), context).model.value).toEqual([
      "2024-05-10 09:00:00",
      "2024-05-12 18:15:00"
    ])
    const plain = init({ id: "dt", today, type: "range" })
    expect(update(update(plain, pick("2024-05-10")).model, pick("2024-05-11")).model.value).toEqual([
      "2024-05-10 00:00:00",
      "2024-05-11 00:00:00"
    ])
  })

  it("limits the times on the limit days and passes paging through", () => {
    const model = init({ id: "dt", today, type: "range", value: ["2024-05-09 10:00", "2024-05-20 10:00"] })
    const context = { minDate: "2024-05-09 08:30:00", maxDate: "2024-05-20 17:00:00" }
    expect(timeContext(model, "start", context)).toMatchObject({ min: "08:30:00", withSeconds: false })
    expect(timeContext(model, "end", context)).toMatchObject({ max: "17:00:00" })
    expect(timeContext(model, "end", context)).not.toHaveProperty("min")
    expect(timeContext(model, "start", { timePicker: { format: "12h" } })).toMatchObject({ format: "12h" })
    expect(dateLimits(context)).toEqual({ minDate: "2024-05-09", maxDate: "2024-05-20" })
    expect(dateLimits({})).toEqual({})
    expect(pickerOptions({ ...context, withSeconds: true, allowDeselect: true, numberOfColumns: 2 })).toEqual({
      allowDeselect: true,
      numberOfColumns: 2
    })
    const paged = update(
      model,
      Message.GotPicker({ message: Picker.Message.GotCalendar({ message: { _tag: "Next" } }) })
    )
    expect(paged.outMessages).toEqual([])
    expect(paged.model.picker.calendar.date).toBe("2024-06-01")
  })

  it("submits, and can be given a value", () => {
    expect(liftTime("start")(TimePicker.Message.Cleared())).toEqual(
      Message.GotStart({ message: TimePicker.Message.Cleared() })
    )
    expect(liftTime("end")(TimePicker.Message.Cleared())).toEqual(
      Message.GotEnd({ message: TimePicker.Message.Cleared() })
    )
    expect(completedFocus()).toEqual(Message.CompletedFocus())
    const model = init({ id: "dt", today })
    expect(update(model, Message.Submitted()).outMessages).toEqual([OutMessage.Submitted()])
    expect(update(model, Message.CompletedFocus()).outMessages).toEqual([])
    expect(setValue(model, ["2024-02-02 02:02:00"])).toMatchObject({
      startTime: "02:02",
      value: ["2024-02-02 02:02:00"]
    })
  })
})

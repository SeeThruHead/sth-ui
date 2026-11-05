import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import * as Calendar from "../Calendar/model.ts"
import { calendarContext, init, Message, OutMessage, setValue, stateOf, update } from "./model.ts"

const days = init({ id: "p", today: "2024-05-09" })

describe("picker state, as Mantine's pickers", () => {
  it("opens at the date, else the first value, else today", () => {
    expect(days.calendar).toEqual({ id: "p", date: "2024-05-01", level: "month" })
    expect(init({ id: "p", today: "2024-05-09", value: ["2022-03-04"] }).calendar.date).toBe("2022-03-01")
    expect(init({ id: "p", today: "2024-05-09", date: "2021-01-20", value: ["2022-03-04"] }).calendar.date).toBe(
      "2021-01-01"
    )
    expect(init({ id: "p", today: "2024-05-09", level: "month" }).calendar.level).toBe("year")
    expect(init({ id: "p", today: "2024-05-09", level: "year", calendarLevel: "month" }).calendar.level).toBe("decade")
    expect(calendarContext(init({ id: "p", today: "2024-05-09", level: "year" }), { numberOfColumns: 2 })).toEqual({
      numberOfColumns: 2,
      minLevel: "decade"
    })
  })

  it("picks days and reports the value", () => {
    const picked = update(days, Message.Picked({ date: "2024-05-12" }))
    expect(picked.outMessages).toEqual([OutMessage.Changed({ value: ["2024-05-12"] })])
    expect(stateOf(picked.model, "2024-05-12").selected).toBe(true)
    expect(
      update(picked.model, Message.Picked({ date: "2024-05-12" }), { allowDeselect: true }).model.selection.value
    ).toEqual([])
  })

  it("previews a range while hovering and forgets it on leaving", () => {
    const range = init({ id: "p", today: "2024-05-09", type: "range" })
    const started = update(range, Message.Picked({ date: "2024-05-10" })).model
    const hovering = update(started, Message.Hovered({ date: "2024-05-14" }))
    expect(hovering.outMessages).toEqual([])
    expect(stateOf(hovering.model, "2024-05-12").inRange).toBe(true)
    expect(update(hovering.model, Message.Left()).model.selection.hovered).toEqual(Option.none())
  })

  it("picks months and years from the calendar's lists without going down a level", () => {
    const months = init({ id: "p", today: "2024-05-09", level: "month", type: "multiple" })
    const chose = update(months, Message.GotCalendar({ message: Calendar.Message.ChoseMonth({ month: "2024-07-01" }) }))
    expect(chose.model.calendar.level).toBe("year")
    expect(chose.outMessages).toEqual([
      OutMessage.GotCalendar({ message: Calendar.OutMessage.MonthSelected({ month: "2024-07-01" }) }),
      OutMessage.Changed({ value: ["2024-07-01"] })
    ])
    const years = init({ id: "p", today: "2024-05-09", level: "year" })
    const year = update(years, Message.GotCalendar({ message: Calendar.Message.ChoseYear({ year: "2027-01-01" }) }))
    expect(year.model.selection.value).toEqual(["2027-01-01"])
    expect(year.model.calendar.level).toBe("decade")
    const paged = update(days, Message.GotCalendar({ message: Calendar.Message.Next() }), { numberOfColumns: 2 })
    expect(paged.model.calendar.date).toBe("2024-07-01")
    expect(paged.outMessages).toEqual([
      OutMessage.GotCalendar({ message: Calendar.OutMessage.DateChanged({ date: "2024-07-01" }) })
    ])
    const up = update(days, Message.GotCalendar({ message: Calendar.Message.LevelUp() })).model
    expect(
      update(up, Message.GotCalendar({ message: Calendar.Message.ChoseMonth({ month: "2024-02-01" }) })).model.selection
        .value
    ).toEqual([])
  })

  it("applies a preset and shows its first date", () => {
    const up = update(
      init({ id: "p", today: "2024-05-09", type: "range" }),
      Message.GotCalendar({ message: Calendar.Message.LevelUp() })
    ).model
    const chosen = update(up, Message.ChosePreset({ value: ["2023-12-25", "2024-01-02"] }))
    expect(chosen.model.calendar).toEqual({ id: "p", date: "2023-12-01", level: "month" })
    expect(chosen.outMessages).toEqual([OutMessage.Changed({ value: ["2023-12-25", "2024-01-02"] })])
    expect(update(up, Message.ChosePreset({ value: [] })).model.calendar).toEqual(up.calendar)
  })

  it("can be given a value", () => {
    expect(setValue(days, ["2024-05-02"]).selection.value).toEqual(["2024-05-02"])
  })
})

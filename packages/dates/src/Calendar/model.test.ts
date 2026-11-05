import { describe, expect, it } from "@effect/vitest"
import { clampLevel, init, Message, OutMessage, setDate, update } from "./model.ts"

const start = init({ id: "calendar", date: "2024-05-17" })

const key = (k: string, ctrlKey = false, shiftKey = false) => Message.PressedPageKey({ key: k, ctrlKey, shiftKey })

describe("calendar state, as Mantine's Calendar", () => {
  it("starts at the month of the date, at the lowest allowed level", () => {
    expect(start).toEqual({ id: "calendar", date: "2024-05-01", level: "month" })
    expect(init({ id: "c", date: "2024-05-17", level: "decade" }, { maxLevel: "year" }).level).toBe("year")
    expect(init({ id: "c", date: "2024-05-17" }, { minLevel: "year" }).level).toBe("year")
    expect(clampLevel("month", { minLevel: "decade" })).toBe("decade")
  })

  it("pages by month, year or decade, by the columns to scroll", () => {
    expect(update(start, Message.Next())).toEqual({
      model: { ...start, date: "2024-06-01" },
      outMessages: [OutMessage.DateChanged({ date: "2024-06-01" })]
    })
    expect(update(start, Message.Previous(), { numberOfColumns: 3 }).model.date).toBe("2024-02-01")
    expect(update(start, Message.Previous(), { numberOfColumns: 3, columnsToScroll: 1 }).model.date).toBe("2024-04-01")
    expect(update({ ...start, level: "year" }, Message.Next()).model.date).toBe("2025-05-01")
    expect(update({ ...start, level: "decade" }, Message.Previous(), { numberOfColumns: 2 }).model.date).toBe(
      "2004-05-01"
    )
  })

  it("goes up a level unless it is the highest allowed", () => {
    expect(update(start, Message.LevelUp())).toEqual({
      model: { ...start, level: "year" },
      outMessages: [OutMessage.LevelChanged({ level: "year" })]
    })
    expect(update({ ...start, level: "year" }, Message.LevelUp()).model.level).toBe("decade")
    expect(update({ ...start, level: "year" }, Message.LevelUp(), { maxLevel: "year" })).toEqual({
      model: { ...start, level: "year" },
      outMessages: []
    })
  })

  it("goes down into a chosen year or month, and reports the choice", () => {
    expect(update({ ...start, level: "decade" }, Message.ChoseYear({ year: "2027-01-01" }))).toEqual({
      model: { ...start, level: "year", date: "2027-01-01" },
      outMessages: [OutMessage.YearSelected({ year: "2027-01-01" }), OutMessage.LevelChanged({ level: "year" })]
    })
    expect(update({ ...start, level: "year" }, Message.ChoseMonth({ month: "2024-09-01" }))).toEqual({
      model: { ...start, level: "month", date: "2024-09-01" },
      outMessages: [OutMessage.MonthSelected({ month: "2024-09-01" }), OutMessage.LevelChanged({ level: "month" })]
    })
    expect(
      update({ ...start, level: "year" }, Message.ChoseMonth({ month: "2024-09-01" }), { minLevel: "year" })
    ).toEqual({
      model: { ...start, level: "year" },
      outMessages: [OutMessage.MonthSelected({ month: "2024-09-01" })]
    })
    expect(
      update({ ...start, level: "decade" }, Message.ChoseYear({ year: "2027-01-01" }), { minLevel: "decade" }).model
        .level
    ).toBe("decade")
  })

  it("follows Mantine's page keys", () => {
    expect(update(start, key("ArrowUp", true)).model.date).toBe("2023-05-01")
    expect(update(start, key("ArrowDown", true)).model.date).toBe("2025-05-01")
    expect(update(start, key("ArrowDown", true, true)).model.date).toBe("2034-05-01")
    expect(update(start, key("ArrowDown")).outMessages).toEqual([])
    expect(update(start, key("ArrowLeft", true)).outMessages).toEqual([])
    expect(update(start, key("Y")).model.level).toBe("year")
    expect(update({ ...start, level: "decade" }, key("y")).outMessages).toEqual([])
  })

  it("can be moved to another date", () => {
    expect(setDate(start, "2030-12-25")).toEqual({ ...start, date: "2030-12-01" })
  })
})

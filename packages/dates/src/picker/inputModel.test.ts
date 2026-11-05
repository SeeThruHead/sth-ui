import { describe, expect, it } from "@effect/vitest"
import * as Popover from "@foldkit/ui/popover"
import * as Calendar from "../Calendar/model.ts"
import * as Picker from "./model.ts"
import { defaultDateFormatter, hiddenValue } from "./format.ts"
import { gotPopover, init, Message, OutMessage, setValue, update } from "./inputModel.ts"

const today = "2024-05-09"

const opened = (model: ReturnType<typeof init>) => ({ ...model, popover: Popover.open(model.popover).model })

const pick = (date: string) => Message.GotPicker({ message: Picker.Message.Picked({ date }) })

const clicked = Message.GotPopover({ message: Popover.Message.ClickedButton() })

describe("picker inputs, as Mantine's useDatesInput", () => {
  it("opens and closes with the button", () => {
    expect(gotPopover(Popover.Message.ClickedButton())).toEqual(clicked)
    const model = init({ id: "input", today })
    const open = update(model, clicked)
    expect(open.model.popover.isOpen).toBe(true)
    expect(open.outMessages).toEqual([OutMessage.Opened()])
    expect(update(open.model, clicked).outMessages).toEqual([OutMessage.Closed()])
    expect(update(model, Message.GotPopover({ message: Popover.Message.CompletedFocusButton() })).outMessages).toEqual(
      []
    )
  })

  it("closes after one date, unless closeOnChange is off", () => {
    const model = opened(init({ id: "input", today }))
    const picked = update(model, pick("2024-05-12"))
    expect(picked.outMessages).toEqual([OutMessage.Changed({ value: ["2024-05-12"] }), OutMessage.Closed()])
    expect(picked.model.popover.isOpen).toBe(false)
    const kept = update(model, pick("2024-05-12"), { closeOnChange: false })
    expect(kept.model.popover.isOpen).toBe(true)
    expect(kept.outMessages).toEqual([OutMessage.Changed({ value: ["2024-05-12"] })])
  })

  it("keeps a range open until it has both ends", () => {
    const model = opened(init({ id: "input", today, type: "range" }))
    const started = update(model, pick("2024-05-12"))
    expect(started.model.popover.isOpen).toBe(true)
    expect(started.model.picker.selection.value).toEqual(["2024-05-12"])
    expect(
      update(update(model, pick("2024-05-12"), { closeOnChange: false }).model, pick("2024-05-10"), {
        closeOnChange: false
      }).model.popover.isOpen
    ).toBe(true)
    const done = update(started.model, pick("2024-05-10"))
    expect(done.outMessages).toEqual([OutMessage.Changed({ value: ["2024-05-10", "2024-05-12"] }), OutMessage.Closed()])
  })

  it("drops a half-picked range when it closes", () => {
    const started = update(opened(init({ id: "input", today, type: "range" })), pick("2024-05-12")).model
    const closed = update(started, clicked)
    expect(closed.model.picker.selection.value).toEqual([])
    expect(closed.outMessages).toEqual([OutMessage.Changed({ value: [] }), OutMessage.Closed()])
  })

  it("sorts several dates unless sortDates is off, and stays open", () => {
    const model = opened(init({ id: "input", today, type: "multiple", value: ["2024-05-20"] }))
    const picked = update(model, pick("2024-05-02"))
    expect(picked.model.picker.selection.value).toEqual(["2024-05-02", "2024-05-20"])
    expect(picked.model.popover.isOpen).toBe(true)
    expect(update(model, pick("2024-05-02"), { sortDates: false }).model.picker.selection.value).toEqual([
      "2024-05-20",
      "2024-05-02"
    ])
  })

  it("passes calendar paging through and clears", () => {
    const model = init({ id: "input", today, value: ["2024-05-12"] })
    const paged = update(
      model,
      Message.GotPicker({ message: Picker.Message.GotCalendar({ message: Calendar.Message.Next() }) })
    )
    expect(paged.model.picker.calendar.date).toBe("2024-06-01")
    expect(paged.outMessages).toEqual([])
    expect(update(model, Message.Cleared())).toEqual({
      model: setValue(model, []),
      commands: [],
      outMessages: [OutMessage.Changed({ value: [] })]
    })
  })
})

describe("formatted values, as Mantine's defaultDateFormatter", () => {
  const format = { locale: "en", format: "MMMM D, YYYY", labelSeparator: "–" }

  it("writes the hidden form value as Mantine's HiddenDatesInput", () => {
    expect(hiddenValue("default", ["2024-05-09"])).toBe("2024-05-09")
    expect(hiddenValue("multiple", ["2024-05-09", "2024-05-10"])).toBe("2024-05-09, 2024-05-10")
    expect(hiddenValue("range", [])).toBe("")
    expect(hiddenValue("range", ["2024-05-09"])).toBe("2024-05-09 –")
    expect(hiddenValue("range", ["2024-05-09", "2024-05-10"])).toBe("2024-05-09 – 2024-05-10")
  })

  it("formats one date, several or a range", () => {
    expect(defaultDateFormatter({ ...format, type: "default", value: [] })).toBe("")
    expect(defaultDateFormatter({ ...format, type: "default", value: ["2024-05-09"] })).toBe("May 9, 2024")
    expect(defaultDateFormatter({ ...format, type: "multiple", value: ["2024-05-09", "2024-06-01"] })).toBe(
      "May 9, 2024, June 1, 2024"
    )
    expect(defaultDateFormatter({ ...format, type: "range", value: [] })).toBe("")
    expect(defaultDateFormatter({ ...format, type: "range", value: ["2024-05-09"] })).toBe("May 9, 2024 – ")
    expect(defaultDateFormatter({ ...format, type: "range", value: ["2024-05-09", "2024-05-12"] })).toBe(
      "May 9, 2024 – May 12, 2024"
    )
  })
})

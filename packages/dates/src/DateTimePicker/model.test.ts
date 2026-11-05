import * as Popover from "@foldkit/ui/popover"
import { describe, expect, it } from "@effect/vitest"
import * as Picker from "../picker/model.ts"
import * as Inline from "../InlineDateTimePicker/model.ts"
import { gotInline, gotPopover, init, Message, OutMessage, setValue, update } from "./model.ts"

const today = "2024-05-09"

const opened = (model: ReturnType<typeof init>) => ({ ...model, popover: Popover.open(model.popover).model })

const pick = (date: string) => gotInline(Inline.Message.GotPicker({ message: Picker.Message.Picked({ date }) }))

const clicked = gotPopover(Popover.Message.ClickedButton())

describe("date time picker state, as Mantine's DateTimePicker", () => {
  it("opens and closes with the button", () => {
    const model = init({ id: "dtp", today })
    const open = update(model, clicked)
    expect(open.outMessages).toEqual([OutMessage.Opened()])
    expect(update(open.model, clicked).outMessages).toEqual([OutMessage.Closed()])
    expect(update(model, gotPopover(Popover.Message.CompletedFocusButton())).outMessages).toEqual([])
  })

  it("reports picks and closes on submit", () => {
    const model = opened(init({ id: "dtp", today, value: ["2024-05-14 10:30:00"] }))
    const picked = update(model, pick("2024-05-20"))
    expect(picked.outMessages).toEqual([OutMessage.Changed({ value: ["2024-05-20 10:30:00"] })])
    expect(picked.model.popover.isOpen).toBe(true)
    const submitted = update(picked.model, gotInline(Inline.Message.Submitted()))
    expect(submitted.model.popover.isOpen).toBe(false)
    expect(submitted.outMessages).toEqual([OutMessage.Closed()])
    expect(update(picked.model, gotInline(Inline.Message.CompletedFocus())).outMessages).toEqual([])
  })

  it("drops a half range and clamps to the limits on close", () => {
    const range = opened(init({ id: "dtp", today, type: "range" }))
    const started = update(range, pick("2024-05-10")).model
    const closed = update(started, clicked)
    expect(closed.model.inline.value).toEqual([])
    expect(closed.outMessages).toEqual([OutMessage.Changed({ value: [] }), OutMessage.Closed()])
    const late = setValue(opened(init({ id: "dtp", today })), ["2024-05-20 23:00:00"])
    expect(update(late, clicked, { maxDate: "2024-05-20 18:00:00" }).outMessages).toEqual([
      OutMessage.Changed({ value: ["2024-05-20 18:00:00"] }),
      OutMessage.Closed()
    ])
  })

  it("clears", () => {
    const model = init({ id: "dtp", today, value: ["2024-05-14 10:30:00"] })
    expect(update(model, Message.Cleared()).outMessages).toEqual([OutMessage.Changed({ value: [] })])
    expect(update(model, Message.Cleared()).model.inline.value).toEqual([])
  })
})

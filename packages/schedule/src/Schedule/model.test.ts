import { Option } from "effect"
import { describe, expect, it } from "@effect/vitest"
import * as Interaction from "../DayView/interaction.ts"
import { Change, gotView, init, Message, update } from "./model.ts"

const context = {
  events: [{ id: "a", title: "A", start: "2025-01-15 09:00:00", end: "2025-01-15 10:00:00", color: "blue" }],
  startTime: "08:00:00",
  endTime: "18:00:00"
}

describe("schedule state, as Schedule's uncontrolled date and view", () => {
  it("starts on a week and tracks date, view and the selected day", () => {
    const model = init({ id: "s", date: "2025-01-15" })
    expect(model).toMatchObject({ date: "2025-01-15", view: "week", selectedDate: "2025-01-15" })
    expect(init({ id: "s", date: "2025-01-15", view: "day" }).view).toBe("day")
    const moved = update(model, Message.ChangedDate({ date: "2025-01-22" }), context)
    expect(moved.model.date).toBe("2025-01-22")
    expect(moved.outMessages).toEqual([Change.DateChanged({ date: "2025-01-22" })])
    expect(update(model, Message.ChangedView({ view: "month" }), context).outMessages).toEqual([
      Change.ViewChanged({ view: "month" })
    ])
    const month = update(model, Message.OpenedMonth({ date: "2025-03-01" }), context)
    expect(month.model).toMatchObject({ date: "2025-03-01", view: "month" })
    expect(month.outMessages).toHaveLength(2)
    expect(update(model, Message.SelectedDay({ date: "2025-01-20" }), context).model.selectedDate).toBe("2025-01-20")
  })

  it("passes view messages through and reports their outcome", () => {
    const model = init({ id: "s", date: "2025-01-15" })
    const started = update(
      model,
      Message.GotView({
        message: {
          _tag: "GotInteraction",
          message: Interaction.Message.StartedDrag({
            resourceId: Option.none(),
            eventId: "a",
            date: "2025-01-15",
            minutes: 125,
            target: "slot"
          })
        }
      }),
      context
    )
    const dropped = update(
      started.model,
      Message.GotView({ message: { _tag: "GotInteraction", message: Interaction.Message.Released() } }),
      context
    )
    expect(dropped.outMessages).toEqual([
      Interaction.OutMessage.EventDropped({
        resourceId: Option.none(),
        eventId: "a",
        newStart: "2025-01-15 10:00:00",
        newEnd: "2025-01-15 11:00:00"
      })
    ])
    expect(dropped.commands).toEqual([])
    const opened = update(
      model,
      Message.GotView({ message: { _tag: "OpenedMoreEvents", date: "2025-01-15" } }),
      context
    )
    expect(opened.model.views.moreDate).toBe("2025-01-15")
    expect(opened.commands.length).toBeGreaterThan(0)
    expect(gotView({ _tag: "ToggledAgenda" })).toEqual(Message.GotView({ message: { _tag: "ToggledAgenda" } }))
  })
})

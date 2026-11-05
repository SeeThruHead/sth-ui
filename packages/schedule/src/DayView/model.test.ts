import { Option } from "effect"
import { describe, expect, it } from "@effect/vitest"
import * as Popover from "@foldkit/ui/popover"
import * as Interaction from "./interaction.ts"
import { gotInteraction, gotMoreEvents, init, Message, OutMessage, update } from "./model.ts"

const context = {
  date: "2025-01-15",
  events: [{ id: "a", title: "A", start: "2025-01-15 09:00:00", end: "2025-01-15 10:00:00", color: "blue" }],
  startTime: "08:00:00",
  endTime: "18:00:00"
}

describe("day view model", () => {
  it("routes interactions and reports their outcome", () => {
    const started = update(
      init({ id: "day" }),
      gotInteraction(
        Interaction.Message.StartedDrag({
          resourceId: Option.none(),
          date: "2025-01-15",
          target: "slot",
          eventId: "a",
          minutes: 125
        })
      ),
      context
    )
    const done = update(started.model, gotInteraction(Interaction.Message.Released()), context)
    expect(done.outMessages).toEqual([
      OutMessage.EventDropped({
        resourceId: Option.none(),
        eventId: "a",
        newStart: "2025-01-15 10:00:00",
        newEnd: "2025-01-15 11:00:00"
      })
    ])
    expect(done.commands).toEqual([])
  })

  it("opens the more events popover", () => {
    const model = init({ id: "day" })
    expect(model.moreEvents.id).toBe("day-more")
    const opened = update(model, gotMoreEvents(Popover.Message.ClickedButton()), context)
    expect(opened.model.moreEvents.isOpen).toBe(true)
    expect(opened.outMessages).toEqual([])
    expect(opened.commands.length).toBeGreaterThan(0)
    expect(update(opened.model, gotMoreEvents(Popover.Message.CompletedFocusButton()), context).commands).toEqual([])
  })

  it("opens and closes the agenda", () => {
    const opened = update(init({ id: "day" }), Message.ToggledAgenda(), context)
    expect(opened.model.agendaOpen).toBe(true)
    expect(update(opened.model, Message.ToggledAgenda(), context).model.agendaOpen).toBe(false)
  })

  it("opens the more events popover for a day", () => {
    const opened = update(init({ id: "month" }), Message.OpenedMoreEvents({ date: "2025-01-15" }), context)
    expect(opened.model).toMatchObject({ moreDate: "2025-01-15", moreEvents: { isOpen: true } })
  })
})

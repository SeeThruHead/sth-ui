import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import type { ScheduleEvent } from "../events.ts"
import {
  dropRange,
  gridMinutes,
  gridOf,
  init,
  Message,
  OutMessage,
  resizeRange,
  selectedSlots,
  selectionRange,
  slotIndexAt,
  update
} from "./interaction.ts"
import type { Dated, Model } from "./interaction.ts"

const event = (id: string, start: string, end: string): ScheduleEvent => ({
  id,
  title: id,
  start: `2025-01-15 ${start}`,
  end: `2025-01-15 ${end}`,
  color: "blue"
})

const a = event("a", "09:00:00", "10:00:00")
const b = event("b", "11:00:00", "12:00:00")

const context: Dated = {
  date: "2025-01-15",
  events: [a, b],
  startTime: "08:00:00",
  endTime: "18:00:00",
  intervalMinutes: 15
}

const time = (value: string) => `2025-01-15 ${value}`

const run = (messages: ReadonlyArray<Message>, ctx: Dated = context) =>
  messages.reduce<{ readonly model: Model; readonly outMessages: ReadonlyArray<OutMessage> }>(
    (result, message) => update(result.model, message, ctx),
    { model: init(), outMessages: [] }
  )

describe("day view grid math", () => {
  it("measures the grid and finds slots", () => {
    expect(gridMinutes(context)).toBe(600)
    expect(gridMinutes({ date: "2025-01-15", events: [] })).toBe(1440)
    expect(slotIndexAt(gridOf(context), -5)).toBe(0)
    expect(slotIndexAt(gridOf(context), 70)).toBe(4)
    expect(slotIndexAt(gridOf(context), 10_000)).toBe(39)
  })

  it("drops an event on the slot under the pointer, keeping its length", () => {
    expect(dropRange(context, a, 70)).toEqual({ start: time("09:00:00"), end: time("10:00:00") })
    expect(dropRange(context, a, 125)).toEqual({ start: time("10:00:00"), end: time("11:00:00") })
  })

  it("snaps a drop to eventDragInterval inside the day", () => {
    const fine = { ...context, eventDragInterval: 5 }
    expect(dropRange(fine, a, 62).start).toBe(time("09:00:00"))
    expect(dropRange(fine, a, 1000).start).toBe(time("17:55:00"))
    expect(dropRange(fine, a, -100).start).toBe(time("08:00:00"))
    expect(dropRange({ ...fine, startTime: "08:07:00", endTime: "08:09:00" }, a, 1).start).toBe(time("08:07:00"))
  })

  it("resizes either edge, snapped and never shorter than a step", () => {
    expect(resizeRange(context, a, "end", 150)).toEqual({ start: a.start, end: time("10:30:00") })
    expect(resizeRange(context, a, "end", 10)).toEqual({ start: a.start, end: time("09:15:00") })
    expect(resizeRange(context, a, "end", 9999).end).toBe(time("18:00:00"))
    expect(resizeRange(context, a, "start", 30)).toEqual({ start: time("08:30:00"), end: a.end })
    expect(resizeRange(context, a, "start", 200).start).toBe(time("09:45:00"))
    expect(resizeRange({ ...context, eventResizeInterval: 30 }, a, "end", 100).end).toBe(time("09:30:00"))
  })

  it("selects whole slots between two points", () => {
    expect(selectionRange(context, 5, 2)).toEqual({ rangeStart: time("08:30:00"), rangeEnd: time("09:30:00") })
    expect(selectionRange({ ...context, endTime: "17:50:00" }, 39, 39).rangeEnd).toBe(time("17:50:00"))
  })
})

const across = (from: string, to: string) =>
  run([
    Message.StartedDaySelect({ resourceId: Option.none(), date: from }),
    Message.MovedPointer({ resourceId: Option.none(), date: to, minutes: 0 }),
    Message.Released()
  ]).outMessages

describe("day view interactions, as the drag, resize and slot select hooks", () => {
  it("drags an event and drops it", () => {
    const dragging = run([
      Message.StartedDrag({ resourceId: Option.none(), date: "2025-01-15", target: "slot", eventId: "a", minutes: 125 })
    ])
    expect(dragging.model.interaction).toEqual({
      _tag: "Dragging",
      eventId: "a",
      target: "slot",
      resourceId: Option.none(),
      start: time("10:00:00"),
      end: time("11:00:00"),
      valid: true
    })
    const done = run([
      Message.StartedDrag({
        resourceId: Option.none(),
        date: "2025-01-15",
        target: "slot",
        eventId: "a",
        minutes: 125
      }),
      Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 245 }),
      Message.Released()
    ])
    expect(done.model).toEqual(init())
    expect(done.outMessages).toEqual([
      OutMessage.EventDropped({
        resourceId: Option.none(),
        eventId: "a",
        newStart: time("12:00:00"),
        newEnd: time("13:00:00")
      })
    ])
    expect(
      run([
        Message.StartedDrag({
          resourceId: Option.none(),
          date: "2025-01-15",
          target: "slot",
          eventId: "a",
          minutes: 70
        }),
        Message.Released()
      ]).outMessages
    ).toEqual([])
    expect(
      run([
        Message.StartedDrag({
          resourceId: Option.none(),
          date: "2025-01-15",
          target: "slot",
          eventId: "gone",
          minutes: 70
        })
      ]).model
    ).toEqual(init())
  })

  it("rejects drops that overlap or that the caller refuses", () => {
    const strict = { ...context, preventEventOverlap: true }
    const over = run(
      [
        Message.StartedDrag({
          resourceId: Option.none(),
          date: "2025-01-15",
          target: "slot",
          eventId: "a",
          minutes: 185
        })
      ],
      strict
    )
    expect(over.model.interaction).toMatchObject({ valid: false })
    expect(update(over.model, Message.Released(), strict).outMessages).toEqual([
      OutMessage.DropRejected({
        resourceId: Option.none(),
        eventId: "a",
        start: time("11:00:00"),
        end: time("12:00:00"),
        conflicts: ["b"],
        reason: "overlap"
      })
    ])
    expect(
      run(
        [
          Message.StartedDrag({
            resourceId: Option.none(),
            date: "2025-01-15",
            target: "slot",
            eventId: "a",
            minutes: 125
          }),
          Message.Released()
        ],
        {
          ...context,
          canDropEvent: () => false
        }
      ).outMessages
    ).toEqual([
      OutMessage.DropRejected({
        resourceId: Option.none(),
        eventId: "a",
        start: time("10:00:00"),
        end: time("11:00:00"),
        conflicts: [],
        reason: "rejected"
      })
    ])
  })

  it("resizes an event and reports it", () => {
    const started = run([Message.StartedResize({ byDay: false, eventId: "a", edge: "end" })])
    expect(started.model.interaction).toEqual({
      _tag: "Resizing",
      byDay: false,
      eventId: "a",
      edge: "end",
      start: a.start,
      end: a.end,
      valid: true
    })
    expect(
      run([
        Message.StartedResize({ byDay: false, eventId: "a", edge: "end" }),
        Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 150 }),
        Message.Released()
      ]).outMessages
    ).toEqual([OutMessage.EventResized({ eventId: "a", newStart: a.start, newEnd: time("10:30:00") })])
    expect(
      run([Message.StartedResize({ byDay: false, eventId: "a", edge: "start" }), Message.Released()]).outMessages
    ).toEqual([])
    expect(run([Message.StartedResize({ byDay: false, eventId: "gone", edge: "end" })]).model).toEqual(init())
  })

  it("rejects resizes that overlap or that the caller refuses", () => {
    const strict = { ...context, preventEventOverlap: true }
    expect(
      run(
        [
          Message.StartedResize({ byDay: false, eventId: "a", edge: "end" }),
          Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 240 }),
          Message.Released()
        ],
        strict
      ).outMessages
    ).toEqual([
      OutMessage.ResizeRejected({
        eventId: "a",
        start: a.start,
        end: time("12:00:00"),
        edge: "end",
        conflicts: ["b"],
        reason: "overlap"
      })
    ])
    expect(
      run(
        [
          Message.StartedResize({ byDay: false, eventId: "a", edge: "end" }),
          Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 150 }),
          Message.Released()
        ],
        {
          ...context,
          canResizeEventTo: () => false
        }
      ).outMessages
    ).toEqual([
      OutMessage.ResizeRejected({
        eventId: "a",
        start: a.start,
        end: time("10:30:00"),
        edge: "end",
        conflicts: [],
        reason: "rejected"
      })
    ])
  })

  it("keeps an interaction whose event disappeared, then ends it quietly", () => {
    const dragging: Model = {
      interaction: {
        _tag: "Dragging",
        resourceId: Option.none(),
        eventId: "gone",
        target: "slot",
        start: "",
        end: "",
        valid: true
      }
    }
    const resizing: Model = {
      interaction: { _tag: "Resizing", byDay: false, eventId: "gone", edge: "end", start: "", end: "", valid: true }
    }
    expect(
      update(dragging, Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 10 }), context)
        .model
    ).toEqual(dragging)
    expect(
      update(resizing, Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 10 }), context)
        .model
    ).toEqual(resizing)
    expect(update(dragging, Message.Released(), context)).toEqual({ model: init(), outMessages: [] })
    expect(update(resizing, Message.Released(), context)).toEqual({ model: init(), outMessages: [] })
  })

  it("selects slots by dragging across them", () => {
    const selecting = run([
      Message.StartedSelect({ resourceId: Option.none(), date: "2025-01-15", minutes: 35 }),
      Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 80 })
    ])
    expect(selectedSlots(selecting.model)).toEqual(Option.some({ date: "2025-01-15", first: 2, last: 5 }))
    expect(selectedSlots(init())).toEqual(Option.none())
    expect(
      update(
        selecting.model,
        Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-16", minutes: 300 }),
        context
      ).model
    ).toEqual(selecting.model)
    expect(update(selecting.model, Message.Released(), context).outMessages).toEqual([
      OutMessage.SlotsSelected({ resourceId: Option.none(), rangeStart: time("08:30:00"), rangeEnd: time("09:30:00") })
    ])
  })

  it("ignores moves and releases while idle, and cancels anything", () => {
    expect(
      run([Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 10 }), Message.Released()])
    ).toEqual({
      model: init(),
      outMessages: []
    })
    expect(
      run([Message.StartedSelect({ resourceId: Option.none(), date: "2025-01-15", minutes: 35 }), Message.Cancelled()])
    ).toEqual({
      model: init(),
      outMessages: []
    })
    expect(
      run([
        Message.StartedSelect({ resourceId: Option.none(), date: "2025-01-15", minutes: 35 }),
        Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-15", minutes: 40 }),
        Message.Released()
      ])
    ).toEqual({ model: init(), outMessages: [] })
  })

  it("reports items dropped from outside at the slot they land on", () => {
    const data = { "text/plain": "Call Sam" }
    expect(
      run([Message.DroppedExternal({ resourceId: Option.none(), date: "2025-01-15", minutes: 70, data })]).outMessages
    ).toEqual([OutMessage.ExternalEventDropped({ resourceId: Option.none(), data, start: time("09:00:00") })])
    expect(
      run([Message.DroppedExternal({ resourceId: Option.none(), date: "2025-01-15", minutes: 70, data })], {
        ...context,
        canDropExternalEvent: () => false
      }).outMessages
    ).toEqual([])
    expect(
      run([Message.DroppedExternal({ resourceId: Option.none(), date: "2025-01-15", minutes: 70, data })], {
        ...context,
        canDropExternalEvent: () => true
      }).outMessages
    ).toHaveLength(1)
  })

  it("drags all-day events to midnight of another day, keeping their length", () => {
    const trip = { id: "trip", title: "Trip", start: "2025-01-15 00:00:00", end: "2025-01-17 00:00:00", color: "blue" }
    const dragging = run(
      [
        Message.StartedDrag({
          resourceId: Option.none(),
          date: "2025-01-16",
          target: "midnight",
          eventId: "trip",
          minutes: 0
        }),
        Message.MovedPointer({ resourceId: Option.none(), date: "2025-01-18", minutes: 300 })
      ],
      { ...context, events: [trip] }
    )
    expect(dragging.model.interaction).toMatchObject({
      start: "2025-01-18 00:00:00",
      end: "2025-01-20 00:00:00",
      target: "midnight"
    })
  })

  it("drags month events to the same time on another day", () => {
    const moved = run([
      Message.StartedDrag({
        resourceId: Option.none(),
        date: "2025-01-20",
        target: "sameTime",
        eventId: "a",
        minutes: 0
      }),
      Message.Released()
    ])
    expect(moved.outMessages).toEqual([
      OutMessage.EventDropped({
        resourceId: Option.none(),
        eventId: "a",
        newStart: "2025-01-20 09:00:00",
        newEnd: "2025-01-20 10:00:00"
      })
    ])
  })

  it("selects whole days by dragging across them", () => {
    expect(across("2025-01-15", "2025-01-13")).toEqual([
      OutMessage.SlotsSelected({
        resourceId: Option.none(),
        rangeStart: "2025-01-13 00:00:00",
        rangeEnd: "2025-01-15 23:59:59"
      })
    ])
    expect(across("2025-01-13", "2025-01-16")).toEqual([
      OutMessage.SlotsSelected({
        resourceId: Option.none(),
        rangeStart: "2025-01-13 00:00:00",
        rangeEnd: "2025-01-16 23:59:59"
      })
    ])
    expect(across("2025-01-13", "2025-01-13")).toEqual([])
  })

  it("moves events between resources, checking overlaps on the resource they land on", () => {
    const roomA = {
      id: "ra",
      title: "A",
      start: time("09:00:00"),
      end: time("10:00:00"),
      color: "blue",
      resourceId: "room-a"
    }
    const roomB = {
      id: "rb",
      title: "B",
      start: time("09:00:00"),
      end: time("10:00:00"),
      color: "red",
      resourceId: "room-b"
    }
    const rooms: Dated = { ...context, events: [roomA, roomB], preventEventOverlap: true }
    const toB = (minutes: number) =>
      run(
        [
          Message.StartedDrag({
            resourceId: Option.some("room-b"),
            date: "2025-01-15",
            eventId: "ra",
            minutes,
            target: "slot"
          }),
          Message.Released()
        ],
        rooms
      ).outMessages
    expect(toB(185)).toEqual([
      OutMessage.EventDropped({
        eventId: "ra",
        newStart: time("11:00:00"),
        newEnd: time("12:00:00"),
        resourceId: Option.some("room-b")
      })
    ])
    expect(toB(65)).toEqual([
      OutMessage.DropRejected({
        eventId: "ra",
        start: time("09:00:00"),
        end: time("10:00:00"),
        conflicts: ["rb"],
        reason: "overlap",
        resourceId: Option.some("room-b")
      })
    ])
    expect(
      run(
        [
          Message.StartedDrag({
            resourceId: Option.some("room-a"),
            date: "2025-01-15",
            eventId: "ra",
            minutes: 65,
            target: "slot"
          }),
          Message.Released()
        ],
        rooms
      ).outMessages
    ).toEqual([])
    const selecting = run(
      [Message.StartedSelect({ resourceId: Option.some("room-a"), date: "2025-01-15", minutes: 5 })],
      rooms
    )
    expect(
      update(
        selecting.model,
        Message.MovedPointer({ resourceId: Option.some("room-b"), date: "2025-01-15", minutes: 95 }),
        rooms
      ).model
    ).toEqual(selecting.model)
  })

  it("resizes by whole days for the month grid", () => {
    const trip = {
      id: "trip",
      title: "Trip",
      start: time("09:00:00"),
      end: "2025-01-17 00:00:00",
      color: "blue",
      resourceId: "r"
    }
    const meeting = {
      id: "meet",
      title: "Meet",
      start: time("09:00:00"),
      end: time("10:00:00"),
      color: "red",
      resourceId: "r"
    }
    const days: Dated = { ...context, events: [trip, meeting] }
    const resize = (eventId: string, edge: "start" | "end", date: string) =>
      run(
        [
          Message.StartedResize({ byDay: true, eventId, edge }),
          Message.MovedPointer({ resourceId: Option.some("r"), date, minutes: 0 }),
          Message.Released()
        ],
        days
      ).outMessages
    expect(resize("trip", "end", "2025-01-18")).toEqual([
      OutMessage.EventResized({ eventId: "trip", newStart: trip.start, newEnd: "2025-01-19 00:00:00" })
    ])
    expect(resize("trip", "end", "2025-01-10")).toEqual([
      OutMessage.EventResized({ eventId: "trip", newStart: trip.start, newEnd: "2025-01-16 00:00:00" })
    ])
    expect(resize("meet", "end", "2025-01-16")).toEqual([
      OutMessage.EventResized({ eventId: "meet", newStart: meeting.start, newEnd: "2025-01-16 10:00:00" })
    ])
    expect(resize("trip", "start", "2025-01-13")).toEqual([
      OutMessage.EventResized({ eventId: "trip", newStart: "2025-01-13 09:00:00", newEnd: trip.end })
    ])
    expect(resize("trip", "start", "2025-01-20")).toEqual([
      OutMessage.EventResized({ eventId: "trip", newStart: "2025-01-16 09:00:00", newEnd: trip.end })
    ])
  })

  it("selects days on one resource", () => {
    const selecting = run([Message.StartedDaySelect({ resourceId: Option.some("r"), date: "2025-01-13" })])
    expect(
      update(
        selecting.model,
        Message.MovedPointer({ resourceId: Option.some("s"), date: "2025-01-15", minutes: 0 }),
        context
      ).model
    ).toEqual(selecting.model)
    const moved = update(
      selecting.model,
      Message.MovedPointer({ resourceId: Option.some("r"), date: "2025-01-15", minutes: 0 }),
      context
    )
    expect(update(moved.model, Message.Released(), context).outMessages).toEqual([
      OutMessage.SlotsSelected({
        rangeStart: "2025-01-13 00:00:00",
        rangeEnd: "2025-01-15 23:59:59",
        resourceId: Option.some("r")
      })
    ])
  })
})

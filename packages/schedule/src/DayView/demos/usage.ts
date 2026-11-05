import { Schema } from "effect"
import type * as Command from "foldkit/command"
import type { Html, HtmlBuilder } from "foldkit/html"
import { defineMessageUnion } from "foldkit/message"
import type { Ui } from "@sth-ui/core/Ui.ts"
import { schedule } from "../../Schedule.ts"
import * as Interaction from "../interaction.ts"
import { day, dayEvents } from "./events.ts"

export const Model = Schema.Struct({ date: Schema.String, log: Schema.String, interaction: Interaction.Model })
export type Model = typeof Model.Type

export const Message = defineMessageUnion({
  ChangedDate: { date: Schema.String },
  ChangedView: { view: Schema.String },
  ClickedSlot: { start: Schema.String },
  ClickedAllDay: { date: Schema.String },
  ClickedEvent: { title: Schema.String },
  GotInteraction: { message: Interaction.Message }
})
export type Message = typeof Message.Type

export const init = (): Model => ({ date: day, log: "Click a slot or an event", interaction: Interaction.init() })

export const update = (
  model: Model,
  message: Message
): { readonly model: Model; readonly commands: ReadonlyArray<Command.Command<Message>> } => ({
  model: Message.match(message, {
    ChangedDate: ({ date }) => ({ ...model, date, log: `Showing ${date}` }),
    ChangedView: ({ view }) => ({ ...model, log: `Switch to the ${view} view` }),
    ClickedSlot: ({ start }) => ({ ...model, log: `Slot at ${start}` }),
    ClickedAllDay: ({ date }) => ({ ...model, log: `All day on ${date}` }),
    ClickedEvent: ({ title }) => ({ ...model, log: `Opened ${title}` }),
    GotInteraction: ({ message: inner }) => ({
      ...model,
      interaction: Interaction.update(model.interaction, inner, { date: model.date, events: dayEvents }).model
    })
  }),
  commands: []
})

export const view = (model: Model, h: HtmlBuilder<Message>, ui: Ui): Html =>
  ui.Stack(h, {
    children: [
      schedule.DayView(h, {
        date: model.date,
        events: dayEvents,
        now: `${day} 10:30:00`,
        startTime: "08:00:00",
        endTime: "18:00:00",
        highlightBusinessHours: true,
        maxHeight: 420,
        onDateChange: (date) => Message.ChangedDate({ date }),
        onViewChange: (level) => Message.ChangedView({ view: level }),
        onTimeSlotClick: ({ slotStart }) => Message.ClickedSlot({ start: slotStart }),
        onAllDaySlotClick: (date) => Message.ClickedAllDay({ date }),
        onEventClick: (event) => Message.ClickedEvent({ title: event.title }),
        withEventsDragAndDrop: true,
        withEventResize: true,
        interaction: model.interaction,
        onInteraction: (inner) => Message.GotInteraction({ message: inner })
      }),
      ui.Text(h, { size: "sm", children: [model.log] })
    ]
  })

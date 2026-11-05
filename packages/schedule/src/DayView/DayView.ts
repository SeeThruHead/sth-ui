import * as stylex from "@stylexjs/stylex"
import { Effect, Function, Option, Schema, Stream } from "effect"
import type { Attribute, Html, HtmlBuilder } from "foldkit/html"
import * as Mount from "foldkit/mount"
import type { Child } from "@sth-ui/core/content.ts"
import { radiusValue, sizeValue } from "@sth-ui/core/styles/styleProps.ts"
import type { StyleValue } from "@sth-ui/core/styles/styleProps.ts"
import { setDefinedVars, setStyle, setVars, stylesApi, sx, withDefaults } from "@sth-ui/core/styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "@sth-ui/core/styles/StylesApi.ts"
import { palette } from "@sth-ui/core/theme/palette.stylex.ts"
import { accent, colors, fontSize, fontWeight, radius } from "@sth-ui/core/theme/tokens.stylex.ts"
import { addDays } from "@sth-ui/dates/date/date.ts"
import type { DateString } from "@sth-ui/dates/date/date.ts"
import { businessHoursState } from "../businessHours.ts"
import type { BusinessHoursState } from "../businessHours.ts"
import { clampIntervalMinutes, currentTimePosition, dayTimeIntervals, dayViewEvents } from "../dayLayout.ts"
import type { DayPositionedEvent, DayTimeInterval, EventOverlapMode } from "../dayLayout.ts"
import { dateOf, minutesBetween } from "../datetime.ts"
import type { DateTimeString } from "../datetime.ts"
import type { ScheduleEvent as EventData, ScheduleViewLevel } from "../events.ts"
import { formatDateTime } from "../format.ts"
import type { DateLabelFormat } from "../format.ts"
import { scheduleLabels } from "../labels.ts"
import type { ScheduleLabels } from "../labels.ts"
import { expandRecurringEvents } from "../recurrence.ts"
import { ScheduleEvent } from "../ScheduleEvent/ScheduleEvent.ts"
import type { RenderEvent, ScheduleEventPart } from "../ScheduleEvent/ScheduleEvent.ts"
import { ScheduleHeader } from "../ScheduleHeader/ScheduleHeader.ts"
import type { ScheduleHeaderPart } from "../ScheduleHeader/ScheduleHeader.ts"
import { dayViewVars } from "./DayView.stylex.ts"
import { gridOf, selectedSlots } from "./interaction.ts"
import { gotInteraction, gotMoreEvents, Message as DayViewMessages } from "./model.ts"
import type { Message as DayViewMessage, Model as DayViewModel } from "./model.ts"
import { AgendaView } from "../AgendaView/AgendaView.ts"
import type { AgendaViewPart } from "../AgendaView/AgendaView.ts"
import { MoreEvents } from "../MoreEvents/MoreEvents.ts"
import type { MoreEventsPart } from "../MoreEvents/MoreEvents.ts"
import { WatchDayGrid } from "./pointer.ts"

export type DayViewPart =
  | ScheduleHeaderPart
  | ScheduleEventPart
  | MoreEventsPart
  | AgendaViewPart
  | "dayView"
  | "dayViewScrollArea"
  | "dayViewInner"
  | "dayViewSlotLabels"
  | "dayViewSlotLabel"
  | "dayViewSlots"
  | "dayViewAllDay"
  | "dayViewAllDayEvents"
  | "dayViewTimeSlots"
  | "dayViewSlot"
  | "dayViewBackgroundEvent"
  | "dayViewCurrentTime"
  | "dayViewCurrentTimeBubble"

export type DayViewOptions = {
  readonly startTime?: string
  readonly endTime?: string
  readonly intervalMinutes?: number
  readonly withSubHourGridLines?: boolean
  readonly eventOverlapMode?: EventOverlapMode
  readonly withAllDaySlot?: boolean
  readonly locale?: string
  readonly radius?: StyleValue
  readonly slotLabelFormat?: DateLabelFormat
  readonly slotLabelInterval?: number
  readonly headerFormat?: DateLabelFormat
  readonly withCurrentTimeIndicator?: boolean
  readonly withCurrentTimeBubble?: boolean
  readonly withHeader?: boolean
  readonly slotHeight?: StyleValue
  readonly allDaySlotHeight?: StyleValue
  readonly maxHeight?: StyleValue
  readonly highlightBusinessHours?: boolean
  readonly businessHours?: readonly [string, string]
  readonly mode?: "default" | "static"
  readonly recurrenceExpansionLimit?: number
  readonly withEventsDragAndDrop?: boolean
  readonly withEventResize?: boolean
  readonly withDragSlotSelect?: boolean
  readonly eventOverlapRaiseDelay?: number
  readonly startScrollTime?: string
  readonly withInteractiveBackgroundEvents?: boolean
  readonly withExternalEventDrop?: boolean
  readonly withAgenda?: boolean
}

export type DayViewProps<M> = DayViewOptions &
  StylesApiProps<DayViewPart> & {
    readonly date: DateString
    readonly events?: ReadonlyArray<EventData>
    readonly now?: DateTimeString
    readonly labels?: Partial<ScheduleLabels>
    readonly renderEventBody?: (event: EventData) => Child
    readonly renderEvent?: RenderEvent<M>
    readonly previousControlProps?: ReadonlyArray<Attribute<M>>
    readonly nextControlProps?: ReadonlyArray<Attribute<M>>
    readonly todayControlProps?: ReadonlyArray<Attribute<M>>
    readonly viewSelectProps?: ReadonlyArray<Attribute<M>>
    readonly getTimeSlotProps?: (slot: {
      readonly start: DateTimeString
      readonly end: DateTimeString
    }) => ReadonlyArray<Attribute<M>>
    readonly onDateChange?: (date: DateString) => M
    readonly onViewChange?: (view: ScheduleViewLevel) => M
    readonly onTimeSlotClick?: (slot: { readonly slotStart: DateTimeString; readonly slotEnd: DateTimeString }) => M
    readonly onAllDaySlotClick?: (date: DateString) => M
    readonly onEventClick?: (event: EventData) => M
    readonly model?: DayViewModel
    readonly toParentMessage?: (message: DayViewMessage) => M
    readonly canDragEvent?: (event: EventData) => boolean
    readonly canResizeEvent?: (event: EventData) => boolean
  }

export type DayViewConfig = ComponentConfig<DayViewOptions, DayViewPart>

const border = `light-dark(${palette.gray3}, ${palette.dark4})`

const styles = stylex.create({
  root: {
    [dayViewVars.slotHeight]: "64px",
    [dayViewVars.allDaySlotHeight]: "44px",
    [dayViewVars.radius]: radius.default,
    borderRadius: dayViewVars.radius
  },
  scrollArea: {
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: border,
    borderRadius: dayViewVars.radius,
    overflowY: "auto",
    maxHeight: dayViewVars.maxHeight
  },
  inner: { display: "flex" },
  labels: { width: "80px", flexShrink: 0 },
  label: {
    height: `calc(${dayViewVars.slotHeight} * var(--slot-label-size, 1))`,
    borderTopWidth: { default: "1px", ":first-of-type": 0 },
    borderTopStyle: "solid",
    borderTopColor: border,
    fontSize: fontSize.sm,
    textAlign: "right",
    padding: "4px 8px",
    boxSizing: "border-box",
    fontVariantNumeric: "tabular-nums"
  },
  allDayLabel: { height: dayViewVars.allDaySlotHeight, borderTopWidth: 0 },
  subHour: { borderTopStyle: "dotted" },
  hiddenLine: { borderTopColor: "transparent" },
  slots: { flexGrow: 1, minWidth: 0 },
  allDay: { position: "relative", height: dayViewVars.allDaySlotHeight },
  allDayEvents: {
    position: "absolute",
    inset: "2px",
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    zIndex: 3,
    pointerEvents: "none",
    overflowY: "auto"
  },
  timeSlots: { position: "relative" },
  slot: {
    display: "block",
    width: "100%",
    padding: 0,
    borderWidth: 0,
    borderTopWidth: "1px",
    borderTopStyle: "dotted",
    borderTopColor: border,
    height: `calc(${dayViewVars.slotHeight} * var(--slot-size))`,
    position: "relative",
    cursor: "pointer",
    backgroundColor: { default: "transparent", ":hover": `light-dark(${palette.gray1}, ${palette.dark5})` },
    outlineOffset: "-2px"
  },
  firstSlot: { borderTopColor: "transparent" },
  selected: { backgroundColor: { default: accent.light, ":hover": accent.light } },
  interactiveBackground: {
    pointerEvents: "auto",
    cursor: "pointer",
    borderWidth: 0,
    fontFamily: "inherit",
    textAlign: "start"
  },
  preview: { position: "absolute", pointerEvents: "none", zIndex: 5, display: "flex" },
  hourStart: { borderTopStyle: "solid" },
  allDaySlot: { height: dayViewVars.allDaySlotHeight, borderTopWidth: 0 },
  still: { cursor: "default", pointerEvents: "none" },
  business: {
    backgroundColor: {
      default: `light-dark(${palette.white}, ${palette.dark7})`,
      ":hover": `light-dark(${palette.gray1}, ${palette.dark5})`
    }
  },
  nonBusiness: {
    backgroundColor: {
      default: `light-dark(${palette.gray0}, ${palette.dark6})`,
      ":hover": `light-dark(${palette.gray1}, ${palette.dark5})`
    }
  },
  partialBusiness: {
    backgroundImage: `linear-gradient(to bottom, light-dark(${palette.gray0}, ${palette.dark6}) var(--business-hours-from), light-dark(${palette.white}, ${palette.dark7}) var(--business-hours-from), light-dark(${palette.white}, ${palette.dark7}) var(--business-hours-to), light-dark(${palette.gray0}, ${palette.dark6}) var(--business-hours-to))`
  },
  background: {
    position: "absolute",
    pointerEvents: "none",
    zIndex: 2,
    overflow: "hidden",
    fontSize: "12px",
    fontWeight: fontWeight.medium,
    padding: "3px 4px",
    boxSizing: "border-box",
    backgroundColor: accent.light,
    color: accent.lightColor,
    opacity: 0.6
  },
  currentTime: {
    position: "absolute",
    insetInlineStart: "-80px",
    insetInlineEnd: 0,
    height: "1px",
    backgroundColor: palette.red6,
    zIndex: 4,
    pointerEvents: "none"
  },
  bubble: {
    position: "absolute",
    insetInlineStart: "30px",
    top: "-9px",
    fontSize: "11px",
    fontWeight: fontWeight.bold,
    lineHeight: "18px",
    paddingInline: "4px",
    borderRadius: radius.sm,
    backgroundColor: palette.red6,
    color: colors.white
  },
  thumb: {
    position: "absolute",
    insetInlineStart: "76px",
    top: "-4px",
    width: "9px",
    height: "9px",
    borderRadius: "50%",
    backgroundColor: palette.red6
  }
})

const isSlot = (element: Element): element is HTMLButtonElement => element instanceof HTMLButtonElement

const neighbour = (slots: ReadonlyArray<HTMLButtonElement>, index: number, key: string) => {
  if (key === "ArrowDown") return Option.fromNullishOr(slots[index + 1])

  return key === "ArrowUp" ? Option.fromNullishOr(slots[index - 1]) : Option.none()
}

const slotKeys = (container: Element) => (event: KeyboardEvent) => {
  const slots = Array.from(container.querySelectorAll("[data-time-slot]")).filter(isSlot)
  const index = slots.findIndex((slot) => slot === event.target)
  if (index === -1) return
  Option.map(neighbour(slots, index, event.key), (target) => {
    event.preventDefault()
    target.focus()
  })
}

const agenda = AgendaView({})

const maxAllDay = 2

const visibleAllDay = <A>(events: ReadonlyArray<A>): ReadonlyArray<A> =>
  events.length > maxAllDay ? events.slice(0, maxAllDay - 1) : events

const scrollToTime = (element: Element, startScrollTime: string) => {
  const slots = Array.from(element.querySelectorAll("[data-slot-start]"))
  const target = slots.find((slot) => String(slot.getAttribute("data-slot-start")) >= startScrollTime)
  if (target === undefined) return
  element.scrollTo({
    top: target.getBoundingClientRect().top - element.getBoundingClientRect().top + element.scrollTop
  })
}

const ScrollToTime = Mount.defineStream("DayViewScrollToTime", {
  args: { startScrollTime: Schema.String },
  messages: [Schema.Never],
  execute: ({ element, startScrollTime }) =>
    Stream.callback<never>(() =>
      Effect.sync(() => scrollToTime(element, startScrollTime)).pipe(Effect.flatMap(() => Effect.never))
    )
})

const SlotKeyboard = Mount.defineStream("DayViewSlotKeyboard", {
  messages: [Schema.Never],
  execute: ({ element }) =>
    Stream.callback<never>(() =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const listener = slotKeys(element)
          element.ownerDocument.addEventListener("keydown", listener)

          return () => element.ownerDocument.removeEventListener("keydown", listener)
        }),
        (release) => Effect.sync(release)
      ).pipe(Effect.flatMap(() => Effect.never))
    )
})

type LabelGroup = {
  readonly startTime: string
  readonly endTime: string
  readonly isHourStart: boolean
  readonly slotsCount: number
}

export const labelGroups = (slots: ReadonlyArray<DayTimeInterval>): ReadonlyArray<LabelGroup> =>
  slots.reduce<ReadonlyArray<LabelGroup>>((groups, slot) => {
    const last = groups.at(-1)
    if (last === undefined || slot.isLabelStart) {
      return [
        ...groups,
        {
          startTime: slot.startTime,
          endTime: slot.endTime,
          isHourStart: slot.isHourStart,
          slotsCount: 1
        }
      ]
    }

    return [...groups.slice(0, -1), { ...last, endTime: slot.endTime, slotsCount: last.slotsCount + 1 }]
  }, [])

const businessStyle = (state: BusinessHoursState) => {
  if (state._tag === "Business") return [styles.business]
  if (state._tag === "NonBusiness") return [styles.nonBusiness]
  if (state._tag === "Partial")
    return [
      styles.partialBusiness,
      setVars(["--business-hours-from", `${state.from}%`], ["--business-hours-to", `${state.to}%`])
    ]

  return []
}

const businessData = <M>(h: HtmlBuilder<M>, state: BusinessHoursState) => {
  if (state._tag === "Business") return [h.DataAttribute("business-hours", "")]
  if (state._tag === "NonBusiness") return [h.DataAttribute("non-business-hours", "")]

  return state._tag === "Partial" ? [h.DataAttribute("partial-business-hours", "")] : []
}

export const DayView =
  (config: { readonly DayView?: DayViewConfig }) =>
  <M>(h: HtmlBuilder<M>, input: DayViewProps<M>): Html => {
    const props = withDefaults(config.DayView, input)
    const getStyles = stylesApi<M, DayViewPart>(h, props, config.DayView, "dayView")
    const labels = scheduleLabels(props.labels)
    const date = props.date
    const startTime = props.startTime ?? "00:00:00"
    const endTime = props.endTime ?? "23:59:59"
    const intervalMinutes = props.intervalMinutes ?? 15
    const interval = clampIntervalMinutes(intervalMinutes)
    const locale = props.locale ?? "en"
    const isStatic = props.mode === "static"
    const subHourLines = props.withSubHourGridLines ?? true
    const businessHours = props.businessHours ?? ["09:00:00", "17:00:00"]
    const highlight = props.highlightBusinessHours ?? false
    const slotLabelFormat = props.slotLabelFormat ?? "HH:mm"
    const slots = dayTimeIntervals({
      startTime,
      endTime,
      intervalMinutes,
      labelIntervalMinutes: props.slotLabelInterval ?? 60
    })
    const expanded = expandRecurringEvents({
      events: props.events,
      rangeStart: `${date} 00:00:00`,
      rangeEnd: `${date} 23:59:59`,
      ...(props.recurrenceExpansionLimit === undefined ? {} : { expansionLimit: props.recurrenceExpansionLimit })
    })
    const data = dayViewEvents({
      events: expanded,
      date,
      startTime,
      endTime,
      intervalMinutes,
      eventOverlapMode: props.eventOverlapMode ?? "columns"
    })
    const cascade = props.eventOverlapMode === "cascade"
    const forwarded = {
      ...(props.styles === undefined ? {} : { styles: props.styles }),
      ...(props.attributes === undefined ? {} : { attributes: props.attributes })
    }
    const agendaOpen = props.withAgenda === true && props.model?.agendaOpen === true
    const send = props.toParentMessage
    const interactive = send !== undefined && props.model !== undefined && !isStatic
    const grid = gridOf({ date, events: [], startTime, endTime, intervalMinutes })
    const percentOf = (value: DateTimeString) =>
      ((minutesBetween(`${date} 00:00:00`, value) - grid.startMinutes) / grid.span) * 100
    const interaction = props.model?.interaction.interaction ?? { _tag: "Idle" }
    const selection = props.model === undefined ? Option.none() : selectedSlots(props.model.interaction)
    const isSelected = (index: number) =>
      Option.match(selection, { onNone: () => false, onSome: ([first, last]) => index >= first && index <= last })
    const canDrag = (event: EventData) =>
      interactive && props.withEventsDragAndDrop === true && (props.canDragEvent?.(event) ?? true)
    const canResize = (event: EventData) =>
      interactive && props.withEventResize === true && (props.canResizeEvent?.(event) ?? true)
    const resizing = (event: EventData) => interaction._tag === "Resizing" && interaction.eventId === event.id
    const placed = (event: DayPositionedEvent) => {
      if (interaction._tag !== "Resizing") return event.position
      if (interaction.eventId !== event.id) return event.position
      const top = percentOf(interaction.start)

      return { ...event.position, top, height: percentOf(interaction.end) - top }
    }

    const eventNode = (event: DayPositionedEvent) => {
      const position = placed(event)

      return ScheduleEvent(h, {
        ...forwarded,
        event,
        cascade,
        static: isStatic,
        draggable: canDrag(event),
        dragging: interaction._tag === "Dragging" && interaction.eventId === event.id,
        resizable: canResize(event),
        resizing: resizing(event),
        invalid: resizing(event) && interaction._tag === "Resizing" && !interaction.valid,
        renderEventBody: props.renderEventBody,
        renderEvent: props.renderEvent,
        ...(props.onEventClick === undefined || isStatic ? {} : { onClick: props.onEventClick(event) }),
        layout: setStyle(
          ["position", "absolute"],
          ["top", `${position.top}%`],
          ["height", `${position.height}%`],
          ["insetInlineStart", `${position.offset}%`],
          ["width", `${position.width}%`],
          ["--event-z-index", String(position.column + 3)]
        )
      })
    }

    const previewNode = (): ReadonlyArray<Html> => {
      if (interaction._tag !== "Dragging") return []
      const top = percentOf(interaction.start)

      return expanded
        .filter((event) => event.id === interaction.eventId)
        .map((dragged) =>
          h.keyed("div")(
            "drag-preview",
            [
              ...sx(
                h,
                styles.preview,
                setStyle(
                  ["top", `${top}%`],
                  ["height", `${percentOf(interaction.end) - top}%`],
                  ["insetInlineStart", "0"],
                  ["width", "100%"]
                )
              ),
              h.DataAttribute("drag-preview", ""),
              ...(interaction.valid ? [] : [h.DataAttribute("invalid", "")])
            ],
            [
              ScheduleEvent(h, {
                ...forwarded,
                event: dragged,
                static: true,
                invalid: !interaction.valid,
                renderEventBody: props.renderEventBody,
                renderEvent: props.renderEvent,
                layout: setStyle(["flexGrow", "1"])
              })
            ]
          )
        )
    }

    const allDayNode = (event: DayPositionedEvent) =>
      ScheduleEvent(h, {
        ...forwarded,
        event,
        nowrap: true,
        static: isStatic,
        renderEventBody: props.renderEventBody,
        renderEvent: props.renderEvent,
        ...(props.onEventClick === undefined || isStatic ? {} : { onClick: props.onEventClick(event) }),
        layout: setStyle(["pointerEvents", "auto"], ["maxHeight", "50%"], ["flexShrink", "0"])
      })

    const moreNode = (events: ReadonlyArray<DayPositionedEvent>): ReadonlyArray<Html> =>
      events.length > maxAllDay
        ? [
            MoreEvents(h, {
              ...forwarded,
              events,
              moreEventsCount: events.length - (maxAllDay - 1),
              labels,
              static: isStatic,
              renderEventBody: props.renderEventBody,
              renderEvent: props.renderEvent,
              onEventClick: props.onEventClick,
              ...(props.model === undefined || send === undefined
                ? {}
                : {
                    popover: {
                      model: props.model.moreEvents,
                      toParentMessage: (message) => send(gotMoreEvents(message))
                    }
                  })
            })
          ]
        : []

    const backgroundClick = (event: DayPositionedEvent) =>
      props.withInteractiveBackgroundEvents === true && props.onEventClick !== undefined && !isStatic
        ? [h.Type("button"), h.OnClick(props.onEventClick(event))]
        : []

    const backgroundNode = (event: DayPositionedEvent) =>
      h.keyed(backgroundClick(event).length > 0 ? "button" : "div")(
        `background-${event.id}`,
        [
          ...backgroundClick(event),
          ...getStyles(
            "dayViewBackgroundEvent",
            styles.background,
            backgroundClick(event).length > 0 && styles.interactiveBackground,
            setStyle(
              ["top", `${event.position.top}%`],
              ["height", `${event.position.height}%`],
              ["insetInlineStart", "0"],
              ["width", "100%"]
            )
          ),
          h.DataAttribute("event-id", String(event.id))
        ],
        [props.renderEventBody === undefined ? event.title : props.renderEventBody(event)]
      )

    const slotNode = (slot: DayTimeInterval, index: number) => {
      const slotStart = `${date} ${slot.startTime}`
      const slotEnd = `${date} ${slot.endTime}`
      const state = businessHoursState({ start: slot.startTime, end: slot.endTime, businessHours, highlight })

      return h.keyed("button")(
        slot.startTime,
        [
          ...getStyles(
            "dayViewSlot",
            styles.slot,
            index === 0 && styles.firstSlot,
            slot.isHourStart && styles.hourStart,
            !subHourLines && !slot.isHourStart && styles.hiddenLine,
            isStatic && styles.still,
            ...businessStyle(state),
            isSelected(index) && styles.selected,
            setVars(["--slot-size", String(interval / 60)])
          ),
          h.Type("button"),
          h.DataAttribute("time-slot", ""),
          h.DataAttribute("slot-start", slot.startTime),
          ...(index === 0 ? [h.DataAttribute("first", "")] : []),
          ...(slot.isHourStart ? [h.DataAttribute("hour-start", "")] : []),
          ...(isSelected(index) ? [h.DataAttribute("selected", "")] : []),
          ...businessData(h, state),
          h.AriaLabel(`${labels.timeSlot} ${slot.startTime} - ${slot.endTime}`),
          h.Tabindex(isStatic || index > 0 ? -1 : 0),
          ...(props.onTimeSlotClick === undefined || isStatic
            ? []
            : [h.OnClick(props.onTimeSlotClick({ slotStart, slotEnd }))]),
          ...(props.getTimeSlotProps?.({ start: slotStart, end: slotEnd }) ?? [])
        ],
        []
      )
    }

    const labelNode = (group: LabelGroup, index: number) => {
      const state = businessHoursState({ start: group.startTime, end: group.endTime, businessHours, highlight })

      return h.keyed("div")(
        group.startTime,
        [
          ...getStyles(
            "dayViewSlotLabel",
            styles.label,
            !group.isHourStart && styles.subHour,
            !subHourLines && !group.isHourStart && styles.hiddenLine,
            ...businessStyle(state),
            setVars(["--slot-label-size", String((group.slotsCount * interval) / 60)])
          ),
          ...(group.isHourStart ? [] : [h.DataAttribute("sub-hour", "")]),
          ...businessData(h, state),
          ...(index === 0 ? [h.DataAttribute("first", "")] : [])
        ],
        [formatDateTime(`${date} ${group.startTime}`, slotLabelFormat, locale)]
      )
    }

    const now = Option.fromNullishOr(props.now)
    const indicator = Option.filter(
      now,
      (current) => (props.withCurrentTimeIndicator ?? true) && dateOf(current) === date
    ).pipe(
      Option.map((current) => ({
        current,
        top: currentTimePosition({ now: current, startTime, endTime, intervalMinutes })
      })),
      Option.filter(({ top }) => top >= 0 && top <= 100)
    )
    const bubble = props.withCurrentTimeBubble ?? true
    const indicatorNode = Option.match(indicator, {
      onNone: () => [],
      onSome: ({ current, top }) => [
        h.div(
          [
            ...getStyles("dayViewCurrentTime", styles.currentTime, setStyle(["top", `${top}%`])),
            h.DataAttribute("current-time", "")
          ],
          [
            bubble
              ? h.span(getStyles("dayViewCurrentTimeBubble", styles.bubble), [
                  formatDateTime(current, slotLabelFormat, locale)
                ])
              : h.span(getStyles("dayViewCurrentTimeBubble", styles.thumb), [])
          ]
        )
      ]
    })

    const today = Option.getOrElse(Option.map(now, dateOf), () => date)
    const header =
      (props.withHeader ?? true)
        ? [
            ScheduleHeader(h, {
              ...forwarded,
              view: "day",
              labels,
              title: formatDateTime(`${date} 00:00:00`, props.headerFormat ?? "MMMM D, YYYY", locale),
              ...(props.onDateChange === undefined
                ? {}
                : {
                    onPrevious: props.onDateChange(addDays(date, -1)),
                    onNext: props.onDateChange(addDays(date, 1)),
                    onToday: props.onDateChange(today)
                  }),
              ...(props.onViewChange === undefined ? {} : { onViewChange: props.onViewChange }),
              ...(props.withAgenda === true && send !== undefined && props.model !== undefined
                ? { onAgendaClick: send(DayViewMessages.ToggledAgenda()), agendaActive: props.model.agendaOpen }
                : {}),
              ...(props.previousControlProps === undefined ? {} : { previousControlProps: props.previousControlProps }),
              ...(props.nextControlProps === undefined ? {} : { nextControlProps: props.nextControlProps }),
              ...(props.todayControlProps === undefined ? {} : { todayControlProps: props.todayControlProps }),
              ...(props.viewSelectProps === undefined ? {} : { viewSelectProps: props.viewSelectProps })
            })
          ]
        : []

    return h.div(
      [
        ...getStyles(
          "dayView",
          styles.root,
          setDefinedVars(
            [dayViewVars.radius, props.radius === undefined ? undefined : radiusValue(props.radius)],
            [dayViewVars.slotHeight, props.slotHeight === undefined ? undefined : sizeValue(props.slotHeight)],
            [
              dayViewVars.allDaySlotHeight,
              props.allDaySlotHeight === undefined ? undefined : sizeValue(props.allDaySlotHeight)
            ],
            [dayViewVars.maxHeight, props.maxHeight === undefined ? undefined : sizeValue(props.maxHeight)],
            [
              "--event-raise-delay",
              props.eventOverlapRaiseDelay === undefined ? undefined : `${props.eventOverlapRaiseDelay}ms`
            ]
          )
        ),
        ...(isStatic ? [h.DataAttribute("static", "")] : []),
        ...(subHourLines ? [] : [h.DataAttribute("hide-sub-hour-grid-lines", "")])
      ],
      [
        ...header,
        ...(agendaOpen
          ? [
              agenda(h, {
                ...forwarded,
                rangeStart: date,
                rangeEnd: date,
                events: props.events,
                locale,
                labels: props.labels,
                mode: props.mode,
                onEventClick: props.onEventClick,
                recurrenceExpansionLimit: props.recurrenceExpansionLimit
              })
            ]
          : [
              h.div(
                [
                  ...getStyles("dayViewScrollArea", styles.scrollArea),
                  ...(props.startScrollTime === undefined
                    ? []
                    : [
                        h.OnMount(
                          Mount.mapMessage(ScrollToTime({ startScrollTime: props.startScrollTime }), Function.absurd<M>)
                        )
                      ])
                ],
                [
                  h.div(getStyles("dayViewInner", styles.inner), [
                    h.div(getStyles("dayViewSlotLabels", styles.labels), [
                      ...((props.withAllDaySlot ?? true)
                        ? [
                            h.div(
                              [
                                ...getStyles("dayViewSlotLabel", styles.label, styles.allDayLabel),
                                h.DataAttribute("all-day", "")
                              ],
                              [labels.allDay]
                            )
                          ]
                        : []),
                      ...labelGroups(slots).map(labelNode)
                    ]),
                    h.div(
                      [
                        ...getStyles("dayViewSlots", styles.slots),
                        ...(send === undefined
                          ? []
                          : [h.OnMount(Mount.mapMessage(WatchDayGrid(), (message) => send(gotInteraction(message))))])
                      ],
                      [
                        ...((props.withAllDaySlot ?? true)
                          ? [
                              h.div(getStyles("dayViewAllDay", styles.allDay), [
                                ...data.backgroundAllDayEvents.map(backgroundNode),
                                h.div(getStyles("dayViewAllDayEvents", styles.allDayEvents), [
                                  ...visibleAllDay(data.allDayEvents).map(allDayNode),
                                  ...moreNode(data.allDayEvents)
                                ]),
                                h.button(
                                  [
                                    ...getStyles(
                                      "dayViewSlot",
                                      styles.slot,
                                      styles.allDaySlot,
                                      isStatic && styles.still
                                    ),
                                    h.Type("button"),
                                    h.DataAttribute("all-day", ""),
                                    h.AriaLabel(`${labels.timeSlot} ${labels.allDay}`),
                                    ...(props.onAllDaySlotClick === undefined || isStatic
                                      ? []
                                      : [h.OnClick(props.onAllDaySlotClick(date))])
                                  ],
                                  []
                                )
                              ])
                            ]
                          : []),
                        h.div(
                          [
                            ...getStyles("dayViewTimeSlots", styles.timeSlots),
                            h.DataAttribute("time-grid", ""),
                            h.DataAttribute("grid-minutes", String(grid.span)),
                            ...(interactive && props.withEventsDragAndDrop === true
                              ? [h.DataAttribute("drag", "")]
                              : []),
                            ...(interactive && props.withEventResize === true ? [h.DataAttribute("resize", "")] : []),
                            ...(interactive && props.withDragSlotSelect === true
                              ? [h.DataAttribute("select", "")]
                              : []),
                            ...(interactive && props.withExternalEventDrop === true
                              ? [h.DataAttribute("external", "")]
                              : []),
                            h.OnMount(Mount.mapMessage(SlotKeyboard(), Function.absurd<M>))
                          ],
                          [
                            ...data.backgroundTimedEvents.map(backgroundNode),
                            ...data.regularEvents.map(eventNode),
                            ...previewNode(),
                            ...indicatorNode,
                            ...slots.map(slotNode)
                          ]
                        )
                      ]
                    )
                  ])
                ]
              )
            ])
      ]
    )
  }

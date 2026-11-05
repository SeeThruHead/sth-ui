import * as stylex from "@stylexjs/stylex"
import { Function, Option } from "effect"
import type { Attribute, Html, HtmlBuilder } from "foldkit/html"
import * as Mount from "foldkit/mount"
import type { Child } from "@sth-ui/core/content.ts"
import { radiusValue, sizeValue } from "@sth-ui/core/styles/styleProps.ts"
import type { StyleValue } from "@sth-ui/core/styles/styleProps.ts"
import { setDefinedVars, setStyle, setVars, stylesApi, withDefaults } from "@sth-ui/core/styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "@sth-ui/core/styles/StylesApi.ts"
import { palette } from "@sth-ui/core/theme/palette.stylex.ts"
import { accent, colors, fontSize, fontWeight, radius } from "@sth-ui/core/theme/tokens.stylex.ts"
import { addDays } from "@sth-ui/dates/date/date.ts"
import type { DateString } from "@sth-ui/dates/date/date.ts"
import { businessHoursState } from "../businessHours.ts"
import { clampIntervalMinutes, currentTimePosition, dayTimeIntervals } from "../dayLayout.ts"
import type { DayPositionedEvent, DayTimeInterval } from "../dayLayout.ts"
import { dateOf, minutesBetween } from "../datetime.ts"
import type { DateTimeString } from "../datetime.ts"
import { gridOf, selectedSlots } from "../DayView/interaction.ts"
import type { Interaction } from "../DayView/interaction.ts"
import { gotInteraction, gotMoreEvents, Message as ViewMessages } from "../DayView/model.ts"
import type { Message as PopoverMessage } from "@foldkit/ui/popover"
import type { Message as ViewMessage, Model as ViewModel } from "../DayView/model.ts"
import { gestureFlags, WatchTimeGrid } from "../DayView/pointer.ts"
import type {
  EventId,
  ScheduleEvent as EventData,
  ScheduleResource,
  ScheduleResourceGroup,
  ScheduleViewLevel
} from "../events.ts"
import { formatDateTime } from "../format.ts"
import type { DateLabelFormat } from "../format.ts"
import { scheduleLabels } from "../labels.ts"
import type { ScheduleLabels } from "../labels.ts"
import { MoreEvents } from "../MoreEvents/MoreEvents.ts"
import type { MoreEventsPart } from "../MoreEvents/MoreEvents.ts"
import { expandRecurringEvents } from "../recurrence.ts"
import { overflows, resourceRows, resourcesDayEvents } from "../resourcesLayout.ts"
import type { ResourceDay } from "../resourcesLayout.ts"
import { ScheduleEvent } from "../ScheduleEvent/ScheduleEvent.ts"
import type { RenderEvent, ScheduleEventPart } from "../ScheduleEvent/ScheduleEvent.ts"
import { ScheduleHeader } from "../ScheduleHeader/ScheduleHeader.ts"
import type { ScheduleHeaderPart } from "../ScheduleHeader/ScheduleHeader.ts"
import { GridBehaviour } from "../TimeGrid/TimeGrid.ts"
import { resourcesDayViewVars } from "./ResourcesDayView.stylex.ts"

export type ResourcesDayViewPart =
  | ScheduleHeaderPart
  | ScheduleEventPart
  | MoreEventsPart
  | "resourcesDayView"
  | "resourcesDayViewRoot"
  | "resourcesDayViewScrollArea"
  | "resourcesDayViewTimeLabelsRow"
  | "resourcesDayViewCorner"
  | "resourcesDayViewTimeLabel"
  | "resourcesDayViewRow"
  | "resourcesDayViewGroupColumn"
  | "resourcesDayViewResourceLabel"
  | "resourcesDayViewRowSlots"
  | "resourcesDayViewRowSlot"
  | "resourcesDayViewEventWrapper"
  | "resourcesDayViewAllDayEvents"
  | "resourcesDayViewBackgroundEvent"
  | "resourcesDayViewCurrentTime"

export type ResourcesDayViewOptions = {
  readonly startTime?: string
  readonly endTime?: string
  readonly intervalMinutes?: number
  readonly minEventSize?: number
  readonly slotLabelFormat?: DateLabelFormat
  readonly radius?: StyleValue
  readonly startScrollTime?: string
  readonly locale?: string
  readonly withCurrentTimeIndicator?: boolean
  readonly withHeader?: boolean
  readonly headerFormat?: DateLabelFormat
  readonly slotWidth?: StyleValue
  readonly rowHeight?: StyleValue
  readonly groupLabelWidth?: StyleValue
  readonly maxHeight?: StyleValue
  readonly highlightBusinessHours?: boolean
  readonly businessHours?: readonly [string, string]
  readonly mode?: "default" | "static"
  readonly withEventsDragAndDrop?: boolean
  readonly withEventResize?: boolean
  readonly withDragSlotSelect?: boolean
  readonly withExternalEventDrop?: boolean
  readonly withInteractiveBackgroundEvents?: boolean
  readonly maxEventsPerTimeSlot?: number
  readonly recurrenceExpansionLimit?: number
}

export type ResourceSlot = {
  readonly resourceId: EventId
  readonly slotStart: DateTimeString
  readonly slotEnd: DateTimeString
}

export type ResourcesDayViewProps<M> = ResourcesDayViewOptions &
  StylesApiProps<ResourcesDayViewPart> & {
    readonly date: DateString
    readonly resources: ReadonlyArray<ScheduleResource>
    readonly groups?: ReadonlyArray<ScheduleResourceGroup>
    readonly events?: ReadonlyArray<EventData>
    readonly now?: DateTimeString
    readonly labels?: Partial<ScheduleLabels>
    readonly renderEventBody?: (event: EventData) => Child
    readonly renderEvent?: RenderEvent<M>
    readonly renderResourceLabel?: (resource: ScheduleResource) => Child
    readonly renderGroupLabel?: (group: ScheduleResourceGroup) => Child
    readonly previousControlProps?: ReadonlyArray<Attribute<M>>
    readonly nextControlProps?: ReadonlyArray<Attribute<M>>
    readonly todayControlProps?: ReadonlyArray<Attribute<M>>
    readonly viewSelectProps?: ReadonlyArray<Attribute<M>>
    readonly onDateChange?: (date: DateString) => M
    readonly onViewChange?: (view: ScheduleViewLevel) => M
    readonly onTimeSlotClick?: (slot: ResourceSlot) => M
    readonly onEventClick?: (event: EventData) => M
    readonly model?: ViewModel
    readonly toParentMessage?: (message: ViewMessage) => M
    readonly canDragEvent?: (event: EventData) => boolean
    readonly canResizeEvent?: (event: EventData) => boolean
  }

export type ResourcesDayViewConfig = ComponentConfig<ResourcesDayViewOptions, ResourcesDayViewPart>

const borderColor = `light-dark(${palette.gray3}, ${palette.dark4})`
const border = `1px solid ${borderColor}`
const hover = `light-dark(${palette.gray1}, ${palette.dark5})`
const businessBg = `light-dark(${palette.white}, ${palette.dark7})`
const offBg = `light-dark(${palette.gray0}, ${palette.dark6})`

const styles = stylex.create({
  root: {
    [resourcesDayViewVars.radius]: radius.default,
    [resourcesDayViewVars.slotWidth]: "80px",
    [resourcesDayViewVars.rowHeight]: "64px",
    [resourcesDayViewVars.groupLabelWidth]: "80px"
  },
  frame: { border, borderRadius: resourcesDayViewVars.radius, overflow: "hidden" },
  scroll: { overflow: "auto", maxHeight: resourcesDayViewVars.maxHeight },
  inner: { display: "inline-flex", flexDirection: "column", minWidth: "100%" },
  labelsRow: {
    display: "flex",
    borderBottom: border,
    position: "sticky",
    top: 0,
    zIndex: 6,
    backgroundColor: colors.body
  },
  corner: {
    flex: "0 0 auto",
    display: "flex",
    position: "sticky",
    insetInlineStart: 0,
    zIndex: 7,
    backgroundColor: colors.body
  },
  cornerCell: { flex: "0 0 120px", borderInlineEnd: border },
  groupCorner: { flex: `0 0 ${resourcesDayViewVars.groupLabelWidth}`, borderInlineEnd: border },
  timeLabel: {
    flex: `0 0 calc(${resourcesDayViewVars.slotWidth} * var(--slot-label-size, 1))`,
    boxSizing: "border-box",
    padding: "4px 6px",
    fontSize: fontSize.xs,
    borderInlineEnd: border,
    whiteSpace: "nowrap",
    fontVariantNumeric: "tabular-nums"
  },
  row: { display: "flex", borderTop: { default: border, ":first-of-type": "none" } },
  sticky: { position: "sticky", insetInlineStart: 0, zIndex: 5, display: "flex", backgroundColor: colors.body },
  group: {
    flex: `0 0 ${resourcesDayViewVars.groupLabelWidth}`,
    boxSizing: "border-box",
    borderInlineEnd: border,
    padding: "6px",
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium
  },
  groupHidden: { color: "transparent" },
  label: {
    flex: "0 0 120px",
    boxSizing: "border-box",
    minHeight: resourcesDayViewVars.rowHeight,
    padding: "6px 8px",
    borderInlineEnd: border,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    display: "flex",
    alignItems: "center"
  },
  slots: { position: "relative", display: "flex", minHeight: resourcesDayViewVars.rowHeight },
  slot: {
    flex: `0 0 calc(${resourcesDayViewVars.slotWidth} * var(--slot-size))`,
    boxSizing: "border-box",
    padding: 0,
    borderWidth: 0,
    borderInlineEnd: `1px dotted ${borderColor}`,
    backgroundColor: { default: "transparent", ":hover": hover },
    cursor: "pointer",
    outlineOffset: "-2px"
  },
  hourEnd: { borderInlineEnd: border },
  still: { cursor: "default", pointerEvents: "none" },
  business: { backgroundColor: { default: businessBg, ":hover": hover } },
  nonBusiness: { backgroundColor: { default: offBg, ":hover": hover } },
  partial: {
    backgroundImage: `linear-gradient(to right, ${offBg} var(--business-hours-from), ${businessBg} var(--business-hours-from), ${businessBg} var(--business-hours-to), ${offBg} var(--business-hours-to))`
  },
  selected: { backgroundColor: { default: accent.light, ":hover": accent.light } },
  wrapper: {
    position: "absolute",
    display: "flex",
    zIndex: 3,
    boxSizing: "border-box",
    padding: "1px",
    pointerEvents: "none"
  },
  allDay: {
    position: "absolute",
    top: 0,
    insetInline: 0,
    height: "20px",
    display: "flex",
    gap: "2px",
    zIndex: 3,
    pointerEvents: "none"
  },
  background: {
    position: "absolute",
    top: 0,
    bottom: 0,
    zIndex: 2,
    pointerEvents: "none",
    overflow: "hidden",
    fontSize: "12px",
    fontWeight: fontWeight.medium,
    padding: "3px 4px",
    boxSizing: "border-box",
    backgroundColor: accent.light,
    color: accent.lightColor,
    opacity: 0.6,
    borderWidth: 0,
    fontFamily: "inherit",
    textAlign: "start"
  },
  interactiveBackground: { pointerEvents: "auto", cursor: "pointer" },
  more: {
    position: "absolute",
    bottom: 0,
    height: "22px",
    paddingInline: "4px",
    display: "flex",
    zIndex: 4,
    pointerEvents: "auto"
  },
  preview: { position: "absolute", top: "2px", bottom: "2px", display: "flex", zIndex: 5, pointerEvents: "none" },
  now: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: "1px",
    backgroundColor: palette.red6,
    zIndex: 4,
    pointerEvents: "none"
  }
})

const businessStyle = (state: ReturnType<typeof businessHoursState>) => {
  if (state._tag === "Business") return [styles.business]
  if (state._tag === "NonBusiness") return [styles.nonBusiness]
  if (state._tag === "Partial") {
    return [
      styles.partial,
      setVars(["--business-hours-from", `${state.from}%`], ["--business-hours-to", `${state.to}%`])
    ]
  }

  return []
}

const sameResource = (interaction: Extract<Interaction, { _tag: "Dragging" }>, resource: ScheduleResource) =>
  Option.contains(interaction.resourceId, resource.id)

const continuesGroup = (day: ResourceDay) =>
  Option.exists(day.group, (group) => group.position === "middle" || group.position === "last")

export const ResourcesDayView =
  (config: { readonly ResourcesDayView?: ResourcesDayViewConfig }) =>
  <M>(h: HtmlBuilder<M>, input: ResourcesDayViewProps<M>): Html => {
    const props = withDefaults(config.ResourcesDayView, input)
    const getStyles = stylesApi<M, ResourcesDayViewPart>(h, props, config.ResourcesDayView, "resourcesDayView")
    const labels = scheduleLabels(props.labels)
    const date = props.date
    const startTime = props.startTime ?? "00:00:00"
    const endTime = props.endTime ?? "23:59:59"
    const intervalMinutes = props.intervalMinutes ?? 60
    const interval = clampIntervalMinutes(intervalMinutes)
    const locale = props.locale ?? "en"
    const isStatic = props.mode === "static"
    const max = Math.max(1, props.maxEventsPerTimeSlot ?? 2)
    const minSize = props.minEventSize ?? 1
    const businessHours = props.businessHours ?? ["09:00:00", "17:00:00"]
    const highlight = props.highlightBusinessHours ?? false
    const slots = dayTimeIntervals({ startTime, endTime, intervalMinutes, labelIntervalMinutes: interval })
    const grid = gridOf({ date, events: [], startTime, endTime, intervalMinutes })
    const percentOf = (value: DateTimeString) =>
      ((minutesBetween(`${date} 00:00:00`, value) - grid.startMinutes) / grid.span) * 100
    const expanded = expandRecurringEvents({
      events: props.events,
      rangeStart: `${date} 00:00:00`,
      rangeEnd: `${date} 23:59:59`,
      ...(props.recurrenceExpansionLimit === undefined ? {} : { expansionLimit: props.recurrenceExpansionLimit })
    })
    const rows = resourcesDayEvents({
      rows: resourceRows(props.resources, props.groups),
      events: expanded,
      date,
      startTime,
      endTime,
      intervalMinutes
    })
    const hasGroups = rows.some((row) => Option.isSome(row.group))
    const forwarded = {
      ...(props.styles === undefined ? {} : { styles: props.styles }),
      ...(props.attributes === undefined ? {} : { attributes: props.attributes })
    }
    const send = props.toParentMessage
    const interactive = send !== undefined && props.model !== undefined && !isStatic
    const interaction: Interaction = props.model?.interaction.interaction ?? { _tag: "Idle" }
    const selection = props.model === undefined ? Option.none() : selectedSlots(props.model.interaction)
    const selectedResource = interaction._tag === "Selecting" ? interaction.resourceId : Option.none()
    const isSelected = (resource: ScheduleResource, index: number) =>
      Option.match(selection, {
        onNone: () => false,
        onSome: (selected) =>
          Option.contains(selectedResource, resource.id) && index >= selected.first && index <= selected.last
      })
    const canDrag = (event: EventData) =>
      interactive && props.withEventsDragAndDrop === true && (props.canDragEvent?.(event) ?? true)
    const canResize = (event: EventData) =>
      interactive && props.withEventResize === true && (props.canResizeEvent?.(event) ?? true)
    const today = Option.getOrElse(Option.map(Option.fromNullishOr(props.now), dateOf), () => date)

    const slotNode = (resource: ScheduleResource) => (slot: DayTimeInterval, index: number) => {
      const slotStart = `${date} ${slot.startTime}`
      const slotEnd = `${date} ${slot.endTime}`
      const state = businessHoursState({ start: slot.startTime, end: slot.endTime, businessHours, highlight })
      const selected = isSelected(resource, index)

      return h.keyed("button")(
        slot.startTime,
        [
          ...getStyles(
            "resourcesDayViewRowSlot",
            styles.slot,
            slot.isHourStart && styles.hourEnd,
            isStatic && styles.still,
            ...businessStyle(state),
            selected && styles.selected,
            setVars(["--slot-size", String(interval / 60)])
          ),
          h.Type("button"),
          h.DataAttribute("time-slot", ""),
          h.DataAttribute("slot-start", slot.startTime),
          ...(selected ? [h.DataAttribute("selected", "")] : []),
          h.AriaLabel(`${labels.resourceSlot} ${resource.label} ${date} ${slot.startTime} - ${slot.endTime}`),
          h.Tabindex(!isStatic && index === 0 && resource.id === rows[0]?.resource.id ? 0 : -1),
          ...(props.onTimeSlotClick === undefined || isStatic
            ? []
            : [h.OnClick(props.onTimeSlotClick({ resourceId: resource.id, slotStart, slotEnd }))])
        ],
        []
      )
    }

    const eventNode = (event: DayPositionedEvent) => {
      const resizing = interaction._tag === "Resizing" && interaction.eventId === event.id
      const left = resizing ? percentOf(interaction.start) : event.position.top
      const width = resizing ? percentOf(interaction.end) - left : event.position.height
      const lanes = event.position.overlaps > max

      return h.keyed("div")(
        `wrapper-${event.id}`,
        getStyles(
          "resourcesDayViewEventWrapper",
          styles.wrapper,
          setStyle(
            ["left", `${left}%`],
            ["width", `max(${width}%, ${minSize}px)`],
            ["top", lanes ? `calc((100% - 22px) * ${event.position.column} / ${max})` : `${event.position.offset}%`],
            ["height", lanes ? `calc((100% - 22px) / ${max})` : `${event.position.width}%`]
          )
        ),
        [
          ScheduleEvent(h, {
            ...forwarded,
            event,
            nowrap: true,
            static: isStatic,
            draggable: canDrag(event),
            dragging: interaction._tag === "Dragging" && interaction.eventId === event.id,
            resizable: canResize(event),
            resizeAxis: "horizontal",
            resizing,
            invalid: resizing && !interaction.valid,
            renderEventBody: props.renderEventBody,
            renderEvent: props.renderEvent,
            ...(props.onEventClick === undefined || isStatic ? {} : { onClick: props.onEventClick(event) }),
            layout: setStyle(["flexGrow", "1"], ["pointerEvents", "auto"])
          })
        ]
      )
    }

    const backgroundNode = (event: DayPositionedEvent) => {
      const click =
        props.withInteractiveBackgroundEvents === true && props.onEventClick !== undefined && !isStatic
          ? [h.Type("button"), h.OnClick(props.onEventClick(event))]
          : []

      return h.keyed(click.length > 0 ? "button" : "div")(
        `background-${event.id}`,
        [
          ...click,
          ...getStyles(
            "resourcesDayViewBackgroundEvent",
            styles.background,
            click.length > 0 && styles.interactiveBackground,
            setStyle(
              ["left", `${event.position.allDay ? 0 : event.position.top}%`],
              ["width", `${event.position.allDay ? 100 : event.position.height}%`]
            )
          ),
          h.DataAttribute("event-id", String(event.id))
        ],
        [props.renderEventBody === undefined ? event.title : props.renderEventBody(event)]
      )
    }

    const previewNode = (resource: ScheduleResource) => {
      if (interaction._tag !== "Dragging") return []
      const dragged = expanded.filter(
        (event) => event.id === interaction.eventId && sameResource(interaction, resource)
      )
      const left = percentOf(interaction.start)

      return dragged.map((event) =>
        h.keyed("div")(
          "drag-preview",
          [
            ...getStyles(
              "resourcesDayViewEventWrapper",
              styles.preview,
              setStyle(["left", `${left}%`], ["width", `${percentOf(interaction.end) - left}%`])
            ),
            h.DataAttribute("drag-preview", ""),
            ...(interaction.valid ? [] : [h.DataAttribute("invalid", "")])
          ],
          [
            ScheduleEvent(h, {
              ...forwarded,
              event,
              static: true,
              invalid: !interaction.valid,
              nowrap: true,
              layout: setStyle(["flexGrow", "1"])
            })
          ]
        )
      )
    }

    const moreProps = (key: string) => {
      if (props.model === undefined || send === undefined) return {}
      if (props.model.moreDate !== key) return { onOpen: send(ViewMessages.OpenedMoreEvents({ date: key })) }

      return {
        popover: {
          model: props.model.moreEvents,
          toParentMessage: (message: PopoverMessage) => send(gotMoreEvents(message))
        }
      }
    }

    const moreNodes = (day: ResourceDay) =>
      overflows(day.events.regularEvents, max).map((overflow) =>
        h.keyed("div")(
          `more-${String(overflow.events[0]?.id)}`,
          getStyles(
            "resourcesDayViewEventWrapper",
            styles.more,
            setStyle(["left", `${overflow.start}%`], ["width", `${overflow.end - overflow.start}%`])
          ),
          [
            MoreEvents(h, {
              ...forwarded,
              events: overflow.events,
              moreEventsCount: overflow.hidden,
              labels,
              static: isStatic,
              renderEventBody: props.renderEventBody,
              renderEvent: props.renderEvent,
              onEventClick: props.onEventClick,
              ...moreProps(`${String(day.resource.id)}@${overflow.start}`)
            })
          ]
        )
      )

    const nowNode = Option.fromNullishOr(props.now).pipe(
      Option.filter((now) => (props.withCurrentTimeIndicator ?? true) && dateOf(now) === date),
      Option.map((now) => currentTimePosition({ now, startTime, endTime, intervalMinutes })),
      Option.filter((left) => left >= 0 && left <= 100),
      Option.toArray
    )

    const rowNode = (day: ResourceDay) => {
      const resource = day.resource
      const resourceNumeric = typeof resource.id === "number"

      return h.keyed("div")(
        String(resource.id),
        [...getStyles("resourcesDayViewRow", styles.row), h.DataAttribute("resource-id", String(resource.id))],
        [
          h.div(getStyles("resourcesDayViewRow", styles.sticky), [
            ...(hasGroups
              ? [
                  h.div(
                    getStyles("resourcesDayViewGroupColumn", styles.group, continuesGroup(day) && styles.groupHidden),
                    [
                      Option.match(day.group, {
                        onNone: () => "",
                        onSome: ({ group }) =>
                          props.renderGroupLabel === undefined ? group.label : props.renderGroupLabel(group)
                      })
                    ]
                  )
                ]
              : []),
            h.div(getStyles("resourcesDayViewResourceLabel", styles.label), [
              props.renderResourceLabel === undefined ? resource.label : props.renderResourceLabel(resource)
            ])
          ]),
          h.div(
            [
              ...getStyles("resourcesDayViewRowSlots", styles.slots),
              h.DataAttribute("time-grid", ""),
              h.DataAttribute("horizontal", ""),
              h.DataAttribute("date", date),
              h.DataAttribute("grid-minutes", String(grid.span)),
              h.DataAttribute("resource-id", String(resource.id)),
              ...(resourceNumeric ? [h.DataAttribute("resource-numeric", "")] : [])
            ],
            [
              ...day.events.backgroundTimedEvents.map(backgroundNode),
              ...day.events.backgroundAllDayEvents.map(backgroundNode),
              h.div(
                getStyles("resourcesDayViewAllDayEvents", styles.allDay),
                day.events.allDayEvents.map((event) =>
                  ScheduleEvent(h, {
                    ...forwarded,
                    event,
                    nowrap: true,
                    static: isStatic,
                    renderEventBody: props.renderEventBody,
                    renderEvent: props.renderEvent,
                    ...(props.onEventClick === undefined || isStatic ? {} : { onClick: props.onEventClick(event) }),
                    layout: setStyle(["flexGrow", "1"], ["pointerEvents", "auto"])
                  })
                )
              ),
              ...day.events.regularEvents.filter((event) => event.position.column < max).map(eventNode),
              ...moreNodes(day),
              ...previewNode(resource),
              ...nowNode.map((left) =>
                h.keyed("div")(
                  "now",
                  [
                    ...getStyles("resourcesDayViewCurrentTime", styles.now, setStyle(["left", `${left}%`])),
                    h.DataAttribute("current-time", "")
                  ],
                  []
                )
              ),
              ...slots.map(slotNode(resource))
            ]
          )
        ]
      )
    }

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
          "resourcesDayView",
          styles.root,
          setDefinedVars(
            [resourcesDayViewVars.radius, props.radius === undefined ? undefined : radiusValue(props.radius)],
            [resourcesDayViewVars.slotWidth, props.slotWidth === undefined ? undefined : sizeValue(props.slotWidth)],
            [resourcesDayViewVars.rowHeight, props.rowHeight === undefined ? undefined : sizeValue(props.rowHeight)],
            [
              resourcesDayViewVars.groupLabelWidth,
              props.groupLabelWidth === undefined ? undefined : sizeValue(props.groupLabelWidth)
            ],
            [resourcesDayViewVars.maxHeight, props.maxHeight === undefined ? undefined : sizeValue(props.maxHeight)]
          )
        ),
        ...(isStatic ? [h.DataAttribute("static", "")] : [])
      ],
      [
        ...header,
        h.div(getStyles("resourcesDayViewRoot", styles.frame), [
          h.div(
            [
              ...getStyles("resourcesDayViewScrollArea", styles.scroll),
              h.DataAttribute("horizontal", ""),
              h.OnMount(
                Mount.mapMessage(
                  GridBehaviour({ startScrollTime: props.startScrollTime ?? "", layout: "timeline" }),
                  Function.absurd<M>
                )
              )
            ],
            [
              h.div(
                [
                  ...getStyles("resourcesDayViewRow", styles.inner),
                  h.DataAttribute("horizontal", ""),
                  ...gestureFlags({
                    drag: interactive && props.withEventsDragAndDrop === true,
                    resize: interactive && props.withEventResize === true,
                    select: interactive && props.withDragSlotSelect === true,
                    external: interactive && props.withExternalEventDrop === true
                  }).map((name) => h.DataAttribute(name, "")),
                  ...(send === undefined
                    ? []
                    : [h.OnMount(Mount.mapMessage(WatchTimeGrid(), (message) => send(gotInteraction(message))))])
                ],
                [
                  h.div(getStyles("resourcesDayViewTimeLabelsRow", styles.labelsRow), [
                    h.div(getStyles("resourcesDayViewCorner", styles.corner), [
                      ...(hasGroups ? [h.div(getStyles("resourcesDayViewCorner", styles.groupCorner), [])] : []),
                      h.div(getStyles("resourcesDayViewCorner", styles.cornerCell), [])
                    ]),
                    ...slots.map((slot) =>
                      h.keyed("div")(
                        `label-${slot.startTime}`,
                        getStyles(
                          "resourcesDayViewTimeLabel",
                          styles.timeLabel,
                          ...businessStyle(
                            businessHoursState({ start: slot.startTime, end: slot.endTime, businessHours, highlight })
                          ),
                          setVars(["--slot-label-size", String(interval / 60)])
                        ),
                        [formatDateTime(`${date} ${slot.startTime}`, props.slotLabelFormat ?? "HH:mm", locale)]
                      )
                    )
                  ]),
                  ...rows.map(rowNode)
                ]
              )
            ]
          )
        ])
      ]
    )
  }

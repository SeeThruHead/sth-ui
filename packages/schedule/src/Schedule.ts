import { AgendaView } from "./AgendaView/AgendaView.ts"
import type { AgendaViewConfig } from "./AgendaView/AgendaView.ts"
import { DayView } from "./DayView/DayView.ts"
import type { DayViewConfig } from "./DayView/DayView.ts"
import { ScheduleEvent } from "./ScheduleEvent/ScheduleEvent.ts"
import { WeekView } from "./WeekView/WeekView.ts"
import type { WeekViewConfig } from "./WeekView/WeekView.ts"
import { ScheduleHeader } from "./ScheduleHeader/ScheduleHeader.ts"

export type ScheduleComponents = {
  readonly DayView?: DayViewConfig
  readonly AgendaView?: AgendaViewConfig
  readonly WeekView?: WeekViewConfig
}

export type ScheduleConfig = { readonly components?: ScheduleComponents }

export const createSchedule = (config: ScheduleConfig = {}) => {
  const components = config.components ?? {}

  return {
    DayView: DayView(components),
    AgendaView: AgendaView(components),
    WeekView: WeekView(components),
    ScheduleEvent,
    ScheduleHeader
  }
}

export type ScheduleUi = ReturnType<typeof createSchedule>

export const schedule = createSchedule()

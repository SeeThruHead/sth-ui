import { Day } from "./Day/Day.ts"
import type { DayConfig } from "./Day/Day.ts"
import { Month } from "./Month/Month.ts"
import type { MonthConfig } from "./Month/Month.ts"
import { WeekdaysRow } from "./WeekdaysRow/WeekdaysRow.ts"
import type { WeekdaysRowConfig } from "./WeekdaysRow/WeekdaysRow.ts"

export type DatesComponents = {
  readonly Day?: DayConfig
  readonly WeekdaysRow?: WeekdaysRowConfig
  readonly Month?: MonthConfig
}

export type DatesConfig = { readonly components?: DatesComponents }

export const createDates = (config: DatesConfig = {}) => {
  const components = config.components ?? {}

  return {
    Day: Day(components),
    WeekdaysRow: WeekdaysRow(components),
    Month: Month(components)
  }
}

export type Dates = ReturnType<typeof createDates>

export const dates = createDates()

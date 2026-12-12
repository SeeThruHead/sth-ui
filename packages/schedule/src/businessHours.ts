import { Data } from "effect"
import { timeSeconds } from "./dayLayout.ts"

export type BusinessHoursState = Data.TaggedEnum<{
  None: {}
  Business: {}
  NonBusiness: {}
  Partial: { readonly from: number; readonly to: number }
}>

export const BusinessHoursState = Data.taggedEnum<BusinessHoursState>()

export const businessHoursState = (input: {
  readonly start: string
  readonly end: string
  readonly businessHours: readonly [string, string]
  readonly highlight: boolean
}): BusinessHoursState => {
  if (!input.highlight) return BusinessHoursState.None()
  const start = timeSeconds(input.start)
  const end = timeSeconds(input.end)
  const from = Math.max(start, timeSeconds(input.businessHours[0]))
  const to = Math.min(end, timeSeconds(input.businessHours[1]))
  if (to <= from) return BusinessHoursState.NonBusiness()
  if (from === start && to === end) return BusinessHoursState.Business()
  const length = end - start

  return BusinessHoursState.Partial({ from: ((from - start) / length) * 100, to: ((to - start) / length) * 100 })
}

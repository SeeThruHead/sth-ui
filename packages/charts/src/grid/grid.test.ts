import { describe, expect, it } from "@effect/vitest"
import { keptTicks, nearestIndex, numberAt, seriesPoints, valueTicks, xFraction, yFraction } from "./grid.ts"

const data = [
  { date: "Mar 22", Apples: 2890, Oranges: 2338 },
  { date: "Mar 23", Apples: 2756, Oranges: null },
  { date: "Mar 24", Apples: 3322, Oranges: 2452 }
]

describe("grid chart layout, as recharts lays out a line chart", () => {
  it("spreads categories edge to edge and scales values to nice ticks", () => {
    expect(xFraction(0, 3)).toBe(0)
    expect(xFraction(2, 3)).toBe(1)
    expect(xFraction(0, 1)).toBe(0.5)
    expect(valueTicks(data, [{ name: "Apples", color: "indigo.6" }])).toEqual([0, 850, 1700, 2550, 3400])
    expect(valueTicks(data, [{ name: "Oranges", color: "blue.6" }])).toEqual([0, 650, 1300, 1950, 2600])
    expect(yFraction(900, [0, 900, 1800, 2700, 3600])).toBe(0.75)
    expect(yFraction(1, [])).toBe(0)
    expect(numberAt(data[1] ?? {}, "Oranges")).toBeNull()
  })

  it("joins or breaks a series at missing values", () => {
    expect(seriesPoints(data, "Oranges", [0, 3000], true)).toHaveLength(1)
    expect(seriesPoints(data, "Oranges", [0, 3000], false).map((run) => run.map((point) => point.index))).toEqual([
      [0],
      [2]
    ])
    expect(seriesPoints(data, "Missing", [0, 1], true)).toEqual([])
    expect(seriesPoints(data, "Apples", [0, 3000], false)[0]?.map((point) => point.index)).toEqual([0, 1, 2])
  })

  it("finds the category nearest the pointer", () => {
    expect(nearestIndex(0.3, 3)).toBe(1)
    expect(nearestIndex(-1, 3)).toBe(0)
    expect(nearestIndex(2, 3)).toBe(2)
    expect(nearestIndex(0.5, 1)).toBe(0)
  })

  it("keeps the first and last tick labels and drops the ones that would overlap", () => {
    const spans = [0, 30, 60, 90].map((left) => ({ left, right: left + 40 }))
    expect(keptTicks(spans)).toEqual([0, 3])
    expect(keptTicks([0, 50, 100, 150].map((left) => ({ left, right: left + 40 })))).toEqual([0, 1, 2, 3])
    expect(keptTicks([0, 50, 80].map((left) => ({ left, right: left + 40 })))).toEqual([0, 2])
    expect(keptTicks([0, 20].map((left) => ({ left, right: left + 40 })))).toEqual([0, 1])
    expect(keptTicks([])).toEqual([])
  })
})

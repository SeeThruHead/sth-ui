import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import { slotTarget } from "./keys.ts"

const size = { columns: 7, slots: 10 }

describe("time grid keys, as handleWeekViewKeyDown", () => {
  it("moves between slots and days, stopping at the edges", () => {
    expect(slotTarget("ArrowUp", { column: 2, slot: 3 }, size)).toEqual(Option.some({ column: 2, slot: 2 }))
    expect(slotTarget("ArrowUp", { column: 2, slot: 0 }, size)).toEqual(Option.none())
    expect(slotTarget("ArrowDown", { column: 2, slot: 3 }, size)).toEqual(Option.some({ column: 2, slot: 4 }))
    expect(slotTarget("ArrowDown", { column: 2, slot: 9 }, size)).toEqual(Option.none())
    expect(slotTarget("ArrowLeft", { column: 2, slot: 3 }, size)).toEqual(Option.some({ column: 1, slot: 3 }))
    expect(slotTarget("ArrowLeft", { column: 0, slot: 3 }, size)).toEqual(Option.none())
    expect(slotTarget("ArrowRight", { column: 2, slot: 3 }, size)).toEqual(Option.some({ column: 3, slot: 3 }))
    expect(slotTarget("ArrowRight", { column: 6, slot: 3 }, size)).toEqual(Option.none())
    expect(slotTarget("Enter", { column: 2, slot: 3 }, size)).toEqual(Option.none())
  })
})

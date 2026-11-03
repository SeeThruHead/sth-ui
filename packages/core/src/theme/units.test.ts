import { describe, expect, it } from "@effect/vitest"
import { rem } from "./units.ts"

describe("rem", () => {
  it("reads a number as pixels, as Mantine does, and leaves CSS lengths alone", () => {
    expect(rem(24)).toBe("1.5rem")
    expect(rem("2em")).toBe("2em")
  })
})

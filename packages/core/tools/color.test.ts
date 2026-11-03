import { describe, expect, it } from "@effect/vitest"
import { isLightColor, luminance } from "./color.ts"

describe("luminance of a hex colour", () => {
  it("measures long and short hex", () => {
    expect(luminance("#ffffff")).toBeCloseTo(1)
    expect(luminance("#fff")).toBeCloseTo(1)
    expect(luminance("#000000")).toBe(0)
    expect(luminance("#fa5252")).toBeCloseTo(0.2697, 3)
  })

  it("tells light colours from dark at Mantine's threshold", () => {
    expect(isLightColor("#ffd43b", 0.3)).toBe(true)
    expect(isLightColor("#1864ab", 0.3)).toBe(false)
  })
})

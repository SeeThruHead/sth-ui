import * as stylex from "@stylexjs/stylex"
import { accent } from "./tokens.stylex.ts"

const dynamic = stylex.create({
  accent: (filled: string, hover: string, light: string, lightHover: string, outlineHover: string) => ({
    [accent.filled]: filled,
    [accent.filledHover]: hover,
    [accent.light]: light,
    [accent.lightHover]: lightHover,
    [accent.lightColor]: filled,
    [accent.outline]: filled,
    [accent.outlineHover]: outlineHover,
    [accent.text]: filled
  })
})

export const customAccent = (value: string) =>
  dynamic.accent(
    value,
    `color-mix(in srgb, ${value}, black 10%)`,
    `color-mix(in srgb, ${value}, transparent 90%)`,
    `color-mix(in srgb, ${value}, transparent 88%)`,
    `color-mix(in srgb, ${value}, transparent 95%)`
  )

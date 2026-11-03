import { isLightColor } from "./color.ts"

const shade = (name: string, index: number): string => `\${palette.${name}${index}}`

const mix = (color: string, other: string, percent: number): string =>
  `color-mix(in srgb, ${color}, ${other} ${percent}%)`

const lightDark = (light: string, dark: string): string => `light-dark(${light}, ${dark})`

export const accentSlots = (name: string, shades: ReadonlyArray<string>): ReadonlyArray<readonly [string, string]> => [
  ["filled", lightDark(shade(name, 6), shade(name, 8))],
  ["filledHover", lightDark(shade(name, 7), shade(name, 9))],
  ["light", lightDark(shade(name, 1), mix(shade(name, 9), "black", 50))],
  ["lightHover", lightDark(shade(name, 2), mix(shade(name, 9), "black", 30))],
  ["lightColor", lightDark(shade(name, 9), shade(name, 0))],
  ["outline", lightDark(shade(name, 6), shade(name, 4))],
  ["outlineHover", lightDark(mix(shade(name, 6), "transparent", 95), mix(shade(name, 4), "transparent", 95))],
  ["text", lightDark(shade(name, 6), shade(name, 4))],
  ["contrast", isLightColor(shades[6] ?? "#000", 0.3) ? "#000" : "#fff"]
]

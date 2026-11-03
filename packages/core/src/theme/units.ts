import { Predicate } from "effect"

export const rem = (value: number | string): string => (Predicate.isNumber(value) ? `${value / 16}rem` : value)

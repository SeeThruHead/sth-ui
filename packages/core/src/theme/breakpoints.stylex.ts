import * as stylex from "@stylexjs/stylex"

export const breakpoints = stylex.defineConsts({
  xs: "@media (min-width: 36em) and (max-width: 47.99em)",
  sm: "@media (min-width: 48em) and (max-width: 61.99em)",
  md: "@media (min-width: 62em) and (max-width: 74.99em)",
  lg: "@media (min-width: 75em) and (max-width: 87.99em)",
  xl: "@media (min-width: 88em)"
})

export const from = stylex.defineConsts({
  xs: "@media (min-width: 36em)",
  sm: "@media (min-width: 48em)",
  md: "@media (min-width: 62em)",
  lg: "@media (min-width: 75em)",
  xl: "@media (min-width: 88em)"
})

export const below = stylex.defineConsts({
  xs: "@media (max-width: 35.99em)",
  sm: "@media (max-width: 47.99em)",
  md: "@media (max-width: 61.99em)",
  lg: "@media (max-width: 74.99em)",
  xl: "@media (max-width: 87.99em)"
})

export const containerRanges = stylex.defineConsts({
  xs: "@container simple-grid (min-width: 36em) and (max-width: 47.99em)",
  sm: "@container simple-grid (min-width: 48em) and (max-width: 61.99em)",
  md: "@container simple-grid (min-width: 62em) and (max-width: 74.99em)",
  lg: "@container simple-grid (min-width: 75em) and (max-width: 87.99em)",
  xl: "@container simple-grid (min-width: 88em)"
})

export const gridContainerRanges = stylex.defineConsts({
  xs: "@container sth-grid (min-width: 36em) and (max-width: 47.99em)",
  sm: "@container sth-grid (min-width: 48em) and (max-width: 61.99em)",
  md: "@container sth-grid (min-width: 62em) and (max-width: 74.99em)",
  lg: "@container sth-grid (min-width: 75em) and (max-width: 87.99em)",
  xl: "@container sth-grid (min-width: 88em)"
})

export const carouselRanges = stylex.defineConsts({
  xs: "@container carousel (min-width: 36em) and (max-width: 47.99em)",
  sm: "@container carousel (min-width: 48em) and (max-width: 61.99em)",
  md: "@container carousel (min-width: 62em) and (max-width: 74.99em)",
  lg: "@container carousel (min-width: 75em) and (max-width: 87.99em)",
  xl: "@container carousel (min-width: 88em)"
})

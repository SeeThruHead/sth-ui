export const shellNames = [
  "navbarWidth",
  "navbarOffset",
  "navbarTransform",
  "navbarPosition",
  "navbarDisplay",
  "navbarRow",
  "navbarColumn",
  "asideWidth",
  "asideOffset",
  "asideTransform",
  "asidePosition",
  "asideDisplay",
  "asideRow",
  "asideColumn",
  "headerHeight",
  "headerOffset",
  "footerHeight",
  "footerOffset",
  "padding",
  "columns",
  "mainStart",
  "mainEnd"
] as const

export type ShellName = (typeof shellNames)[number]

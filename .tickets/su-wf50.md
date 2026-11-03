---
id: su-wf50
status: open
deps: []
links: []
created: 2026-11-03T03:50:29Z
type: task
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [foundation]
---
# Theme engine: StyleX tokens, accent themes, light and dark

Port MantineProvider's theme: the Theme type and default theme (colors with 10 shades, primaryColor, primaryShade, radius, spacing, fontSizes, lineHeights, fontWeights, breakpoints, shadows, headings, defaultGradient, autoContrast...), createTheme and mergeTheme, the colour functions (parseThemeColor, getThemeColor, darken, lighten, rgba, luminance, variant colours), the CSS variables (--sth-*) for light and dark, the ThemeProvider view and colour scheme switching. Source: core/src/core/MantineProvider.


## Notes

**2026-11-03T04:12:53Z**

Redesigned to StyleX practice at Shane's request ('do stylex best practices'): tokens are defineVars groups (palette.stylex.ts generated from Mantine by tools/tokens.ts; tokens.stylex.ts semantic groups), light and dark in one light-dark() value, themes are stylex.createTheme applied by ThemeProvider, accents.ts has an accent theme per palette colour (primaryColor and color props). No runtime CSS string, no --sth-* globals. See docs/architecture.md. Still to do: theming stories (custom createTheme, primary colour, forced and auto scheme) and the docs pages.

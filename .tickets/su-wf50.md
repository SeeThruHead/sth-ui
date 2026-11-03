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
# Theme engine: theme object, colours, CSS variables, light and dark

Port MantineProvider's theme: the Theme type and default theme (colors with 10 shades, primaryColor, primaryShade, radius, spacing, fontSizes, lineHeights, fontWeights, breakpoints, shadows, headings, defaultGradient, autoContrast...), createTheme and mergeTheme, the colour functions (parseThemeColor, getThemeColor, darken, lighten, rgba, luminance, variant colours), the CSS variables (--sth-*) for light and dark, the ThemeProvider view and colour scheme switching. Source: core/src/core/MantineProvider.


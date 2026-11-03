---
id: su-wf50
status: closed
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

**2026-11-03T04:24:29Z**

Proof.
1) Checks: bun run moon run core:check green (typecheck, lint, format, logic 6 tests at 100%, 24 browser stories at 100% statements/branches/functions/lines). Theming fixes found on the way: Lightning CSS polyfilled light-dark() for old browsers (root browserslist now targets the last 2 Chrome/Safari/iOS/Firefox, so light-dark ships native); StyleX dynamic style functions leave untestable branches, so runtime values set StyleX variables inline through setVars (method doc rule); createTheme calls must be bare variables (generator fixed).
2) Real behaviour: Storybook on 6120; drove the manager toolbar with Playwright by role/name (Theme Mantine -> Grape, Colour scheme light -> dark): Save button went from rgb(34,139,230) to dark grape light variant, radius 32px, Georgia serif; clicking Save logged 'saved'. Stories Theming/Theme ColorSchemes, PrimaryColor, CustomTheme (createTheme of radius, font, colors), EveryAccent, Shades assert computed colours by role and name.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-wf50/theming-theme--color-schemes-scheme_light-1000.png, theming-theme--every-accent-scheme_dark-390.png, buttons-button--variants-theme_Grape_scheme_light-390.png, buttons-button--variants-scheme_dark-1000.png, toolbar-grape-dark.png.

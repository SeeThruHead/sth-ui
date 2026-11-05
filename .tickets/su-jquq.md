---
id: su-jquq
status: closed
deps: []
links: []
created: 2026-11-03T22:57:41Z
type: bug
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, theme]
---
# Theme: light variant colours match Mantine 9

Found in Badge (su-t4ag): our light variant background is a solid tint (blue: rgb(208, 235, 255)) where Mantine 9's is translucent (rgba(34, 139, 230, 0.1)), and the light text colour for teal is rgb(8, 127, 91) where Mantine's is teal 6 (rgb(18, 184, 134)). Compare every accent slot in tools/accentSlots.ts with Mantine's variantColorResolver and theme.colors light/dark CSS variables.

## Acceptance Criteria

Every accent slot equals Mantine 9's value in light and dark for every palette colour; Button and Badge light stories assert Mantine's values.


## Notes

**2026-11-05T03:06:04Z**

Checked against Mantine 9.7.4's default resolver (getCSSColorVariables), not the optional v8CssVariablesResolver. The ticket's premise came from v8: Mantine 9's light background is solid shade 1 (blue rgb(208, 235, 255)) and its light text is shade 9 (teal rgb(8, 127, 91)), which we already had. Every slot already used the same formula (filled 6/8, hover 7/9, light 1 and darkened 9, light hover 2 and darkened 9, light colour 9/0, outline 6/4, outline hover at 5% alpha, text 6/4, contrast at 0.3). The real mismatch was rounding in dark mode: Mantine darkens and rounds each channel in JS, while we emitted color-mix, which came out one off (gray dark light green 18 vs 19). The generator now precomputes darken and alpha the way Mantine does (rgba(r, g, b, 1) and rgba(r, g, b, 0.05)), with logic tests, and accents.ts is regenerated. Proof on STHDEV: new Badge and Button stories compare every palette colour's light background and colour (and Button's filled background and outline border) with values computed from Mantine's palette and formulas, in light and dark, 36/36 three runs; tools logic tests 7/7; core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-jquq: palette badges light and dark.

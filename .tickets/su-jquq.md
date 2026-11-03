---
id: su-jquq
status: open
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


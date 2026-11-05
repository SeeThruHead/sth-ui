---
id: su-j00m
status: closed
deps: []
links: []
created: 2026-11-03T06:26:39Z
type: task
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, theme]
---
# Auto contrast for custom colours

autoContrast works for palette colours (contrast slot generated in tools/accentSlots.ts) but a custom CSS colour (customAccent, e.g. #fab005) keeps white text. Mantine computes contrast at runtime for any colour. Port isLightColor into src/theme so customAccent sets the contrast slot for hex and rgb colours; Button, ButtonGroupSection and later ActionIcon/Badge pick it up.

## Acceptance Criteria

A custom light colour with autoContrast gets dark text in Button and ButtonGroupSection; stories prove it; checks green at 100%.


## Notes

**2026-11-05T10:44:44Z**

Already handled by the CSS contrast computed with relative oklch (contrastColor, from the SegmentedControl commit), which works for any colour, not only palette ones. Added proof: Button colours demo has #fab005 with and without autoContrast (white vs black text) and ButtonGroupSection a custom #ffec99 with autoContrast (black text); Button stories 20/20.

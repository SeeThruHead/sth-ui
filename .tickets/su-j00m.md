---
id: su-j00m
status: open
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


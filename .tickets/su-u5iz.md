---
id: su-u5iz
status: closed
deps: []
links: []
created: 2026-11-04T07:35:10Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# Radio.Indicator and Radio.Card

Mantine's Radio.Indicator (the circle without an input) and Radio.Card (a whole card that selects, with Radio.Indicator inside), plus the card group demo. Not in the first Radio port (su-wh7i); listed in inputs/radio.mdx's Differences section. Also the radio tooltip and Styles API demos.


## Notes

**2026-11-05T10:40:09Z**

Built: RadioIndicator (visual-only, Radio's sizes and icon, variants keyed on data-checked, radius, colors, autoContrast, disabled) and RadioCard (button role=radio, aria-checked, name/value, withBorder, radius, disabled, children as a function of { checked }; cards sharing a name move with arrow keys and click the neighbour like Mantine, RTL swapping left/right, through a message-free mount). Radio stories 16/16 at 100%.

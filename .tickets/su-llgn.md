---
id: su-llgn
status: closed
deps: []
links: []
created: 2026-11-04T07:10:57Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# Checkbox.Indicator and Checkbox.Card

Mantine's Checkbox.Indicator (the box without an input, for custom controls) and Checkbox.Card (a whole card that toggles, with Checkbox.Indicator inside), plus their group form. Not in the first Checkbox port (su-fhzy); listed in inputs/checkbox.mdx's Differences section. Also Mantine's tooltip, custom size and Styles API customize demos.


## Notes

**2026-11-05T10:36:36Z**

Built: CheckboxIndicator (visual-only box sharing Checkbox's sizes, variants filled/outline/light, icon colours, autoContrast, radius, checked/indeterminate/disabled with Mantine's data attributes) and CheckboxCard (button role=checkbox, aria-checked mixed when indeterminate, withBorder, radius, disabled, value, onChange; children may be a function of the card state so an inner indicator follows it, standing in for Mantine's card context). Demos: indicator states, card, card group, card states. Checkbox stories 30/30 at 100%. Screenshot ~/tmp/ralph/su-j2e8/su-llgn/ours-card-group.png.

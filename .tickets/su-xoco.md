---
id: su-xoco
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:37Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, charts]
---
# Treemap

Treemap chart component. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:35:43Z**

Ported Mantine's Treemap without recharts: recharts' squarify layout (aspect ratio, nested children summed into parents, rounding so tiles fill the area) as a loop-free tested module; tiles coloured by their own or parent's colour or a blue shade by index, labels only when tiles are over 30x20, autoContrast via relative oklch, textColor, stroke colour/width, height, hover tooltip with valueFormatter. Tests at 100%.

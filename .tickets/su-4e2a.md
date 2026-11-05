---
id: su-4e2a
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
# SankeyChart

Sankey diagram component. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:55:55Z**

Ported Mantine's SankeyChart without recharts: recharts' computeData (depth walk from sources with cycle guard, justify-aligned leaves, y ratio from the busiest column, collision resolution, 32 relaxation passes, link offsets sorted by node position) as a loop-free module whose node and link positions match recharts 3.10.1 exactly on two datasets (checked against recharts itself in a scratch install). Responsive width: nodes and labels are placed with calc() by depth share, links are cubic paths in a horizontally stretched SVG per link. Node colours (own, nodeColor, colors cycle, Mantine's 12 defaults), link colour from the source's own colour or linkColor at linkOpacity, label placement and two-line labels from 28px as Mantine, textColor, valueFormatter, node and link tooltips. Screenshot compared with mantine.dev. Tests at 100%.

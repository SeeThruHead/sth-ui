---
id: su-tqxr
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
# FunnelChart

Funnel chart component. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T12:54:19Z**

Built in @sth-ui/charts as SVG with recharts' Funnel layout (rows of equal height in a 5px margin, top edge by value against the largest, bottom edge by the next value, last row to a point), labels right/left/inside (white inside), valueFormatter, legend with hover fade, tooltip all or segment, stroke colour and width. Reuses the pie charts' tooltip, legend and hover mount. Logic and component tests at 100%.

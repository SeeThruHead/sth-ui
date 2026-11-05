---
id: su-kv7o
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
# BubbleChart

Bubble chart component. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:06:09Z**

Built in @sth-ui/charts in HTML: one row of bubbles on category bands, height from y against recharts' nice ticks, area scaled between range[0] and range[1] over the z domain (ZAxis), row label on the left, axis line with tick marks, per-bubble tooltip (category and formatted z) in the grid tooltip style, text and grid colours. Tests at 100%.

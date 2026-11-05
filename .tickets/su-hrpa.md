---
id: su-hrpa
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
# SunburstChart

Sunburst chart component for hierarchical data. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:40:15Z**

Ported Mantine's SunburstChart without recharts: recharts' drawArcs layout (angle by value with parents summing children, ring thickness by tree depth + 1, colour inherited from parent, default #333, counter-clockwise from 3 o'clock) as a tested module; gap as stroke width, stroke colour, size, inner radius, start/end angle, labels at each arc's middle in recharts' text style, per-arc hover tooltip with valueFormatter (blue swatch for uncoloured arcs as Mantine). Screenshot compared with mantine.dev. Tests at 100%.

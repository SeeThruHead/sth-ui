---
id: su-4sgj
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
# ScatterChart

Scatter chart component. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:01:30Z**

Built in @sth-ui/charts on the grid frame, which gained numeric x columns: both axes from 0 with recharts' nice ticks, 9px points per series, per-point tooltip (x and y with labels, units, per-axis or shared valueFormatter, title from the point's name, no swatch as Mantine's scatter tooltip), legend with hover fade to 0.1, axis labels and grid as LineChart. Tests at 100%. Not yet: point labels, right y axis, reference areas.

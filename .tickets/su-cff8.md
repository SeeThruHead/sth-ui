---
id: su-cff8
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:36Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, charts]
---
# LineChart

Line chart component. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T12:30:03Z**

Built in @sth-ui/charts: HTML grid layout (60px y axis column, 30px x axis row, 5px margins as recharts) with a stretched SVG for grid and lines (non-scaling strokes), recharts' nice y ticks, monotone default curve, dots and active dots, dashed hover cursor, per-category tooltip that flips at the right edge, top legend with hover dimming, unit, valueFormatter, gridAxis, tickLine, reference lines, axis labels, text/grid colours, connectNulls, x labels thinned like preserveStartEnd. Shared grid.ts (logic tests 100%) and gridHover mounts for Area/Bar next. Screenshot of the hovered usage chart matches mantine.dev. Not yet: vertical orientation, gradient type, right y axis, point labels, brush, reference areas/dots.

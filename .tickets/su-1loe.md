---
id: su-1loe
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
# AreaChart

Area chart component with stacked, percent and split variants. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T12:35:13Z**

Built in @sth-ui/charts on the shared gridView (LineChart refactored onto it): default areas fill to zero with a gradient (fillOpacity 0.2 to 0.01), stacked and percent types stack series (stackedBands, percent ticks 0-100%), flat fill unless withGradient, connectNulls, 8px dots with hollow 10px active dots as on mantine.dev; legend, tooltip, grid, axes as LineChart. Screenshot of the hovered usage chart matches mantine.dev. Not yet: split and stream types, vertical orientation, right y axis, point labels, brush.

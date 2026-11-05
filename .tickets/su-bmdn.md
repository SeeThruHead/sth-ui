---
id: su-bmdn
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
# CompositeChart

Composed chart with support for Area, Bar and Line charts. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T12:45:44Z**

Built in @sth-ui/charts on the grid frame: per-series type line, area (flat 0.2 fill) or bar (shared bars.ts, also used by BarChart now); with bars the x axis uses bands and lines/areas pass through band centres (seriesPoints position option); dots carry their series index so legend dimming lines up. Tests at 100%.

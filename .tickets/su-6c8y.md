---
id: su-6c8y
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
# Heatmap

Heatmap chart component. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:15:45Z**

Built in @sth-ui/charts as SVG following Mantine's Heatmap: helpers ported loop-free on Effect DateTime (calendar.ts: weeks from firstDayOfWeek, outside dates, months range, split-month columns with spacers, heat colour levels, domain, weekday rotation) with Mantine's test cases; month/weekday labels, legend, split months, floating tooltip from getTooltipLabel placed by a mount, light/dark green levels. startDate required (no clock in views); endDate defaults to a year later. Tests at 100%.

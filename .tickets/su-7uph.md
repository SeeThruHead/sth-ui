---
id: su-7uph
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
# RadarChart

Radar chart component. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T12:51:48Z**

Built in @sth-ui/charts as SVG in a 300x300 square scaled to fit (recharts' outer radius 80% of the smaller side): first axis up, clockwise; polygon grid at recharts' nice ticks plus spokes; angle labels anchored away from the centre; radius axis along three o'clock with rotated labels as on mantine.dev; series polygons with opacity (0.4), strokeColor, dots, bottom legend with hover dimming (0.05 / 0.1), tooltip and cursor for the nearest axis. Logic and component tests at 100%; usage screenshot compared with mantine.dev.

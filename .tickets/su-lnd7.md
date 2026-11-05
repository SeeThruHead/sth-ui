---
id: su-lnd7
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
# GaugeChart

Radial gauge chart for KPI and status display. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:09:20Z**

Ported Mantine's SVG GaugeChart directly (no recharts there): describeArc with full-circle split, valueToAngle clamp, isAngleInArc, fitted bounding box with needle and label reserve, sorted sections skipping non-advancing ones, round caps on outer sections only, target needle, meter role with aria-valuenow/min/max/valuetext and the accessible-name fallback chain, label in a foreignObject. Geometry cases from Mantine's GaugeChart.test.tsx ported as logic tests; stories at 100%.

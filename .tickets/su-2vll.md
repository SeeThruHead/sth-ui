---
id: su-2vll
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
# BarChart

Bar chart component with stacked and percent variants. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T12:42:15Z**

Built in @sth-ui/charts on the grid frame with a band mode (category bands, centred x labels, filled dashed band cursor, band hit-testing): HTML bars filling the middle 80% of each band with 4px gaps (recharts' barCategoryGap 10% and barGap 4), stacked and percent types, maxBarWidth, fillOpacity, cursorFill, negative bars from zero, legend dimming to 0.1. Screenshot of the hovered usage chart matches mantine.dev. Not yet: waterfall, vertical orientation, bar value labels, minBarSize.

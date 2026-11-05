---
id: su-8fiy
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
# WaffleChart

Part-to-whole grid chart with colored cells. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:21:43Z**

Ported Mantine's WaffleChart (no recharts there) to SVG: largest-remainder cell allocation with total and value normalisation, four fill directions, size-fitted cells with gap shrinking, accessible summary image and optional group name, legend in four positions with hover dimming to 0.4, floating tooltip (shared floatingLabel mount, now also used by Heatmap). Found and fixed Effect Arr.makeBy(0) returning one element. Also pre-bundled the foldkit modules the charts stories pull in through core's Ui, which removes the flaky first-run reloads. Tests at 100%.

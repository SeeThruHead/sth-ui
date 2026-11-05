---
id: su-tq4v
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
# MatrixChart

Generic x/y heatmap with categorical axes. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:27:27Z**

Ported Mantine's MatrixChart (plain SVG there): helpers (cell keys, unique axis values, finite-value domain, legend width) loop-free with tests; cells coloured by the heatmap's levels, empty colour or gray, x/y labels with rotation and top/bottom position, legend, floating tooltip, generated accessible description or ariaLabel. Tests at 100%.

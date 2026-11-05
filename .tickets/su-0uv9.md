---
id: su-0uv9
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:36Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, dates]
---
# TimeGrid

Captures time value from the user with a predefined set of options. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T16:47:14Z**

Ported as a stateless view (TimeGrid/TimeGrid.ts) with Mantine's control styles, active and disabled states, size and radius variables, and the pure logic in time/grid.ts (isTimeBefore/After, disabling by limits, list or function, picking with allowDeselect). Logic and stories at 100%.

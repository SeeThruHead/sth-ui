---
id: su-zx8o
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:38Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, schedule]
---
# WeekView

Standalone schedule week view component. Mantine @mantine/schedule; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/schedule. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T20:20:40Z**

Part one built: WeekView on the shared TimeGrid (TimeGrid/TimeGrid.ts) and weekLayout.ts, with drag, resize and select across days, agenda, control props; docs schedule/week-view.mdx. Still to do: dragging and resizing all-day events, arrow keys across days.

**2026-11-05T20:24:26Z**

Done: arrow keys across days (TimeGrid/keys.ts), dragging all-day events between days. Mantine's WeekView has no all-day resize.

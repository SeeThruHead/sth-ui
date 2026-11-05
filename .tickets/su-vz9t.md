---
id: su-vz9t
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
# Events data

Event data shapes and callback payloads for @mantine/schedule. Mantine @mantine/schedule; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/schedule. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T19:33:14Z**

Started in packages/schedule: events.ts holds the event, recurrence, resource and group data as Schemas; datetime.ts the 'YYYY-MM-DD HH:mm:ss' helpers the views will share. Docs and the views' callback payloads come with DayView and the others.

**2026-11-05T20:53:44Z**

Done: docs schedule/events-data.mdx (event Schema, clicks, out messages, placement rules).

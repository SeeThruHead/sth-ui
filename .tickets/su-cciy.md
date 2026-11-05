---
id: su-cciy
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
# Recurring events

Recurring events guide for @mantine/schedule. Mantine @mantine/schedule; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/schedule. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T19:33:15Z**

recurrence.ts ports expandRecurringEvents on the rrule library (as Mantine does): RRULE prefixes and iCalendar text, dtstart, exdate, overrides by recurringEventId and recurrenceId, loose overrides, expansion limit; tests follow Mantine's. The guide page comes with the views.

**2026-11-05T20:53:44Z**

Done: docs schedule/recurring-events.mdx with the Schedule Recurring story (series, exdate, override).

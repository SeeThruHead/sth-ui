---
id: su-7mu9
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
# MiniCalendar

Compact calendar to display a small number of days in a row. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T16:01:42Z**

Ported as a stateless view: numberOfDays days from date with month label and number, paging by numberOfDays through onDateChange, min/max disabling of days and controls as Mantine computes them, value selection and getDayProps overrides, sizes by font size. Stories at 100%.

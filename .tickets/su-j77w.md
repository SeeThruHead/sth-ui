---
id: su-j77w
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
# InlineDateTimePicker

Inline date and time picker with range support. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T16:41:51Z**

Ported as a submodel over the picker model and two TimePicker models (InlineDateTimePicker/model.ts): picking a day places it at the current or default time, clamped to min/max datetimes, and focuses the hours; time changes move the picked value's time; ranges pick start then end with their own times; the TimePicker is limited on the limit days (getMinTime/getMaxTime); Enter or the check button submits. TimePicker gained onEnter. time/datetime.ts holds the date-time helpers. Logic and stories at 100%.

---
id: su-hsnn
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
# TimeValue

Display a formatted time value. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T16:20:33Z**

Ported getFormattedTime as time/clock.ts formattedTime (24h, 12h with labels, seconds), with the rest of Mantine's TimePicker utilities (parse, 12/24 conversion, time string validity, clamp, same time, ranges) and SpinInput's typing and key logic (time/spin.ts) ready for TimePicker; all at 100%.

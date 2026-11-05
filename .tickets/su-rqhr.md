---
id: su-rqhr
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
# TimeInput

Capture time from the user. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T16:18:02Z**

Ported as a stateless view over InputBase with type=time, step from withSeconds, the picker indicator and clear button hidden, and Mantine's blur clamp to minTime/maxTime (time/time.ts, comparing seconds only with withSeconds). Logic and stories at 100%.

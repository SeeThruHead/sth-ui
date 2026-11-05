---
id: su-q18l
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
# DateTimePicker

Capture datetime from the user. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T16:44:59Z**

Ported as a submodel holding a Popover and the InlineDateTimePicker model (DateTimePicker/model.ts): submit closes; closing drops a half range and clamps to min/max datetimes as Mantine's handleDropdownClose; clear. The view is the picker-input shape around InlineDateTimePicker with Mantine's default formats, separator, clear button and hidden withTime value. Logic and stories at 100%.

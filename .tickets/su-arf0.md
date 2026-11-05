---
id: su-arf0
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
# DateInput

Free form date input. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T15:58:43Z**

Ported as a submodel: DateInput/model.ts follows Mantine's handlers (typing opens and sets the value when it parses within min/max, empty text clears when clearable or allowDeselect, blur restores the formatted value unless fixOnBlur is off, picking a day closes and deselects when allowed, presets, clear, Escape). date/parse.ts reads typed text by valueFormat tokens (YYYY YY MMMM MMM MM M DD D d-names, escapes, locale month names) with a YYYY-MM-DD fallback, round-trip property tested. The view anchors a Calendar dropdown to the input as ColorInput does, keeping focus in the input. Logic and stories at 100%.

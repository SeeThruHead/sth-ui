---
id: su-0g2b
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
# MonthPickerInput

Month, multiple months and months range picker input. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T15:52:02Z**

Built on a shared picker input: picker/inputModel.ts wraps the Popover and the picker model and ports useDatesInput (closeOnChange for one date and complete ranges, sortDates for several, a half-picked range dropped on close, clear), picker/format.ts ports defaultDateFormatter and HiddenDatesInput's value, and picker/PickerInput.ts renders InputBase as the popover's button with the formatted value or placeholder, the clear button, data-dates-input and data-read-only, the hidden input for name, and the picker in the dropdown. Logic tests at 100%, stories for each type, clearing, read only, presets and closeOnChange.

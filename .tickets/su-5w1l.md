---
id: su-5w1l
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
# MonthPicker

Inline month, multiple months and months range picker. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T15:36:40Z**

Built on a shared picker: picker/selection.ts ports useDatesState (default with allowDeselect, multiple toggling, range in two clicks with hover preview, first/last-in-range, allowSingleDateInRange), picker/model.ts wraps Calendar's model with the selection and the picker level (MonthPicker stops at the year level, YearPicker at the decade, choices come from the Calendar's MonthSelected/YearSelected), and picker/Picker.ts renders Calendar with the merged control props, mouse-leave, hideOutsideDates for several columns and the presets list. Logic tests at 100%, stories for picking each type, ranges, and presets.

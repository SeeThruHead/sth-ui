---
id: su-zk02
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# NativeSelect

Native select element based on Input. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/NativeSelect. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T09:04:27Z**

Built: InputBase as select (pointer, size sm by default, right section pointer events none) with a ComboboxChevron (xs-xl sizes 14-28px, gray-6/dark-3, error colour, data-combobox-chevron/data-error), data as strings, items (value/label/disabled) and groups (optgroup), or children options (dividers); value/onChange controlled; sections, loading, disabled, error, success. Stories 7/7 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-zk02: usage and states match.

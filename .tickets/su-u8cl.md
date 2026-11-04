---
id: su-u8cl
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, combobox]
---
# Select

Custom searchable select. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Select. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T09:20:35Z**

Select built on Combobox: read-only input by default that toggles the list on click (searchable brings typing and filtering back), clearable (clear button while a value is set and not disabled/read only; Cleared message), allowDeselect via Select.init (foldkit nullable, default on), withCheckIcon and checkIconPosition left/right (added to Combobox), nothingFoundMessage, groups, disabled options, Changed out message with string|null. Combobox now takes its own config (comboboxWith) so Select's theme config replaces Combobox's. Proof on STHDEV: Select stories 15/15 three runs (Usage, Choosing incl. typing refused and click-toggle, Clearable/Clearing, AllowDeselect/Deselecting, Searchable/Searching with Nothing found..., CheckIcon/CheckIconRight, Groups/OpeningGroups, DisabledOptions/ChoosingDisabled, Options disabled and read only), Combobox 10/10; core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-u8cl: ours-clearable next to mantine-clearable (Mantine keeps the chevron too; noted, follow-up su-tj9x), ours-check-open next to mantine-checked-option-icon (check on the right), ours-top, ours-phone.

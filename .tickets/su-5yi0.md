---
id: su-5yi0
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
# MultiSelect

Custom searchable multi select. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/MultiSelect. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T10:12:01Z**

MultiSelect built on @foldkit/ui's multi combobox inside our own pills box (InputBase as a div): chosen values as pills (contrast in filled inputs, labels kept for values missing from data), clicking the box toggles the list, the list anchors to the whole box (the box takes foldkit's input-wrapper id, foldkit's own wrapper is renamed), picking toggles a value and keeps the list open, search clears after a pick (clearSearchOnChange), Backspace on an empty search removes the last value, pill remove buttons (the click that bubbles to the box is ignored), clearable with clear and chevron side by side, maxValues, hidePickedOptions, searchable with nothingFoundMessage, groups, disabled options, name (hidden inputs), every Input prop. Combobox's option list was split into listInputs so Combobox and MultiSelect share filtering, option rows, checks and groups. Proof on STHDEV: MultiSelect stories 11/11 six runs (Usage, Choosing incl. list width 340 under the box, Removing by button and Backspace, Searchable/Searching, Clearable incl. chevron inside the box, Clearing, MaxValues, HidePickedOptions, States filled/contrast/hidden inputs/groups/disabled, Dark), Combobox family 35/35 after the refactor; core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-5yi0: ours-picking and ours-picking-dark (React and Vue as pills, checks on both, list open), ours-clearable next to mantine-clearable (clear and chevron; the first shot caught the chevron outside the box, fixed and asserted), ours-usage, ours-phone.

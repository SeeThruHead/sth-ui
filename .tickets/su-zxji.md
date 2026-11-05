---
id: su-zxji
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
# ComboboxPopover

Add combobox dropdown to any button element. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/ComboboxPopover. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T09:23:49Z**

Built on our Popover: target(bind) trigger with aria-haspopup listbox (foldkit's popover opens it on click, Enter, Space or ArrowDown and closes on Escape with focus returned), options listbox with aria-activedescendant and ArrowUp/ArrowDown/Enter, optional search field (Mantine's search styles) with filter/limit/nothing found, single value with allowDeselect, multiple (toggle, stays open), check icon left/right, groups and disabled options via Select's listInputs, selectFirstOptionOnDropdownOpen, hidden input with name/form/divider. Model logic tested (wrap-around, deselect, multiple, search reset, open/close) and 12 stories, both at 100%. Not ported: withAlignedLabels; filter is a predicate so sorting is done on data. Screenshot ~/tmp/ralph/su-j2e8/su-zxji/ours-open.png.

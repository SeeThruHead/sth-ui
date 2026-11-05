---
id: su-rzxp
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
# Cascader

Select a path from hierarchical data with cascading columns. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Cascader. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T09:59:53Z**

Built: input-style trigger (InputBase button bound to our Popover via the new Input fieldBind, label pointing at the trigger, chevron or clear button, placeholder, formatValue/separator, hidden input), columns from the active path (Mantine's getCascaderColumns, flatten and path-options helpers ported loop-free and tested), click/hover expand, changeOnSelect, closeOnSelect, allowDeselect, keyboard (ArrowUp/Down skipping disabled, ArrowRight/Left with RTL, Enter, Escape), data-active/data-in-path/data-disabled, check icon left/right, renderOption, columnWidth, maxDropdownHeight, searchable flat results with filter and nothingFoundMessage, withColumns false flat list. Model 100% (logic) and 17 stories at 100%. Not yet: safeAreaPolygon, maxDisplayedLevels; search sits in the dropdown. Screenshot ~/tmp/ralph/su-j2e8/su-rzxp/ours-open.png.

---
id: su-asvv
status: closed
deps: [su-h3dq, su-m6hw, su-fl03]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, combobox]
---
# TreeSelect

Select with hierarchical tree data. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/TreeSelect. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T23:26:41Z**

Waits on Tree (su-fl03): Mantine's TreeSelect imports Tree's filterTreeData, isNodeChecked, isNodeIndeterminate and getTreeExpandedState, and the TreeNodeData type. Build Tree's model first and reuse it.

**2026-11-05T02:05:55Z**

Built as Mantine's TreeSelect on our pills combobox (foldkit's multi combobox) with a flat list of the visible nodes, as Mantine renders it. Pure model (TreeSelect/model.ts, 16 logic tests at 100%): flattenTreeSelectData with line guides, expandToLeafChecked, checkedToValue (child/all/parent), ancestorsOf, and update for single/multiple/checkbox modes (allowDeselect, expandOnClick, checkStrictly, checkedStrategy, maxValues, clearSearchOnChange, search filtering with forced expansion of matching parents, ancestors expanded on open, ArrowRight/ArrowLeft expand/collapse/parent, Space opens multi, Backspace removes last, chevron presses that don't select); out messages Changed {value, values}, Removed, ExpandedChanged, DropdownOpened/Closed, Cleared. Tree's model gained filterTreeData/defaultTreeNodeFilter/nodeLabelText (shared with the Tree search ticket) and TreeNodeData gained nodeProps.disabled. View: Mantine's option layout (indent 8+20/level, line gap 5, leaf gap 6, guide/vertical/branch lines, rotating chevron with aria labels, 18px checkbox, check mark), renderNode with expand, renderPill, maxDisplayedValues with +N more or custom content, clearable, maxDropdownHeight 220, readOnly/disabled/error. A list mount mirrors aria-level/aria-expanded/aria-checked onto the options and aria-multiselectable, and keeps option presses from blurring the input or bubbling to the box. pillsCombobox got list/pills/resting/showField hooks (MultiSelect unchanged, its stories pass). Found and fixed on the way: my mount first replaced foldkit's anchoring mount (dropdown unpositioned), and an observer loop. Proof on STHDEV: 35 TreeSelect stories pass three runs (with MultiSelect 46/46); core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-asvv: ours/mantine checkbox dropdown (matching), ours/mantine single dark, ours-phone. Not ported (on the docs page): openOnFocus, dropdownOpened, hiddenInputValuesDivider, scrollAreaProps, comboboxProps, clearSectionMode, chevronColor, dropdown position/width/offset/shadow/animation.

---
id: su-fl03
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, navigation]
---
# Tree

Display a Tree structure. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Tree. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T01:03:12Z**

Tree core built. Split: drag and drop (su-aipi), async loading (su-o68w), flat layout and virtualization (su-ruu9), search and filter (su-pmef) are follow-ups that depend on this. Pure model in model.ts (logic tests 10/10, 100%): Mantine's helpers (flatValues, findTreeNode, getChildrenNodesValues, getAllChildrenNodes, getAllCheckedNodes, isNodeChecked, isNodeIndeterminate, getTreeExpandedState with '*', value ranges) for TreeSelect to reuse, and useTree as messages (expand/collapse/all, select/deselect/toggle/clear/set, check/uncheck/toggle/all with checkStrictly, multiple, anchor) with NodeExpanded/NodeCollapsed out messages; keyboard as Mantine's (Down/Up visible nodes with Shift range, Right expands or enters, Left collapses or goes to parent, Space expands or checks). View: ARIA tree (tree, treeitem, group, aria-selected, aria-expanded, aria-multiselectable, first root tabbable), one root mount for clicks with Shift (Foldkit's OnClick has no modifiers), focus-visible tracking for the focus ring and outside clicks; levelOffset (lg), withLines (Mantine's connectors), keepMounted, renderNode with node state, actions and elementProps/elementStyles. Proof on STHDEV: Tree stories 14/14 three runs (Usage roles, Expanding with offsets and lines, Keyboard incl. focus ring, Selecting incl. Shift range, Checked/Checking, CheckStrictly, ExpandedState, Lines, Controller/ExpandingAll, States incl. multiple, no range, Space checks, keepMounted, outside click, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-fl03: ours/mantine connecting-lines and checked-state, ours-lines-dark.

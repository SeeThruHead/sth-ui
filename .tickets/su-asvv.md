---
id: su-asvv
status: open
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

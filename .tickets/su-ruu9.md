---
id: su-ruu9
status: closed
deps: [su-fl03]
links: []
created: 2026-11-05T00:48:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
---
# Tree: flat layout and virtualization

Port FlatTreeNode and flatten-tree-data for flat, virtualized trees with flat connecting lines: Tree.demo.virtualized. Acceptance: Mantine's behaviour and demos for this part, stories by role and name, docs section, light/dark/phone, checks green at 100%.


## Notes

**2026-11-05T10:17:45Z**

Built: flattenTreeData ported loop-free (visible nodes with level, parent, hasChildren, expanded and linesPath continuing/closing/none; Mantine's tests ported), Tree's node rendering refactored into shared builders so FlatTreeNode renders one row with Tree's styles, aria, keys, renderNode and flat line markers, plus treeRootAttributes for the container (role tree, click/drag mount). Virtualized demo: 1,830 nodes in foldkit's VirtualList; plain flat demo. 34 Tree stories at 100% (existing 30 unchanged), logic tests at 100%. Screenshot ~/tmp/ralph/su-j2e8/su-ruu9/ours-virtualized.png.

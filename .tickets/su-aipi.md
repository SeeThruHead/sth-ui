---
id: su-aipi
status: closed
deps: [su-fl03]
links: []
created: 2026-11-05T00:48:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
---
# Tree: drag and drop

Port Mantine Tree's drag and drop (use-tree-node-drag-drop, move-tree-node, allow rules, drag handle): Tree.demo.dragDrop, dragDropAllow, dragDropHandle, docsEditor. Acceptance: Mantine's behaviour and demos for this part, stories by role and name, docs section, light/dark/phone, checks green at 100%.


## Notes

**2026-11-05T01:17:19Z**

Built as Mantine's Tree drag and drop. withDragAndDrop makes labels draggable; the tree's root mount handles dragstart/dragover/dragleave/drop/dragend, positions come from dropPosition (Mantine's zones: leaf halves, collapsed folder quarters, expanded folder before/inside), dragging into the dragged node's own subtree is refused, and the model tracks drag and target so the view draws Mantine's indicators (2px primary line before/after from the label offset, primary light background inside, 0.4 opacity and no connector lines on the dragged node). A drop sends the DragDropped out message; moveTreeNode (generic over node type) rearranges data like Mantine's. allowDrop goes in treeContext; refused targets get no indicator and drops are ignored. withDragHandle starts drags only after a press on the dragHandleProps element. Demos: drag-drop, drag-drop-allow (locked folder, draggable false), drag-drop-handle. Proof on STHDEV: model logic tests 13/13 at 100% (positions, moves before/after/inside/deep/no-ops, allowDrop); Tree stories 21/21 on three runs (Dropping inside and before with indicator styles, DroppingBeside with after, own-child refusal and dragleave into a child, Refusing, DraggingByHandle); core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-aipi: ours/mantine drag-and-drop, ours-inside, ours-before (mid-drag).

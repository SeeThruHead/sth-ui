---
id: su-1ikw
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, layout]
---
# Splitter

Resizable split pane layout. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Splitter. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:08:45Z**

Proof.
1) Checks: moon core:check and docs:check green (96 stories, 100% component coverage; logic suite 20 tests at 100% for the sizing engine src/hooks/splitter.ts). Splitter ports orientation, sizes (number, %, px, rem with pixel mode), onSizeChange/onResizeStart/onResizeEnd/onCollapseChange as out messages, redistribute nearest/equal/custom (updateWith), step, shiftStep, lineSize, handleColor, handleIcon, withHandle, resetOnDoubleClick, dir rtl, splitterRef methods as model functions (setSizes, collapse, expand, toggleCollapse, reset); pane min/max/defaultSize/collapsible/collapseThreshold via init; parts root, pane, handle, thumb; separator role with aria values; data-orientation/active/collapsed. First stateful component: Model/Message/init/update/subscriptions, Mount ResizeObserver measure, drag subscription; harness gained app() for stateful stories and a crash view.
2) Real behaviour: drag 60px of 600 moves 50 to 60 and logs ended; keyboard arrow, Shift step, Home/End to 20/80, Enter collapses, double click resets; vertical drag; 200px sidebar resized by keyboard (20px) and drag; equal redistribution; rtl custom snap; programmatic collapse/expand/toggle/reset/set; unmount cleanup. On the docs page a real mouse drag took it from 50 to 30.
Bugs found via the crash hook (after Shane pointed at sth-life's crash config): drag before measurement gave 0/0 (now ignored until measured); a quick click could leave a drag stuck because the document listener starts a tick later (the handle's pointer-up now ends it).
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-1ikw/dragged.png, fixed-sidebar.png, rows-phone-dark.png.

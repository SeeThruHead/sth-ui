---
id: su-tjuw
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# OverflowList

Hide items that do not fit in a container and display them as a single collapsed item. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/OverflowList. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T08:36:03Z**

Built: measures in phases like Mantine (render all, count rows/fit, trim while the indicator wraps) through a hidden probe span whose stream mount reports Counted/Subtracted/Settled/Resized; model keeps key/phase/visible/subtract/round/width (round re-keys the probe even when messages batch; width catches resizes that land mid-measure). maxRows, maxVisibleItems, collapseFrom start/end, gap, getItemKey and data signature remeasure, renderItem gets the data index. Logic tests and stories 8/8 at 100% (resizing, start, hover card). Screenshots ~/tmp/ralph/su-j2e8/su-tjuw: collapse from matches Mantine (+7 more).

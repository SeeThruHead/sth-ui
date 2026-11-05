---
id: su-y6j7
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, typography]
---
# List

Display ordered or unordered list. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/List. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T08:15:50Z**

Built: ul/ol by type with items as data (children, icon, value), size xs-xl (font and line height), withPadding, spacing between items, center, listStyleType, icon on the list and per item (no marker, row layout, sm gap), start/reversed/value numbering, nested lists, data-type/with-padding/with-icon/centered. Stories 5/5 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-y6j7: ours/mantine with icons (same).

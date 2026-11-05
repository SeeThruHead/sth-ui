---
id: su-smii
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, miscellaneous]
---
# Divider

Horizontal line with optional label or vertical divider. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Divider. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T07:59:50Z**

Built: role separator with aria-orientation, horizontal border-top / vertical border-inline-start stretched, variants solid/dashed/dotted, size xs-xl (1-5px) or number/CSS length, color, label with labelPosition left/center/right drawn with ::before/::after lines, data-orientation/data-with-label/data-position. Stories 6/6 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-smii: ours/mantine labels (same).

---
id: su-y5d2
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
# Table

Render table with theme styles. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Table. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T09:32:17Z**

Built: table with Mantine's variables (layout, captionSide, horizontal/vertical spacing, border/striped/hover colours, sticky offset) and modifiers (withTableBorder, withColumnBorders, withRowBorders, striped odd/even, highlightOnHover, stickyHeader, tabularNums, variant vertical). Compound parts are a builder t (caption/thead/tbody/tfoot/tr/th/td) whose rows and cells get their section, index and column so stripes, last-row border, first/last column borders, sticky th (inset shadow, column ::before) match Mantine's selectors; data prop through the same builder; TableScrollContainer (minWidth/maxHeight, native or ScrollArea). Stories 21/21 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-y5d2: usage matches.

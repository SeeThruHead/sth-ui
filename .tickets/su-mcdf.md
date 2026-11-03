---
id: su-mcdf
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
# SimpleGrid

Responsive grid in which each item takes equal amount of space. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/SimpleGrid. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:23:16Z**

Proof.
1) Checks: moon core:check and docs:check green (67 stories, 100% coverage). SimpleGrid ports cols/spacing/verticalSpacing (plain or by breakpoint), type media or container (container queries on a named inline-size container), minColWidth with autoFlow auto-fill/auto-fit, autoRows. Breakpoint cascade from style props now shared (everyPoint).
2) Real behaviour: 3 columns with 20px/10px gaps; responsive 1 column and 10px at phone 390, 5 columns and 32px at 1440; a 700px container-type grid takes the xs value (2 columns) while the window is 1440; minColWidth 200 in 640px gives 3 auto-fill tracks, auto-fit stretches items, rows 60px. A weak first container story (expected the default) hid that my story edit had not applied; strengthened so it proves container queries.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-mcdf/responsive-desktop.png (docs iframe is sm-wide, so 2 columns), responsive-phone.png, container.png.

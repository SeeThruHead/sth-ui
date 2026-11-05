---
id: su-zdev
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, navigation]
---
# Breadcrumbs

Separates list of react nodes with given separator. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Breadcrumbs. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T09:00:15Z**

Built: root flex wrap, separator (default /) with separatorMargin (xs) and gray-7/dark-2 colour, plain children wrapped in breadcrumb divs, function children receive { bind, styles: { root } } so the breadcrumb part (line-height 1, nowrap, Styles API styles and attributes) lands on their own root and wins like Mantine's cloned className (checked line-height 16px on mantine.dev). Stories 4/4 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-zdev: usage matches.

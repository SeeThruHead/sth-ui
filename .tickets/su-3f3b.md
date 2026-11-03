---
id: su-3f3b
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [core, navigation]
---
# NavLink

Navigation link. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/NavLink. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T23:48:09Z**

Proof. Checks: core:check (219 stories, 100% coverage), docs typecheck/lint/format. Ported Mantine 9.7.4 NavLink: label, description, leftSection, rightSection, active with variant light/filled/subtle and color, autoContrast, noWrap, disabled, children nested with opened/onChange (controlled), childrenOffset (default lg), disableRightSectionRotation, keepMounted, the AccordionChevron, parts root/body/section/label/description/chevron/collapse/children, data-active/disabled/expanded/position/rotate/no-wrap. Measured mantine.dev in Chrome and match it: 40.8px row (59.4 with a description), light active rgb(208,235,255) with rgb(24,100,171) text, filled rgb(34,139,230); dark text rgb(201,201,201), light active rgb(12,50,86), filled rgb(25,113,194). Differences: a parent with children renders as a button (a disclosure with aria-expanded and aria-controls) since Foldkit has no click preventDefault, so Space and Enter work natively; leaf links stay anchors. Hover can't be checked in stories (Storybook's hover is synthetic); Mantine's real hover is rgb(46,46,46) in dark. Docs page follows mantine.dev's NavLink page (autoContrast shown within the Polymorphic example). Screenshots in ~/tmp/ralph/su-j2e8/su-3f3b: ours-top, ours-sections, ours-phone, mantine-top, mantine-sections. Same pass: CI run 1632 failed on Modal Scrollbar Gap (lock lost when the second of two modals closed under load); fixed in its own commit by deriving the lock from the page.

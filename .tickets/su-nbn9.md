---
id: su-nbn9
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# ActionBar

A fixed-position bottom bar for bulk selection actions. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/ActionBar. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T06:32:32Z**

Built on Affix + Transition (pop, 200ms) + Paper: role group named Actions (ariaLabel), centred 30px from the bottom (position, zIndex 200, withinPortal), flex row with sm gap and xs/sm padding, border, shadow/radius, keepMounted, closeOnEscape (window keydown stream mounted only while showing), setOpened/open/close, Opened/Closed out messages; ui.ActionBarDivider (1px separator, default border colour) and ui.ActionBarCloseButton. Stories 9/9 (geometry after the transition, divider, select all, Escape ignored by default, close clears the selection, icon actions, bottom-right placement, close on Escape, dark), ActionBar.ts 100% covered. Screenshots ~/tmp/ralph/su-j2e8/su-nbn9: ours/mantine open (same), dark.

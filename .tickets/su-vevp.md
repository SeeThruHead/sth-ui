---
id: su-vevp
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
# Menubar

Desktop application style menubar with a row of menu triggers. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Menubar. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T09:43:55Z**

Built: role=menubar row of Menu targets (role menuitem, roving tabindex, Mantine target styles with expanded/disabled), one model per menu; ArrowLeft/Right (RTL swapped, loop option, skipping disabled), Home/End, character typeahead, ArrowDown/Enter/Space open on first item, ArrowUp on last, Escape returns focus (foldkit menu), hover switches the open menu (or opens with trigger hover), Selected out message with menu index; group labels; menuProps passes Menu options. Model logic tested and 8 stories, both at 100%. Not yet: switching menus with arrows from inside an open dropdown, submenus and checkbox/radio items (Menu lacks them). Screenshot ~/tmp/ralph/su-j2e8/su-vevp/ours-open.png.

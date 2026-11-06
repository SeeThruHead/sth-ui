---
id: su-aknm
status: closed
deps: []
links: []
created: 2026-11-06T13:06:29Z
type: task
priority: 2
assignee: Shane Keulen
parent: su-adtu
---
# Story tests: core overlays and lists (Tooltip, Tour, Spotlight, Lightbox, ModalsManager, Notifications, NavigationProgress, Menubar, ComboboxPopover, Cascader, Tree, TreeSelect)


## Notes

**2026-11-06T13:22:02Z**

Converted Tooltip, Tour, Spotlight, Lightbox, ModalsManager, Notifications, NavigationProgress, Menubar, ComboboxPopover, Cascader, Tree and TreeSelect. Tree and TreeSelect's update moved into model.ts so it returns its own commands (Tree's focus command now lives in focus.ts). Shared steps for foldkit's transitions, menus, popovers and comboboxes are in packages/core/src/testing. Cascader's changeOnSelect closes the dropdown, as Mantine's onLeafSelect does; the old test only checked the first out message.

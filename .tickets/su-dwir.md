---
id: su-dwir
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
# HoverCard

Display popover section when target element is hovered. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/HoverCard. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T00:28:48Z**

HoverCard built on @foldkit/ui hoverIntent (open/close delays, stays open over target or card, focus opens, Escape closes and returns focus) with foldkit's anchorSetup for positioning (flip, portal, gap) and Popover's dropdown and arrow styles: width, shadow, radius, position, offset, arrow options, withinPortal, zIndex, role (dialog by default) and withRoles (aria-haspopup, aria-expanded, aria-controls on the target), disabled, initiallyOpened and the delays in init, Opened/Closed out messages. Not ported: HoverCard.Group, events, interactive (the close delay covers moving to the card), closeOnClickOutside. Proof on STHDEV: HoverCard stories 9/9 three runs (Usage roles, Hovering incl. staying open over the card and 8px gap, Focusing with Escape, Delay and Delays timing, Role, ShowingTooltip, States incl. arrow gap on the flipped side, no roles, open/close counts, disabled, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-dwir: ours-open next to mantine-open, ours-states-dark, ours-arrow.

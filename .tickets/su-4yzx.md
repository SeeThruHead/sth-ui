---
id: su-4yzx
status: closed
deps: [su-h3dq, su-m6hw, su-8k7k]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Dialog

Display a fixed overlay dialog at any side of the screen. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Dialog. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T11:26:45Z**

Dialog built on Affix, Transition (pop-top-right over 200ms by default) and Paper (shadow md, border), following ModalBase's model: Dialog.init/open/close/toggle/update with Opened and Closed out messages, RequestedClose from the close button (8px inside the padding, as Mantine), size xs to xl (md 340px) or a number, position (30px from the bottom right by default), zIndex, withinPortal, keepMounted, radius, shadow, withBorder, transitionProps, Styles API root/closeButton. Proof on STHDEV: Dialog stories 3/3 three runs (Usage closed at load; Toggling: opens 400px wide 20px from the bottom left, 16px padding, border and shadow, closes from the close button and from Subscribe, toggles; States: open at load with size 260, no border, radius lg, z-index 30, aria-label, and a kept-mounted closed dialog hidden); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-4yzx: ours-open and ours-open-dark (the newsletter dialog Mantine's demo shows), ours-usage next to mantine-usage, ours-phone.

---
id: su-bphe
status: closed
deps: []
links: []
created: 2026-11-04T03:31:12Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Tooltip.Floating, Tooltip.Group, closeDelay and interactive

Mantine Tooltip's parts not in the first port (su-bcm0): Tooltip.Floating (follows the pointer), Tooltip.Group (shared open and close delays), closeDelay, interactive, inline, keepMounted, transitionProps and arrowPosition merge. @foldkit/ui's tooltip has no close delay or pointer-follow mode, so these need either an upstream feature or a layer on top. Docs: overlays/tooltip.mdx Differences section lists them.


## Notes

**2026-11-05T11:20:10Z**

Built a Tooltip model over foldkit's (Model {tooltip, closeDelay, interactive, pending close}): closeDelay defers LeftTrigger/BlurredTrigger by a versioned WaitBeforeClosing command, cancelled by re-entering or focus; interactive keeps the panel open while the pointer is on it (pointer events on, EnteredPanel/LeftPanel, 100ms grace to cross the gap); Tooltip.updateGroup shares open/close delays and opens the next tooltip at once while closing the last; keepMounted; transitionProps.duration. Tooltip.Floating as ui.TooltipFloating: follows the pointer by a mount placing the panel (shift from data attributes, retries until the panel renders), positions top/right/bottom/left, offset, colour, multiline, disabled. Logic tests 100%, Tooltip stories 22/22 at 100%. Not ported: inline, arrowPosition merge.

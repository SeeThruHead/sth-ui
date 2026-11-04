---
id: su-8k7k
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
# Affix

Renders children inside portal at fixed position. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Affix. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T11:19:05Z**

Affix built (needed first by Dialog, now a dependency): a fixed box inside Portal by default, position top/left/bottom/right as spacing tokens or pixels (bottom right 0 by default), zIndex 200 (modal), withinPortal false keeps it in place, portalTarget picks the Portal target, Styles API root. Proof on STHDEV: Affix stories 2/2 three runs (Usage: the button is portalled out of the canvas, fixed 20px from the bottom left, z-index 200; States: default corner flush with the bottom right, in place with z-index 50 at top 16px and right 32px); core:check and docs:check green at 100%. Also fixed a MultiSelect Searching test that typed a search matching nothing and only passed by clicking a stale option. Screenshots ~/tmp/ralph/su-j2e8/su-8k7k: ours-usage (the button pinned in the example frame) next to mantine-usage (Mantine shows it only after scrolling; our frame does not scroll), ours-phone.

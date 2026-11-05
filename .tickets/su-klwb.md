---
id: su-klwb
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Tour

Guide users through your application with interactive step-by-step tours. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Tour. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T04:59:40Z**

Built as Mantine's Tour core; compound parts, step transitions, scrollToHandler, transitionProps, withinPortal and focus return split to su-or0m. Pure model (Tour/model.ts, 100% logic coverage): guided and beacon modes, Started/StartedAt/Closed/Ended/SetStep/OpenedBeacon, arrow keys (ignored inside the target or a form field), Escape, out messages StepChanged/StepOpened/StepClosed/Closed, plus the spotlight geometry, Mantine's overlay hit path and the in-view test. View: SVG overlay with a masked spotlight tracking the target (resize/scroll), click-through cut-out with withOverlayInteraction, closeOnOverlayClick, tooltip anchored 12px from the target with foldkit's anchor (flip/shift), centered when a step has no target, close button, title, body, navigation (Skip, counter with aria-live, Back, Next/Close), labels, focus trap with initial focus, pulsing beacons at the target's top-end corner, per-step position/withOverlay/spotlightPadding/spotlightRadius/withBeacon, zIndex, maxWidth, overlayColor, color, tooltipShadow, Styles API parts. Proof on STHDEV: logic tests 6/6 at 100%; 20 stories pass three runs (touring, keyboard and Escape, typing ignored, beacons, controlled, overlay click-through, centered, positions, labels, states, scrolling into view, unstyled, beacon edge cases, dark); core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-klwb: ours/mantine open tour (identical), beacons in dark.

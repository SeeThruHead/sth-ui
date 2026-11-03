---
id: su-ituw
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, miscellaneous]
---
# Transition

Animate presence of component with pre-made animations. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Transition. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:40:45Z**

Proof.
1) Checks: moon core:check --concurrency 1 and docs:check green (120 stories, 100% coverage). Transition ports transition (Mantine's 21 named presets and custom {in, out, common, transitionProperty}), duration (250), exitDuration, timingFunction (ease), enterDelay, exitDelay, keepMounted (display none), and onEnter/onEntered/onExit/onExited as out messages Entering/Entered/Exiting/Exited. Built on @foldkit/ui's Animation lifecycle (paint, in styles, wait for the CSS transition to settle, stale results ignored); Transition.update runs the leave command itself; mounted(model, bool) and liftCommands for the parent. One wrapper element carries the styles (Mantine uses a render function). Harness: story updates can return commands.
2) Real behaviour: show logs entering then entered at opacity 1 with pop-top-left origin and 0.12s; hide switches to the 0.2s exit duration, logs exiting then exited and removes the content; keepMounted hides with display none and applies the 50ms enter delay; a 0ms custom scaleY transition shows and hides; rapid show then hide logs entering, exiting. In a real browser the dropdown is at opacity 0.4997 40ms after clicking Show.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-ituw/entering.png, shown.png, presets.png.

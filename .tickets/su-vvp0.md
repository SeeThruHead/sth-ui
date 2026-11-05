---
id: su-vvp0
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, feedback]
---
# SemiCircleProgress

Represent progress with semi circle diagram. Mantine Feedback component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/SemiCircleProgress. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T08:22:10Z**

Built: SVG half circle (empty and filled circles with dash offsets, stroke opacity 0 at zero), size/thickness, orientation up/down x fillDirection with Mantine's rotations, filled/empty segment colours (theme colours, shades, dimmed), transitionDuration, label bottom/center (top when down), data-position/data-orientation. Stories 7/7 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-vvp0: ours/mantine usage (same), orientations.

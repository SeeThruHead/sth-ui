---
id: su-c2dl
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# Indicator

Display element at the corner of another element. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Indicator. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T23:46:17Z**

Indicator built to Mantine's measurements: 10px dot at top-end by default, primary color, 1000rem radius, z-index 200, 12px label text with 5px inline padding when labelled, 2px body-colored border with withBorder, the processing pulse on ::before (1s linear infinite), all nine positions with offset as a number or { x, y } (typed table, no string parsing), inline, size, radius, color with autoContrast, zIndex, disabled, maxValue (99+) and showZero (number or string 0). Added two avatar images (avatar-4, avatar-5) for the demos. Proof on STHDEV: Indicator stories 12/12 three runs (Usage geometry, Inline, Offset, Processing, Disabled, Toggling, MaxValue, ShowZero, AutoContrast, Positions maths, States incl. empty label, childless and text zero, Dark border); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-c2dl: ours/mantine offset, max-value, auto-contrast; ours-positions; ours-offset-dark; ours-phone.

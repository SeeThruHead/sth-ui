---
id: su-puz4
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:31Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# AngleSlider

Pick angle value between 0 and 360. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/AngleSlider. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T07:26:11Z**

Built: Mantine's radial math (angle from the top clockwise, normalizeRadialValue, findClosestNumber; dropped Mantine's dead round-down arm), drag via a document drag subscription (Changed while moving, ChangeEnded + ScrubStarted/Ended), keyboard Arrow keys wrap 359/0, Home/End, restrictToMarks snapping and mark-to-mark keys, marks with labels (::before tick, ::after label), formatLabel, withLabel, size/thumbSize, step, disabled (aria-disabled, tabindex -1, data-disabled, ignores input), focus-within outline, hidden input with name. Logic tests at 100%; stories 12/12 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-puz4: ours/mantine marks (same), dark.

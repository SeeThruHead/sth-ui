---
id: su-jvtp
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# Slider

Slider component. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Slider. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T08:01:28Z**

Slider built on @foldkit/ui's slider: Model/init({id,min,max,step})/update with the ChangedValue out message, dragging through Slider.subscriptions lifted with Subscription.lift (one named entry per slider in a demo); Mantine's sizes xs to xl or a number, radius, color, thumbSize, thumbChildren, label (format, null, labelAlwaysOn, showLabelOnHover) shown by CSS on hover, focus or drag (stylex.when.ancestor, inlined in stylex.create since it only compiles there), marks with labels and filled state, vertical orientation, disabled, thumbLabel/thumbValueText, name. foldkit positions the thumb and bar with inline styles, so centring uses margins and the drag uses scale. Proof on STHDEV: Slider stories 16/16 (three runs of 15 before the options story): keyboard (arrows, Home, End), pressing and dragging the track with pointer events (75% then 60%), label on focus, decimal and mark steps, marks filled as the value moves, vertical, disabled, dark; core:check and docs:check green at 100%. Docs follow Mantine's sections; screenshots ~/tmp/ralph/su-j2e8/su-jvtp: ours-marks next to mantine-marks (same rail, bar, thumb, dots and labels), ours-thumb-children, ours-top, ours-phone. Unported props filed as su-onen.

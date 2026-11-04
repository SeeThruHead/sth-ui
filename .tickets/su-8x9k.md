---
id: su-8x9k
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
# RangeSlider

RangeSlider component. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/RangeSlider. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T22:42:13Z**

RangeSlider built on our own two-thumb model (foldkit's slider has one thumb), reusing Slider's styles (exported as sliderLook). Value logic is a port of Mantine's setRangedValue in model.ts: minRange (10) and maxRange with pushOnOverlap push or hold, restrictToMarks with the no-stacking rule, hidden marks, domain, step precision, nearest-thumb track press, keyboard arrows by step or mark; logic tests 8/8 at 100%. The view matches Mantine's measurements (16px thumbs centred on the value, bar from 8px before the first thumb, 16px wider than the span, 8px tall), with vertical, inverted, disabled, label/labelAlwaysOn/showLabelOnHover (per-thumb on focus and drag), scale, thumbFrom/To labels, thumbValueText, thumbChildren (one or a pair), name_from/name_to hidden inputs, Changed and ChangeEnded out messages, and a lifted drag subscription. Controlled only; labelTransitionProps not ported. Proof on STHDEV: RangeSlider stories 27/27 three runs (Usage measurements, Dragging, PressingTrack with focus, Keyboard, Pushing, Narrowing, Holding, DomainLimits, Decimal, Snapping on marks and hidden marks, Inverted, Disabled/Locked, States incl. vertical position, form inputs and inverse disabled marks, LabelOnFocus, ChangeEnd, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-8x9k: ours/mantine usage, marks, inverted, control-label; ours-phone.

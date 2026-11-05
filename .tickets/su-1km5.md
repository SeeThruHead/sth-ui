---
id: su-1km5
status: closed
deps: [su-h3dq, su-m6hw, su-kvtj]
links: []
created: 2026-11-03T03:50:31Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# ColorInput

Capture color from user. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/ColorInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T06:01:18Z**

Built on inputBase and ColorPicker: preview swatch (left section), eye dropper ActionIcon (right section, EyeDropper API via a command, hidden when unsupported, disabled or read only, eyeDropperIcon replaces its icon), dropdown anchored bottom-start 5px under the input (portal by default, mousedown keeps focus, 8px padding, fade) holding an unfocusable ColorPicker; opens on focus/click, closes on blur; fixOnBlur reverts to the last valid value; disallowInput, withPicker, withPreview, withEyeDropper, swatches, swatchesPerRow, closeOnColorSwatchClick, format; Changed/ChangeEnded out messages; Styles API parts incl. dropdown/colorPreview/eyeDropperButton/eyeDropperIcon. Model tests 5/5 at 100% (incl. the eye dropper command with a stubbed API); stories 25/25 three runs; core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-1km5: ours/mantine open dropdown (same size and thumb; Mantine's flipped above for lack of room), dark with swatches, phone.

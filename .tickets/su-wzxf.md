---
id: su-wzxf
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
# NumberInput

Capture number from user. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/NumberInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T08:28:29Z**

NumberInput built on InputBase: value number | string (a number when complete, the typed text otherwise, as Mantine's value type), formatting built in (prefix, suffix, thousandSeparator, decimalSeparator, decimalScale, fixedDecimalScale, allowNegative, allowDecimal), min/max/step/startValue, clampBehavior blur (on the change event, which carries the field's real text) / strict / none, the stacked chevron controls sized per input size and disabled at the limits, Arrow Up/Down stepping, inputmode decimal. Input gained onKeyDown, onBeforeInput and inputMode: refused keys (a minus, a separator, extra decimals) are stopped in beforeinput, since a keystroke that parses to the same value leaves the virtual DOM unchanged and the stray character on screen. Found and fixed: stepping rounded to the step's decimals (12.5 + 1 gave 14). Tests note: Foldkit renders on the next frame, so a synthetic key straight after typing hits the previous render's handler; the stories wait 50ms before stepping keys. Proof on STHDEV: NumberInput stories 17/17 three runs (typing, keyboard and control stepping, min/max clamp on blur, strict clamp, prefix/suffix typing, refused minus and separator, decimal scale, fixed scale, comma separator, thousands, controls hidden/replaced, error, success, disabled, options); core:check and docs:check green at 100%. Docs follow Mantine's sections; screenshots ~/tmp/ralph/su-j2e8/su-wzxf: ours-thousand-separator next to mantine-thousand-separator (same), ours-prefix-and-suffix, ours-top, ours-phone. Unported props filed as su-zdge.

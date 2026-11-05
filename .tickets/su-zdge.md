---
id: su-zdge
status: closed
deps: []
links: []
created: 2026-11-04T08:22:18Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# NumberInput: hold to step, bigint, onValueChange, isAllowed, group styles

Mantine NumberInput props not in the first port (su-wzxf): stepHoldDelay/stepHoldInterval (step while a control is held), bigint values, onValueChange, isAllowed, thousandsGroupStyle lakh/wan, allowLeadingZeros/trimLeadingZeroesOnBlur, selectAllOnFocus, onMinReached/onMaxReached, handlersRef (custom controls). Listed in inputs/number-input.mdx's Differences section.


## Notes

**2026-11-05T11:01:37Z**

Built: thousandsGroupStyle thousand/lakh/wan/none, allowLeadingZeros, trimLeadingZeroesOnBlur, isAllowed ({value, floatValue} of the text a key would make, refused in beforeinput), selectAllOnFocus (deferred a frame so the click's caret doesn't undo it), stepHoldDelay/stepHoldInterval (hold repeats the control's click; any pointerup/pointercancel or leaving the control stops it), stepNumber helper for custom controls (handlersRef). Refusal rules moved to numberRules.ts with logic tests at 100%. Not ported: bigint; onValueChange/onMinReached/onMaxReached folded into onChange's one message (documented).

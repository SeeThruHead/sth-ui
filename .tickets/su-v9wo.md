---
id: su-v9wo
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
# MaskInput

Input with mask pattern for formatted text entry. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/MaskInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T08:54:33Z**

Built: Mantine's useMask ported loop-free to hooks/mask.ts (parseMask with escapes and optional segments, default and custom tokens, regex arrays, modify, transform, slotChar incl. per-slot strings, formatMask/unformatMask/isMaskComplete/generatePattern) with each DOM handler as a pure step (typing, backspace/delete incl. ranges and modifier, arrows skipping literals, undo/redo with 100-step history, input diffing for cut/IME, paste with caret, focus/blur slot display, autoClear, alwaysShowMask, showMaskOnFocus, caret clamping). MaskInput wires them in a stream mount holding a MutableRef like the hook's refs; model keeps raw/masked/complete with ChangedRaw/Completed out messages; Reset re-keys the input. Mantine's utility tests ported plus behaviour tests (30 logic, 22 stories, 100%). Screenshots ~/tmp/ralph/su-j2e8/su-v9wo: transform matches.

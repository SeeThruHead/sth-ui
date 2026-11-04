---
id: su-se5t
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
# PinInput

Capture pin code or one time password from the user. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/PinInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T08:40:18Z**

PinInput built: a row of Input boxes (square at the input height, centred text) with a small Model whose update returns a FocusBox command (Dom.focus) and the Changed out message (value, complete = Mantine's onComplete). Typing fills and moves on, a paste fills from the box, Backspace clears the box or steps back (handled in keydown, since the caret sits before the character after a click), Delete clears, arrows move, refused characters are stopped in beforeinput (alphanumeric, number or a RegExp type). Also mask, error, success, disabled, readOnly, size, radius, gap, placeholder, oneTimeCode autocomplete, manageFocus false (focus stays), length, name hidden input, ariaLabel naming the group and each box. Bugs found by the stories: deletion reached beforeinput with empty data and was refused; manageFocus false still moved focus. Proof on STHDEV: PinInput stories 8/8 three runs (Usage, Typing incl. refused '!' and Backspace and arrows, Pasting, Regexp, Success, States, Completing incl. a 6-digit paste into the hidden input, manageFocus false and Delete, Dark); core:check and docs:check green at 100%. Docs follow Mantine's sections; screenshots ~/tmp/ralph/su-j2e8/su-se5t: ours-usage next to mantine-usage (same four boxes and placeholder), ours-success-state, ours-top, ours-phone.

---
id: su-i8wu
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
# PasswordInput

Capture password data from user. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/PasswordInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T07:04:47Z**

PasswordInput built on InputBase: a type=password field (text when visible), the toggle a gray subtle ActionIcon in the right section sized by Mantine's --psi sizes (26px button, 20px icon at sm), aria-pressed, out of the tab order unless visibilityToggleFocusable, hidden when disabled or replaced by rightSection; visible and onVisibilityChange are the visibility (a Foldkit view holds no state); visibilityToggleIcon takes (h, reveal, size). Proof on STHDEV: PasswordInput stories 15/15 three runs (Usage, Revealing, Loading, ControlledVisibility, SharingVisibility, VisibilityIcon, ChangingIcon, Focusable tab order, Sections, Error, Success, Disabled, Dark, RevealingStates, RevealingSuccess); core:check and docs:check green at 100% coverage. Docs page follows Mantine's sections (strength meter waits for Progress); screenshots ~/tmp/ralph/su-j2e8/su-i8wu: ours-controlled-visibility-toggle next to mantine-controlled-visibility-toggle (same fields, masked text, eye toggles), ours-top, ours-phone, ours-error-state.

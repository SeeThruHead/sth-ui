---
id: su-p0yk
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, miscellaneous]
---
# FocusTrap

Trap focus at child node. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/FocusTrap. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:48:41Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (126 stories, 100% coverage). FocusTrap ports active, initial focus (data-autofocus, first tabbable, first focusable, the trap itself), FocusTrap.InitialFocus (ui.FocusTrapInitialFocus), and Mantine's useFocusTrap tab scoping: tabbable/focusable rules (disabled, hidden/aria-hidden/type hidden/display none ancestors, tabindex, contenteditable, media controls, anchors needing href), positive tabindex first, radio groups as one stop, native tab stops (date, audio...) left to the browser, nested traps (the innermost holding focus wins). A wrapper element with a Mount stands in for Mantine's ref; active is read from data-focus-trap so it can toggle without remounting. One deliberate change: after a native tab stop, focus is brought back only if it left the trap (Mantine's timer could pull focus back after a quick second Tab; found in testing).
2) Real behaviour: activating moves focus to the first field; Tab and Shift+Tab wrap; deactivated, Tab leaves; initial-focus marker focused first; the full tab order across every rule; fallbacks; nested traps. Real Chromium keyboard: First name, Tab to Last name, Tab wraps to First name, Shift+Tab wraps to Last name.
3) Screenshot (read): ~/tmp/ralph/su-j2e8/su-p0yk/trapped.png.

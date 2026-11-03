---
id: su-twxw
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [core, navigation]
---
# Burger

Open/close navigation button. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Burger. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T23:33:31Z**

Proof. Checks: core:check (212 stories, 100% coverage), docs typecheck/lint/format. Ported Mantine 9.7.4 Burger on UnstyledButton's behaviour: size xs-xl (12-42px lines), numbers and CSS lengths, lineSize (default size/12), color (palette, shade, CSS; default black/white), opened, transitionDuration (300ms), transitionTimingFunction (ease), disabled, label, parts root/burger, data-opened, data-reduce-motion; transitions stop under prefers-reduced-motion. Mantine's ::before/::after lines are real spans. Added aria-expanded from opened (Mantine leaves it to the caller). Stories by role and name: 34px button with a 24x2px black middle line and outer lines 8px away; opened rotates them 45 degrees with the middle transparent; click and Enter toggle; sizes; lineSize and colours; disabled; dark white lines. Shared themeColor (theme/accent.ts) replaces Splitter's private copy. Docs code panel no longer pulls helpers named in strings. Screenshots in ~/tmp/ralph/su-j2e8/su-twxw: ours-top, ours-sections, mantine-top, mantine-sections, ours-phone.

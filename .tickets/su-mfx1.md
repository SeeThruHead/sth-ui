---
id: su-mfx1
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, typography]
---
# Mark

Highlight part of the text. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Mark. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T06:14:17Z**

Built: <mark> with black text, color defaulting to yellow; a theme colour name uses shade 2 light / 5 dark (light-dark), a shade like red.4 or any CSS colour is used as is. Stories 3/3 (tag, colours light and dark), Mark.ts 100% covered; typecheck, lint, format clean. Screenshots ~/tmp/ralph/su-j2e8/su-mfx1: ours/mantine usage (same), dark.

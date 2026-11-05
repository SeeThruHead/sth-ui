---
id: su-n5kv
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# BackgroundImage

Displays image as background. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/BackgroundImage. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T06:16:41Z**

Built: src as a covering, centred background (url quoted), full width, block, no border or underline, radius via --bi-radius, polymorphic component. Stories 2/2 (computed background, size, position, radius, width; as a link; empty), BackgroundImage.ts 100% covered; typecheck, lint, format clean. Screenshots ~/tmp/ralph/su-j2e8/su-n5kv: ours/mantine usage (same).

---
id: su-52fy
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# Avatar

Display user profile image, initials or fallback icon. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Avatar. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T23:25:18Z**

Proof. Checks: core:check (logic 42 tests incl. initials.ts at 100%; 200 component stories at 100%), docs typecheck/lint/format. Ported Mantine 9.7.4 Avatar and Avatar.Group: size xs-xl (16-84px), numbers and CSS lengths, radius (default 1000px), color (default gray, or 'initials' from name), variant (default light, shared static variants), gradient, autoContrast, name, allowedInitialsColors, alt (img alt, placeholder title), component, parts root/image/placeholder, data-within-group, data-avatar-placeholder-icon; AvatarGroup with spacing (default sm) and group part. getInitials and getInitialsColor use Mantine's algorithm (hash over UTF-16 units); the initials row matches mantine.dev colour for colour. A broken image shows the placeholder through an always-attached Mount on the img that owns src (no missed error), and a new src brings the picture back. Demo avatars are our own SVGs (Mantine's demo photos have no stated licence). Docs page follows mantine.dev's Avatar page. Screenshots in ~/tmp/ralph/su-j2e8/su-52fy: ours-top, ours-sections, mantine-sections, mantine-top, ours-phone.

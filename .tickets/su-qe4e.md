---
id: su-qe4e
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [core, feedback]
---
# Skeleton

Indicate content loading state. Mantine Feedback component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Skeleton. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T23:29:25Z**

Proof. Checks: core:check (205 stories, 100% coverage), docs typecheck/lint/format. Ported Mantine 9.7.4 Skeleton: visible (default true), height, width (default 100%), circle (width and round radius follow height), radius (default theme), animate (default true), data-visible, data-animate. Mantine draws the cover with ::before and ::after; here they are two real aria-hidden spans (a body-coloured cover and the gray-3/dark-4 shade with a StyleX keyframes fade), and the skeleton is aria-busy while visible. Stories: Mantine's usage (50px circle, 8px lines, 70% line = 336px of 480), content covered with the shade the full height, toggling off removes the overlay and shows the text, still (no animation) and CSS-length sizes, dark (#424242 shade on #242424). Docs page follows mantine.dev's Skeleton page. Screenshots in ~/tmp/ralph/su-j2e8/su-qe4e: ours-top, ours-sections, mantine-top, mantine-sections, ours-phone.

---
id: su-xjvn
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
# ThemeIcon

Render icon inside element with theme colors. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/ThemeIcon. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T23:06:36Z**

Proof. Checks: core:check (177 stories, 100% coverage), docs typecheck/lint/format. Ported Mantine 9.7.4 ThemeIcon: variants filled, light, outline, transparent, white, default, gradient (shared with Badge as theme/staticVariants.ts), sizes xs-xl (18-44px), numbers and CSS lengths, radius (default md 8px), color, gradient, autoContrast, data-variant. Stories assert by role and name: 28px filled blue with white icon, 70% icon of the 26px content box, variant colours, sizes, 60px with xl radius, 4rem = 64px, gradient image, autoContrast black on lime, custom colour, styled border, dark default. Docs page follows mantine.dev's ThemeIcon page (Usage with an image icon, Gradient with a heart, autoContrast with a fingerprint). Screenshots in ~/tmp/ralph/su-j2e8/su-xjvn: ours-top, mantine-top, ours-sections, mantine-sections, ours-phone. The docs code panel no longer shows the stage option when oxfmt wraps it.

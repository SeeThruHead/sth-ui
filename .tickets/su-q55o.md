---
id: su-q55o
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
# Paper

Renders white or dark background depending on color scheme. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Paper. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:06:37Z**

Proof.
1) Checks: moon core:check and docs:check green (54 stories, 100% coverage). Paper ports shadow (theme size or CSS), radius (theme size, px or CSS, default theme radius), withBorder (gray.3 / dark.4 by scheme), component; radius and shadow resolvers exported from style props, setDefinedStyle shared.
2) Real behaviour: stories assert the xs shadow, 8px default radius, body background, solid border rgb(222,226,230), xl radius 32px, square custom shadow, section element. Docs page driven to dark + phone.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-q55o/variants.png, usage-dark-phone.png.

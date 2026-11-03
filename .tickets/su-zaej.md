---
id: su-zaej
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
# Title

h1-h6 heading. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Title. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T04:59:07Z**

Proof.
1) Checks: moon core:check and docs:check green (46 stories, 100% coverage). Title ports order (h1-h6 element), size (heading name, theme size or pixels), lineClamp and textWrap (shared with Text), heading tokens for size/line height/weight/font.
2) Real behaviour: stories assert by heading role and level: h1 34px/700, h6 14px, h3 line height 30.8px, default order renders H1, h3 sized as h1 = 34px, h1 at xs = 12px, h2 at 40px in grape, one-line clamp, balanced wrap. Docs page driven: sizes example switched to Grape + dark + phone.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-zaej/orders.png, sizes-grape-dark-phone.png.

---
id: su-wbt2
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, layout]
---
# Flex

Compose elements in a flex container. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Flex. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:31:51Z**

Proof.
1) Checks: moon core:check and docs:check green (78 stories, 100% coverage). Flex ports gap, rowGap, columnGap, align, justify, wrap, direction (plain or by breakpoint) and component, through the style-prop generator's new Flex-only table (same cascade and resolvers; the names stay off other components).
2) Real behaviour: row with 16px gap and flex-start alignment; at phone 390 a column with 4px row gap in a section; at 1440 a centred row with 40px column gap.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-wbt2/responsive-desktop.png, responsive-phone-dark.png.

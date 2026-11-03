---
id: su-hppz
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
# Stack

Compose elements and components in a vertical flex container. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Stack. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:04:18Z**

Proof.
1) Checks: moon core:check and docs:check green (52 stories, 100% coverage). Stack ports gap (default md), align (default stretch), justify (default flex-start); the set-only-given-variables helper is now shared (setDefinedVars) with Group.
2) Real behaviour: stories assert column direction, 16px gap measured between buttons, children stretched to the column width, centre/flex-end with a 10px gap. Docs page driven to Compact + dark + phone.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-hppz/align-justify.png, usage-compact-dark-phone.png.

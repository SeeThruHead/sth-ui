---
id: su-0v8e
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
# VisuallyHidden

Hide element visually but keep it accessible for screen readers. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/VisuallyHidden. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T04:53:03Z**

Proof.
1) Checks: moon core:check and docs:check green (38 stories, 100% coverage; docs build).
2) Real behaviour: Playwright on Storybook (dark): accessibility tree is 'button "Like post"' though only the heart shows; the hidden span is 1px, absolute, overflow hidden (asserted in the Usage story). Docs page with live example and props.
3) Screenshot (read): ~/tmp/ralph/su-j2e8/su-0v8e/usage-dark.png.

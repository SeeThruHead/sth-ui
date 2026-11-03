---
id: su-zoq9
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, buttons]
---
# CloseButton

Button with close icon. Mantine Buttons component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/CloseButton. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:51:11Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (129 stories, 100% coverage). CloseButton ports size (xs-xl, default md 28px, or pixels), iconSize (default 70%), radius, variant subtle (hover background) and transparent, icon, children, disabled (data-disabled, 0.6 opacity), component, Styles API root, and Mantine's CloseIcon; built on UnstyledButton's behaviour, so label gives the accessible name and onClick takes a Message. Added as a dependency of Modal.
2) Real behaviour: 28px default in gray-7; xs 18px, xl 44px; 40px with a 14px icon and 32px radius; disabled is disabled and dimmed; a click logs; real hover gives rgb(248,249,250) (gray-0).
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-zoq9/usage-hover.png, usage-dark.png.

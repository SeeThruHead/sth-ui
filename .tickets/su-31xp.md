---
id: su-31xp
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, navigation]
---
# Anchor

Display link with theme styles. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Anchor. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:12:45Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (100 stories, 100% coverage). Anchor ports underline (hover default, not-hover, always, never) with data-underline, every Text prop through Text's shared textStyles (size, gradient variant with no underline, lineClamp, truncate, style props), component a or button (type=button, onClick Message), href/target/rel/download, unstyled. Docs page navigation/anchor (full docs build left to CI per the homelab agent).
2) Real behaviour: link role with href/target/rel, anchor colour rgb(34,139,230), no underline at rest; the four underline settings; gradient 20px no underline; xs red; one-line clamp under 30px tall; button variant borderless, transparent, logs its click. Real-mouse hover in Playwright: hover none to underline, not-hover underline to none (synthetic hover cannot trigger :hover, so this is checked there, not in a story).
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-31xp/underline-hovered.png, text-props-dark.png.

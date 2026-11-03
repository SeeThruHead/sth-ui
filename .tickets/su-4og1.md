---
id: su-4og1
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
# Space

Add horizontal or vertical spacing from theme. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Space. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:17:42Z**

Proof.
1) Checks: moon core:check and docs:check green (62 stories, 100% coverage). Space ports Mantine's w->miw and h->mih defaults (overridable).
2) Real behaviour: measured 16px and 40px between lines; in a 220px nowrap row the xl space stays 32px while labels wrap, and a space with miw 8 shrinks below 24px.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-4og1/usage.png, cramped-dark.png.

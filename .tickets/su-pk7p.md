---
id: su-pk7p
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
# Center

Centers content vertically and horizontally. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Center. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:10:38Z**

Proof.
1) Checks: moon core:check and docs:check green before the machine overload (56 stories, 100% coverage). Center ports inline (inline-flex) and component.
2) Real behaviour: Usage story measures equal space left/right and top/bottom around the text; Inline story checks inline-flex on a span inside a link named by its content. Docs page driven: inline example in dark, computed display inline-flex.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-pk7p/usage.png, inline-dark.png.

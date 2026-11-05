---
id: su-wu5i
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
# Toggle

A toggleable button with active/inactive states. Mantine Buttons component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Toggle. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T08:25:40Z**

Built: button with aria-pressed and data-active, controlled (active + onActiveChange message), variants filled (default)/light/outline/subtle/transparent/default/white on active with hover, color and autoContrast, sizes xs-xl/number/string, radius, autoWidth, disabled (disabled + aria-disabled + tabindex -1, no click; active+disabled grey). No defaultActive (state lives in the model). Stories 6/6 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-wu5i: ours/mantine auto width (same), variants.

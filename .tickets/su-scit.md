---
id: su-scit
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:31Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# Fieldset

Group related elements in a form. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Fieldset. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T08:02:41Z**

Built: native fieldset with legend, variants default/filled/unstyled (legend margin when unstyled), radius (default md as Mantine), disabled (native, disables inputs and buttons), name; data-variant. Stories 5/5 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-scit: ours/mantine usage (same).

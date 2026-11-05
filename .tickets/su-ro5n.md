---
id: su-ro5n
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
# Stepper

Display content divided into a steps sequence. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Stepper. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T07:40:50Z**

Built (stateless; active from the model): steps as data with label/description/icons as values or step functions, completed content, onStepClick with Mantine's selection rules (allowStepSelect per step, allowNextStepsSelect, unclickable steps out of the tab order), states with data-progress/data-completed and the check (pop-in), loading loaders, per-step colour, sizes xs-xl, iconSize, radius, contentPadding, orientation vertical with vertical separators, labelPosition bottom, iconPosition right, wrap, keepMounted, autoContrast. Stories 16/16 at 100% (incl. Mantine's three selection test cases). Screenshots ~/tmp/ralph/su-j2e8/su-ro5n: ours/mantine usage (same), vertical, dark.

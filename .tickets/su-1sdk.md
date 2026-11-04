---
id: su-1sdk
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
# Chip

Pick one or multiple values with inline controls. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Chip. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T07:50:00Z**

Chip and ChipGroup built. Chip: a button (part label) with role checkbox or radio (type), aria-checked, Mantine's sizes xs to xl (23 to 40px), padding that tightens when checked, filled/outline/light variants with hover, color, radius, autoContrast, custom or no icon, disabled (grey check), readOnly, name/value hidden input. ChipGroup: single (string or null, radio chips) or multiple (list, checkbox chips) through chip(value, props); a chip's onClick replaces the group's change for Mantine's deselect pattern. Proof on STHDEV: Chip stories 12/12 three runs (Usage, Toggling incl. Space, Icon, States, Group, Choosing single and multiple, Deselect, Deselecting, Options, Dark, ...); core:check and docs:check green at 100%. Docs follow Mantine's sections; screenshots ~/tmp/ralph/su-j2e8/su-1sdk: ours-states next to mantine-states (same three variant rows; fixed the disabled check to grey after comparing), ours-chip-group, ours-top, ours-phone.

---
id: su-qqmo
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:31Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, combobox]
---
# PillsInput

Base component for custom tags inputs and multi selects. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/PillsInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T09:56:03Z**

PillsInput built on InputBase rendered as a div (multiline, no aria on the box): pills followed by a text field in a PillGroup, a small Model whose Clicked message focuses the field (FocusField command) so a click anywhere in the input lands in the field, field with value/placeholder/onInput/onKeyDown/onFocus/onBlur/pointer and type visible/hidden/auto (auto shown only while focused), label/description/error wired to the field by id (aria-describedby, aria-invalid), every Input prop; Input gained onClick. Proof on STHDEV: PillsInput stories 5/5 three runs (Usage, Typing with click-to-focus and focus border, States filled/contrast pills/error/hidden/disabled/no field, FieldEvents incl. auto field growing on focus and disabled not taking focus, Dark); core:check and docs:check green at 100%. Also fixed an Autocomplete Limiting test race (9 also gives five options). Screenshots ~/tmp/ralph/su-j2e8/su-qqmo: ours-usage next to mantine-usage (same pills and field), ours-phone.

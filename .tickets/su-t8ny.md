---
id: su-t8ny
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
# Pill

Removable and non-removable tags. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Pill. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T09:45:40Z**

Pill and PillGroup built to Mantine's measurements (taken from mantine.dev: md 25px/14px, padding 0.8em, gray-1, fully round; sm 22px/12px with a 24px remove button padded 1.2/3.6px and rounded at the end): sizes xs to xl, radius, default and contrast variants, disabled (greyed, no remove button), withRemoveButton sending onRemove through CloseButton (transparent, aria-hidden, tabindex -1), Styles API root/label/remove; PillGroup gap by size or gap. Input can now render as a div (component div) for pills inside an input. Proof on STHDEV: Pill stories 5/5 three runs (Usage, WithinInput, Removing, States sizes/gaps/radius/contrast/disabled, Dark); core:check and docs:check green at 100%. Also steadied two load flakes from earlier tickets: PinInput Completing (a late focus command) and NumberInput AllowDecimal, which is a real stale-refusal race now filed as su-atk1. Screenshots ~/tmp/ralph/su-j2e8/su-t8ny: ours-usage next to mantine-usage, ours-inside-inputs (ten removable pills in a div input), ours-phone.

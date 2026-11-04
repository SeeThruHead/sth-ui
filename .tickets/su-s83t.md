---
id: su-s83t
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
# Autocomplete

Autocomplete user input with any list of options. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Autocomplete. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T09:31:16Z**

Autocomplete built on Combobox in a new freeText mode (input rests on the typed text, always filters, no chosen option, no check or chevron): Changed out message on every keystroke and pick, clearable, limit, groups, nothingFoundMessage, every Input prop. Combobox change for all three: with no matches and no nothingFoundMessage the list now hides, as in Mantine (no default 'Nothing found'). Fixed a real race: a blur before the last keystroke rendered restored the previous frame's text; Autocomplete.update now rests close/blur/toggle on the model's own text. Proof on STHDEV: Autocomplete, Combobox and Select stories 35/35 six runs (Typing incl. free text kept on blur and picking Vue, Clearing, Limiting 100k to 5, OpeningGroups, States read only/disabled/error, NothingFound); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-s83t: ours-usage next to mantine-usage, ours-typed-groups (e: React and Express under their groups), ours-clearable, ours-phone.

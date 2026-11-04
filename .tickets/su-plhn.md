---
id: su-plhn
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
# Combobox

Create custom select, autocomplete or multiselect inputs. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Combobox. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T09:11:26Z**

Combobox built on @foldkit/ui combobox: Input's look (sizes, variants, radius, error, disabled with native disabled), InputWrapper label/description/error/required, chevron toggle button, floating listbox anchored below at the input's width (dropdown styles from Popover), options with Mantine padding per size, active = filled accent, disabled 0.35, check icon on the chosen option (0.4, full when active; withCheckIcon), data of strings or {value,label,disabled,group}, groups with dimmed labels, search filtering (filter, limit), nothingFoundMessage, maxDropdownHeight, name hidden input, init inputValue to start with a value. Proof on STHDEV: Combobox stories 10/10 three runs (Usage, Choosing by click and arrows+Enter, Searchable, Searching incl. Nothing found, Groups/OpeningGroups, Scroll/Scrolling, Options incl. default nothing-found, mixed groups, disabled item, error, filled xl, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-plhn: ours-usage next to mantine-usage (same closed input), ours-open, ours-open-chosen (check on the chosen, active highlight), ours-groups-open (dark, group labels), ours-phone. Unported parts on su-tj9x.

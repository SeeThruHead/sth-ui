---
id: su-j2e8
status: closed
deps: []
links: []
created: 2026-11-03T03:50:05Z
type: epic
priority: 0
assignee: Shane Keulen
---
# Port Mantine to Foldkit

sth-ui: every Mantine 9.7.4 component, with Mantine's configurability (theme object, Styles API on every part, per-component defaults, slot ordering), on Foldkit and Effect. Source: ~/tmp/investigations/sth-ui/source/mantine. Each component ticket closes with: the component, a story per prop/variant with play functions asserting by role and name, a docs page with live examples and props, 100% coverage, light and dark, phone width.

## Acceptance Criteria

Every child ticket closed; Storybook and the docs site show every component with its props, variants and theming.


## Notes

**2026-11-06T06:54:01Z**

All component tickets closed; every docs page is status built (232). Last pieces: Typography (option C, picked while Shane was away, overrulable), the rich text editor's typography and code highlight switches, Menu checkbox/radio items, keep-open, long press, arrow, search and submenus, ComboboxPopover header/footer. Remaining gaps are listed per page under Differences from Mantine.

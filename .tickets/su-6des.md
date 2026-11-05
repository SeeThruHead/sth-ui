---
id: su-6des
status: closed
deps: [su-mrcn, su-m6hw]
links: []
created: 2026-11-03T03:51:15Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [hooks]
---
# useSelection

Port Mantine's useSelection (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-selection) as pure selection state for tables and lists. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:17:11Z**

Ported as select, deselect, toggle, setSelection, isAllSelected and isSomeSelected over a list of distinct items; tests plus properties (toggle twice is identity, select is idempotent, deselect removes); Select all demo with indeterminate state; docs page notes where resetSelectionOnDataChange goes.

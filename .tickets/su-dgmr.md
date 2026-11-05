---
id: su-dgmr
status: closed
deps: []
links: []
created: 2026-11-03T22:45:09Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [docs]
---
# Docs: Props tab as a table like Mantine's

The Props tab (su-tp4m) shows the component file's exported types as code. Mantine's Props tab is a table per component: name, type, default and description. Generate it from the Options and Props types (and the defaults in source), with descriptions from Mantine's props data where names match. Reference: mantine.dev Props tab (apps/mantine.dev PropsTable, packages/@docs data).

## Acceptance Criteria

Button's Props tab shows a table of every prop with type and default, next to mantine.dev's in screenshots; generated, not hand written.


## Notes

**2026-11-05T00:17:07Z**

Props tab is now Mantine's table per component: Name (with required), Type, Description with Default value. Generated, not hand written: tools/propsTable.ts flattens each exported *Props type from source (following & across files, Omit, Pick, Partial and unions, skipping StylesApiProps), takes defaults from the component source (props.x ?? literal, props.x !== false) and falls back to Mantine's @default; tools/mantine-props.ts (bun run mantine-props, MANTINE_SOURCE) reads the JSDoc of every Mantine core and dates props interface into data/mantine-props.json (295 interfaces) for descriptions where names match, with data/props-descriptions.json for our own props (model, toParentMessage, onClick, href and so on). The exported types stay below the tables in a collapsed block. Tables scroll sideways under 800px, as Mantine's do. Proof on STHDEV: docs typecheck, lint, format and build green (core:check and docs:check exit 0); props.json now has 107 tables with 1478 rows, 824 described; Button's tab shows 23 props with types, Mantine's descriptions and defaults. Screenshots ~/tmp/ralph/su-j2e8/su-dgmr: ours-button next to mantine-button, ours-button-phone.

---
id: su-dgmr
status: open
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


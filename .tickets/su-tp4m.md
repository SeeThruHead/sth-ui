---
id: su-tp4m
status: closed
deps: []
links: []
created: 2026-11-03T22:08:42Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [docs]
---
# Docs: component page header and Documentation, Props and Styles API tabs

Each component page opens like mantine.dev's: title, one line description, Source, Docs and Package links, then tabs Documentation, Props, Styles API. The Styles API tab lists parts, CSS variables and data attributes, generated from source like props.json. Reference: Mantine's docs site in ~/tmp/investigations/sth-ui/source/mantine/apps/mantine.dev (pages under src/pages, site components under src/components) and its demos in packages/@docs/demos (read only).

## Acceptance Criteria

Every built component page has the header and three tabs; the Styles API tab is generated and matches the component; screenshots next to mantine.dev.


## Notes

**2026-11-03T22:45:22Z**

Proof. Checks: moon docs:typecheck docs:lint docs:format green (props tool now also writes styles-api.json; data/mantine-styles-api.json refreshed from Mantine's packages/@docs/styles-api by bun run mantine-styles-api with MANTINE_SOURCE). Real behaviour in Chrome: Button page shows title, description, Source/Docs/Package/Status rows and tabs Documentation, Props, Styles API; Props link goes to ?tab=props with aria-current=page, shows Button.ts and ButtonGroup.ts props and no examples; Styles API shows Button, ButtonGroup and ButtonGroupSection sections (parts with Mantine's descriptions, StyleX variable groups with a createTheme example, data attributes, and Mantine's attributes not yet set); Documentation returns to the 9 examples; a planned page (CopyButton) gets the header without tabs. 29 built pages and 92 generated pages moved to front matter. Screenshots in ~/tmp/ralph/su-j2e8/su-tp4m: ours-button-docs, ours-button-props, ours-button-styles-api, ours-button-phone, ours-stub, mantine-button-styles-api. Filed: data attribute gaps found by the tab; Props tab as a table.

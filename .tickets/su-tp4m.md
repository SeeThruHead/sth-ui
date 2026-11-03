---
id: su-tp4m
status: open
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


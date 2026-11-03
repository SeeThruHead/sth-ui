---
id: su-nc6l
status: open
deps: [su-hqhe]
links: []
created: 2026-11-03T22:08:42Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [docs]
---
# Docs: configurator examples like Mantine's

The Usage example of components Mantine gives a configurator (Button, Badge, Tabs, Loader...) gets one: variant select, colour swatches, size and radius sliders, booleans, with the code panel updating to match. Driven through story args. Reference: Mantine's docs site in ~/tmp/investigations/sth-ui/source/mantine/apps/mantine.dev (pages under src/pages, site components under src/components) and its demos in packages/@docs/demos (read only).

## Acceptance Criteria

Button, ActionIcon, Loader and every later component with a configurator on mantine.dev has one; changing a control changes the example and its code.


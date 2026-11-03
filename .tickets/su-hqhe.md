---
id: su-hqhe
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
# Docs: every example shows its code, as Mantine's demo panel does

Under each live example, the code that renders it (the story's render), syntax highlighted, with a copy button and Expand code for long ones, as mantine.dev's Demo panel does. Generated from the stories at build time, never hand copied. Reference: Mantine's docs site in ~/tmp/investigations/sth-ui/source/mantine/apps/mantine.dev (pages under src/pages, site components under src/components) and its demos in packages/@docs/demos (read only).

## Acceptance Criteria

Every Example on every page shows its code under the frame, the same code the story runs; copy and expand work; screenshots at desktop and phone next to mantine.dev's Button page.


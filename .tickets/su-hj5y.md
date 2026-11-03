---
id: su-hj5y
status: open
deps: []
links: []
created: 2026-11-03T22:44:38Z
type: bug
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core]
---
# Set Mantine's data attributes on the built components

The Styles API tab (su-tp4m) compares our data attributes with Mantine's. Missing: Button data-disabled, data-loading, data-block, data-with-left-section, data-with-right-section, data-position (section); Text and Anchor data-truncate, data-line-clamp, data-inline, data-inherit; Title data-order, data-line-clamp; Paper data-with-border; Group data-grow; Grid data-with-gap, data-with-col-vars; AppShell data-resizing, data-section, data-orientation, data-active (the last ones come with resizing, su-cmcf). AGENTS.md: same data attributes as Mantine.

## Acceptance Criteria

Every built component's Styles API tab shows no 'Mantine also sets' line except AppShell's resize attributes; stories assert the attributes by role.


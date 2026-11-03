---
id: su-yz5c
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
# Docs: site chrome like mantine.dev

Light by default with the dark toggle, top sections (Get started, Theming and Styles, Form, Components, Extensions), the sidebar grouped as Mantine's (Layout, Inputs, Combobox, Buttons, Navigation, Feedback, Overlays, Data display, Typography, Miscellaneous), a table of contents on the right, previous and next links, and search. Reference: Mantine's docs site in ~/tmp/investigations/sth-ui/source/mantine/apps/mantine.dev (pages under src/pages, site components under src/components) and its demos in packages/@docs/demos (read only).

## Acceptance Criteria

Side by side screenshots of the Getting started and Button pages at desktop and phone width read as the same kind of site as mantine.dev.


## Notes

**2026-11-03T22:33:22Z**

Proof. Checks: moon docs:typecheck docs:lint docs:format green; bun run build (docs, incl. broken-link check) succeeded. Real behaviour in Chrome (channel chrome, sandbox): section tabs mark the active section (Get started, Theming & Styles, Components) and each section shows only its sidebar groups (Theming/Styles; Layout, Inputs, Combobox, Buttons...); next link AppShell -> AspectRatio; dark toggle gives #242424 and examples follow the site scheme; in the built site Cmd+K focuses search, 'modal' lists pages and passages, Enter opens /overlays/modal. Found and fixed on the way: docs examples ran their play functions (embed=true now stops that; AppShell's 1440-wide checks failed in the 880px frame), and the frame-fitting ResizeObserver raised 'ResizeObserver loop' errors (now created in the frame's own window). Screenshots in ~/tmp/ralph/su-j2e8/su-yz5c: ours-/mantine- start and button at desktop and phone, ours-dark-desktop, ours-search-desktop. Follow-ups filed: su-zcsn (examples empty under docusaurus serve), note on su-3y87 (AspectRatio demo unreadable in dark).

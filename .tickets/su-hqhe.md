---
id: su-hqhe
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
# Docs: every example shows its code, as Mantine's demo panel does

Under each live example, the code that renders it (the story's render), syntax highlighted, with a copy button and Expand code for long ones, as mantine.dev's Demo panel does. Generated from the stories at build time, never hand copied. Reference: Mantine's docs site in ~/tmp/investigations/sth-ui/source/mantine/apps/mantine.dev (pages under src/pages, site components under src/components) and its demos in packages/@docs/demos (read only).

## Acceptance Criteria

Every Example on every page shows its code under the frame, the same code the story runs; copy and expand work; screenshots at desktop and phone next to mantine.dev's Button page.


## Notes

**2026-11-03T22:37:59Z**

Proof. Checks: moon docs:typecheck (now runs props + examples; examples fails if any Example's story has no extracted code), docs:lint, docs:format green; 153 stories extracted, every embedded story resolved. Real behaviour in Chrome: Button page first example shows its code; the copy button put that exact code on the clipboard; AppShell's long example starts collapsed with a fade and Expand code, which opens it in full and turns into Collapse code (aria-expanded true); phone width scrolls long lines; dark mode uses the dark Prism theme on the panel colour. Screenshots in ~/tmp/ralph/su-j2e8/su-hqhe: ours-button-usage, ours-appshell-collapsed, ours-appshell-expanded, phone-light, phone-dark, mantine-button. Difference left for su-3y87 (noted there): Mantine's code reads like app code; ours shows the story harness (story, Kit, log).

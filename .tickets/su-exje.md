---
id: su-exje
status: closed
deps: []
links: []
created: 2026-11-03T22:08:42Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [icons]
---
# Icons for examples and apps: Phosphor as Foldkit SVG

Mantine's demos use Phosphor icons. Provide them as Foldkit views (size, weight, colour from currentColor) in a package the apps can use too, generated from the Phosphor SVGs, tree shakeable. Phosphor is MIT; keep its notice.

## Acceptance Criteria

@sth-ui/icons exports every Phosphor icon as a Foldkit view; stories show a grid of them; NOTICE updated.


## Notes

**2026-11-03T22:53:29Z**

Proof. Checks: moon icons:check (typecheck, lint, format, test: 10 tests, 100% coverage of Icon.ts and tools/svg.ts, including one that every Phosphor icon has a module), core typecheck/lint/format, core:test-components 156 passed at 100% (3 new icon stories), docs typecheck/lint/format; regenerating gives no diff. Real behaviour in Chrome: the docs Icons page's gallery renders 12 labelled icons (role img by name, data-icon=house), the weights row shows the duotone heart with 2 paths and fill with 1, sizes 16px and 3rem (48px), a filled gold star, and an icon taking its text's grape colour at 1em; light, dark and phone. Fixed on the way: Icons counted as Components in the section tabs. Screenshots in ~/tmp/ralph/su-j2e8/su-exje: ours-icons-desktop, ours-icons-phone, ours-icons-dark. NOTICE has Phosphor's MIT licence.

---
id: su-cmcf
status: closed
deps: [su-rksd]
links: []
created: 2026-11-03T05:39:53Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, layout]
---
# AppShell resizing

Mantine's AppShell resize controller (useAppShellResize, AppShell.ResizeHandle): drag and keyboard resizing of navbar, aside, header and footer with min/max sizes. In Foldkit this needs a Model, Message, init and update the app holds, plus pointer and key handling, so it was split from AppShell (su-rksd), which ships every other prop. Source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/AppShell (AppShellResizeHandle, use-app-shell-resize, use-resizing).

## Acceptance Criteria

Resize handles per section with Mantine's props, sizes fed back into AppShell's layout, keyboard and pointer resizing with min/max, stories with play functions, docs section, checks green with 100% coverage.


## Notes

**2026-11-05T21:30:31Z**

Built: AppShellResize model (min/max/collapseThreshold/label, initialSizes, Resized/ResizeEnded/CollapseChanged), subscriptions for the drag, separator handles with pointer, keyboard, Escape and double-click reset; sizes feed the per-breakpoint layout vars; docs layout/app-shell.mdx Resizing.

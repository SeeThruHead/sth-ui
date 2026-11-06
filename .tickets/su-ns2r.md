---
id: su-ns2r
status: open
deps: []
links: []
created: 2026-11-06T14:23:35Z
type: bug
priority: 2
assignee: Shane Keulen
---
# FloatingWindow's Dragging story sometimes reads the viewport width as 0

In a full core:test-components run on STHDEV, FloatingWindow.stories.ts > Dragging failed with 'expected +0 to be 1200'. The file passes on its own (3 of 3). Likely the story measures the viewport before the page has its size; it should wait for what a person sees before asserting.


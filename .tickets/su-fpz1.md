---
id: su-fpz1
status: closed
deps: [su-mrcn, su-m6hw]
links: []
created: 2026-11-03T03:51:15Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [hooks]
---
# useSplitter

Port Mantine's useSplitter (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-splitter) as the resize logic behind Splitter: pure sizes plus a Mount for dragging. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:44:25Z**

The logic already lived in core behind its component (Pagination's model, core/hooks/mask.ts, core/hooks/splitter.ts, each with example tests). The hooks package re-exports it (pagination also gains Mantine's next/previous/first/last steps) and adds property tests: pagination always shows the active page and, with boundaries, the first and last in order with no adjacent dots (boundaries 0 drops them, as Mantine does); a mask formats digits and reads them back; moving a splitter handle keeps the total and every pane in its limits. Docs page embedding the component's Usage story.

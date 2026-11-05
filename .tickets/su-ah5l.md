---
id: su-ah5l
status: closed
deps: [su-mrcn, su-m6hw]
links: []
created: 2026-11-03T03:51:14Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [hooks]
---
# useMove

Port Mantine's useMove (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-move) as a Mount streaming 0..1 pointer positions while dragging (sliders, colour picker). Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:52:42Z**

Ported on a shared scrub stream (element press, page moves, release; preventDefault while the event fires; tested on EventTargets) with pure position and angle maths (Mantine's step rounding without its dead branch, property-tested), as a Mount in mounts.ts with a demo, drag stories and docs page.

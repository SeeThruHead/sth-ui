---
id: su-tspo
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
# useIntersection and useInViewport

Port Mantine's useIntersection and useInViewport (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-intersection) as a Mount streaming IntersectionObserver entries. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:49:14Z**

Ported as described on its docs page: pure logic in the logic suite where there is any (headroom progress and pin/release/fix events traced against Mantine's code, storage reading), Streams in browser.ts, Commands in commands.ts and Mounts in mounts.ts, covered by the demo's stories at 100%.

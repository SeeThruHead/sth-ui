---
id: su-tspo
status: open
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


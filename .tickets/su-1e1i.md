---
id: su-1e1i
status: open
deps: [su-mrcn, su-m6hw]
links: []
created: 2026-11-03T03:51:15Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [hooks]
---
# useMutationObserver

Port Mantine's useMutationObserver (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-mutation-observer) as a Mount streaming DOM mutations. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


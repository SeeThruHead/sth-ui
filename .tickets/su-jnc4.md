---
id: su-jnc4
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
# useFullscreen

Port Mantine's useFullscreen (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-fullscreen) as Commands to enter and leave fullscreen and a Subscription to its state. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


---
id: su-qsv6
status: open
deps: [su-mrcn, su-m6hw]
links: []
created: 2026-11-03T03:51:16Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [hooks]
---
# useOs

Port Mantine's useOs (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-os) as pure OS detection from the user agent. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


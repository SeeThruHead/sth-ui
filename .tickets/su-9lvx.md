---
id: su-9lvx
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
# useHash

Port Mantine's useHash (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-hash) as a Subscription to the location hash and a Command to set it. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


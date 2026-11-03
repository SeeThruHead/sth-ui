---
id: su-t2n2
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
# useLocalStorage and useSessionStorage

Port Mantine's useLocalStorage and useSessionStorage (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-local-storage) as Commands to read and write storage with a Schema, and a Subscription to changes from other tabs. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


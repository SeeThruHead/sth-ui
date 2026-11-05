---
id: su-3xs1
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
# useQueue

Port Mantine's useQueue (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-queue) as pure bounded queue (notifications). Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:13:55Z**

Ported as makeQueue, addToQueue, updateQueue and cleanQueue over { state, queue } with the limit passed in; property tests that state never exceeds the limit, order is kept and waiting items only exist when state is full; demo, stories and docs page.

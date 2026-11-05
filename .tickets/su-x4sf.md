---
id: su-x4sf
status: closed
deps: [su-mrcn, su-m6hw]
links: []
created: 2026-11-03T03:51:16Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [hooks]
---
# useIdle

Port Mantine's useIdle (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-idle) as a Subscription that reports idle and active. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:23:00Z**

Ported as idleChanges(target, timeout, { events }) / idle(timeout): true after timeout without activity, false on any of Mantine's default events, deduplicated; tested with the TestClock; demo with Moving story; docs page.

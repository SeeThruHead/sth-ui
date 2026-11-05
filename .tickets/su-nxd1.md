---
id: su-nxd1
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
# useColorScheme

Port Mantine's useColorScheme (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-color-scheme) as a Subscription to prefers-color-scheme. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:23:00Z**

Ported as colorSchemeChanges(list) / colorScheme over (prefers-color-scheme: dark), dark or light; tests; demo, story and docs page.

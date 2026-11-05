---
id: su-qsv6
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
# useOs

Port Mantine's useOs (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-os) as pure OS detection from the user agent. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:07:30Z**

Ported as osOf(userAgent, touch) (Mantine's patterns and order, touch Macs as iOS; tests for every OS) and detectOs, a Command sending DetectedOs { os } with the Os schema. Story harness gained initCommands so demos can run a Command at start. Docs page.

---
id: su-f50p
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
# useDocumentVisibility

Port Mantine's useDocumentVisibility (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-document-visibility) as a Subscription to visibility changes. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:28:45Z**

Ported with the pattern in the docs page: pure logic in its own module (logic tests at 100%), browser Streams in browser.ts and Commands in commands.ts (covered by the demo's stories), a demo app and a docs page with a Differences section.

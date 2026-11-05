---
id: su-37qg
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
# useStateHistory

Port Mantine's useStateHistory (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-state-history) as pure undo and redo history. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:13:55Z**

Ported as stateHistory, setHistory, backHistory, forwardHistory and currentOf over { history, current }; property tests that current stays within the history and back then forward returns; demo, stories and docs page.

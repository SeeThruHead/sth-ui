---
id: su-83my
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
# useClickOutside

Port Mantine's useClickOutside (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-click-outside) as a Mount that reports clicks outside an element as a Message. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:05:37Z**

Ported as clickOutside(options), a Mount sending ClickedOutside { event } for document events outside the element: events (mousedown, touchstart), nodes as selectors (outside all, never while one is missing), capture; targets detached during the event and not the html element are ignored as in Mantine. enabled is replaced by leaving the Mount out (changing a Mount's args tears it down without rerunning it). Stories cover the element, nodes, detached targets, the html target and disabling; docs page.

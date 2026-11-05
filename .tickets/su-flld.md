---
id: su-flld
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
# useWindowEvent and useEventListener

Port Mantine's useWindowEvent and useEventListener (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-window-event) as a Subscription to any window event. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:23:00Z**

Ported as eventsOf(target, type, options) / windowEvent(type, options) Streams for Subscriptions, and an eventListener(type, { capture }) Mount sending Heard { type } for one element. Logic test on an EventTarget; demo with a window keydown subscription and a button click Mount; docs page.

---
id: su-gqeu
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
# useHotkeys

Port Mantine's useHotkeys (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-hotkeys) as a Subscription turning key combinations into Messages, with getHotkeyHandler for inputs. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:41:15Z**

Ported as described on its docs page: pure logic tested in the logic suite where there is any (hotkey parsing and matching with the ignore rules and preventDefault, the long press state machine and timers under the TestClock), Streams in browser.ts, Commands in commands.ts and element Mounts in mounts.ts, covered by the demo's stories at 100% (fullscreen and the eye dropper stubbed where headless Chrome refuses them).

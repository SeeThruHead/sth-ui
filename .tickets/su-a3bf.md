---
id: su-a3bf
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
# useDrag

Port Mantine's useDrag (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-drag) as a Mount streaming drag deltas. Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T14:56:16Z**

Ported Mantine's useDrag as a pure step (dragStep) over pointer inputs: threshold (number or per axis), axis x/y/lock with axisThreshold, taps with filterTaps/tapThreshold, velocity with Mantine's 100ms decay on release, cancel, ignoring other buttons, pointers and a second press; tests ported from Mantine's suite plus a movement property; dragOn stream on EventTargets; drag Mount turning off text selection while active; demo, story and docs page. The handler's cancel() has no Foldkit equivalent (noted).

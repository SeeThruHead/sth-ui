---
id: su-dbq0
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
# useFloatingWindow

Port Mantine's useFloatingWindow (~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/hooks/src/use-floating-window) as a draggable floating window as a Mount (FloatingWindow). Same options and defaults where they apply.

## Acceptance Criteria

Tested to 100% (pure logic with property tests where it has laws; DOM pieces through a story with a play function); documented on the docs site.


## Notes

**2026-11-05T15:05:57Z**

Done as described on its docs page. Where core already had the logic behind a component (FocusTrap's Mount, now exported as focusTrapAttributes; TableOfContents' scroll spy, now exported as scrollSpy; Scroller's and FloatingWindow's tested models) the hooks package exposes it. New pieces: roving index as pure key handling (Mantine's cases plus an always-lands-on-an-enabled-item property) and a container Mount; scroll-into-view as pure easing and alignment maths (property-tested) and a frame-by-frame Command that a wheel or touch cancels; file dialog, focus remember/return as Commands; collapse as pure grid styles. Stories cover every branch at 100%.

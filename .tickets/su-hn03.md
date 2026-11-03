---
id: su-hn03
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Drawer

Display overlay area at any side of the screen. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Drawer. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T07:04:34Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (140 stories, 100% coverage). Drawer ports position (left default, right, top, bottom, each with Mantine's slide transition), size (xs-xl, px, CSS), offset, radius (default 0) and every ModalBase option (title, close button, overlay, Escape, click outside, focus trap and return, scroll lock, portal, keepMounted, transitionProps, padding, shadow, zIndex) with the Styles API parts. Modal and Drawer now share ModalBase (state, messages, lifecycle Mount, view) as in Mantine; Modal keeps its size/centered/fullScreen/offsets layout and its stories still pass.
2) Real behaviour: left 440px full height at 0,0 with square corners; right xs 320px against the right edge; top 200px tall, 8px from the edges, full width minus offsets, 8px radius; bottom 30% tall, 16px from the bottom; opening moves focus inside, Escape closes and returns focus to the opener.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-hn03/left.png, top-dark.png, right-phone.png.

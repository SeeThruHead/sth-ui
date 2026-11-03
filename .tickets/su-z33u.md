---
id: su-z33u
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, layout]
---
# Container

Center content with padding and max-width. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Container. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:15:19Z**

Proof.
1) Checks: moon core:check and docs:check green (60 stories, 100% coverage). Container ports size (xs-xl, px, CSS), fluid, strategy block/grid; grid places children in the middle column through cells and breakout(children, { row }) for full-width rows whose content lines up (StyleX has no child selectors).
2) Real behaviour, at 1440 wide: default 960px including padding, xs 540, 400, 30rem = 480, fluid = parent width, grid main 500px, breakout row parent-wide with 500px content and its own background. Found and fixed: widths included padding because Mantine's global border-box isn't shipped; every element sx styles is now border-box (Box w+p asserted at 240 total), recorded in docs/architecture.md.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-z33u/sizes.png, grid-breakout.png, grid-breakout-phone.png.

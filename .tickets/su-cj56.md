---
id: su-cj56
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
# Group

Compose elements and components in a horizontal flex container. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Group. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:02:14Z**

Proof.
1) Checks: moon core:check and docs:check green (50 stories, 100% coverage). Group ports gap (theme size or px, default md), align, justify, wrap, grow and preventGrowOverflow; spacing resolver shared with style props. Grow uses a per-child grid cell (StyleX allows no child selectors), documented on the page.
2) Real behaviour: stories assert flex, 16px default gap, xs=10px and 4px gaps, justify space-between/flex-end, nowrap, equal grow cells with the button filling its cell, uncapped cells with preventGrowOverflow false. Looking at the docs page found two bugs, fixed: grow cells widened but buttons did not fill them (cell now a grid), and the story overflowed at phone width (fixed width -> max width).
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-cj56/positions.png, grow.png, grow-dark-phone.png.

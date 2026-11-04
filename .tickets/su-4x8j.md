---
id: su-4x8j
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, miscellaneous]
---
# Marquee

Create continuous scrolling animation for content. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Marquee. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T11:09:09Z**

Marquee built on StyleX keyframes with Mantine's travel (minus one copy plus one gap per cycle, from the repeat and gap variables): repeat (4), duration (100000ms), gap (md), orientation horizontal/vertical, reverse, pauseOnHover (when.ancestor hover on the root marker), fadeEdges with fadeEdgeSize (5%) and fadeEdgeColor as ::before/::after gradients, Styles API root/content/group; repeated copies are aria-hidden so screen readers read the items once. Proof on STHDEV: Marquee stories 5/5 three runs (Usage: four groups, gap 20px, 100s animation actually moving, 5% fade; PauseOnHover: the paused-while-hovered rule exists for the content; Vertical 300px column; MultipleRows reverse; FadeEdges 15%, colour, none); a Playwright check with a real mouse on the built docs read running, paused while hovered, running after (storybook's userEvent cannot trigger CSS :hover); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-4x8j: ours-usage next to mantine-usage (library badges in place of Mantine's logo), ours-fade-edges, ours-phone.

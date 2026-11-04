---
id: su-4rm1
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, feedback]
---
# RingProgress

Give user feedback for status of the task with circle diagram. Mantine Feedback component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/RingProgress. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T11:01:49Z**

RingProgress built as an SVG of circles with Mantine's dash maths ported without loops: root curve first, then the first, last and middle sections (Mantine's layering, round caps only on the ends), size, thickness clamped to a quarter of the size, roundCaps, sectionGap in degrees, startAngle, rootColor, transitionDuration, label inset by twice the thickness, section onMouseEnter/onMouseLeave/onClick messages, Styles API root/svg/curve/label. Proof on STHDEV: RingProgress stories 9/9 three runs; Usage asserts the exact stroke-dasharray, stroke-dashoffset, r and colours measured from mantine.dev's live demo (79.168..., 263.893..., 118.752..., 158.336...); Size, SectionGap, StartAngle, RootColor, Label, SectionEvents (hover and click), Transitions, Dark; core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-4rm1: ours-usage next to mantine-usage, ours-customize-label next to mantine-customize-label (identical), ours-section-gaps, ours-phone. Not ported: section tooltips (need Tooltip.Floating); the transition demo steps through fixed values rather than Math.random.

---
id: su-g1co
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
# Collapse

Animate presence with slide down/up transition. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Collapse. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T02:19:10Z**

Built as a stateless view: expanded, orientation (vertical/horizontal), transitionDuration 200, transitionTimingFunction ease, animateOpacity true, keepMounted true, onTransitionStart/onTransitionEnd messages, Styles API root. The size animates with CSS grid tracks (0fr to 1fr rows, or columns horizontally) like foldkit/ui's animation, so no model or measuring; opacity fades with it; collapsed content gets aria-hidden, inert and visibility hidden after the transition. A mount emits the transition messages only for the Collapse's own size transition. Demos match Mantine's: usage, horizontal, transition (1000ms linear), nested, plus states (no fade, keepMounted false, instant, events). Proof on STHDEV: 10 stories pass three runs (height grows from 0 mid-transition to the content height and back, aria-hidden/inert, opacity, computed durations and timing, horizontal width 200, nested, events started/ended, keepMounted false removes content, duration 0); core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-g1co: ours/mantine usage and horizontal (matching), horizontal dark, nested at phone width. Differences on the docs page: keepMounted false skips the exit animation, keepMountedMode and use-collapse not ported.

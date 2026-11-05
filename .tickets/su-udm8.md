---
id: su-udm8
status: closed
deps: [su-h3dq, su-m6hw, su-9xq3]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# HueSlider

Slider component for selecting hue channel in color pickers (0 – 360 degrees). Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/HueSlider. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T05:19:56Z**

Built on the shared ColorSlider with AlphaSlider (see su-ks2z): 0 to 360 rounded to whole degrees, rainbow gradient, thumb filled with hsl(value, 100%, 50%), data-hue. Stories 2/2 three runs (aria, gradient, thumb colour, picking by pointer, arrow keys); core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-udm8: ours/mantine usage (same). Fixed on the way: the docs page first embedded the alpha story.

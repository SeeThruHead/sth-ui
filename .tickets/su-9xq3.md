---
id: su-9xq3
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# ColorSwatch

Displays color. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/ColorSwatch. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T23:25:43Z**

ColorSwatch built to Mantine's CSS: 28px circle by default, size (number to rem or any CSS value) and radius, four layers as named parts (alphaOverlay checkerboard in gray.3/white or dark.4/dark.7, shadowOverlay with withShadow, colorOverlay, childrenOverlay), polymorphic component (button gets type=button and a pointer), onClick and children. color takes any CSS color or a theme shade like orange.5. A labelled non-button swatch gets role=img. Proof on STHDEV: ColorSwatch stories 6/6 three runs (Usage layer checks and colors, Shadow, Component, Toggling the check, States incl. square radius, span and unlabelled, Dark checkerboard); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-9xq3: ours-usage next to mantine-usage, ours-zoom (3x: checkerboard under the translucent pink, inner shadow), ours-states-dark, ours/mantine withshadow, ours-phone.

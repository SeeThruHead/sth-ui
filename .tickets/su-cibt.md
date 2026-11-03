---
id: su-cibt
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
# Overlay

Overlays parent element with div element with any color and opacity. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Overlay. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:34:47Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (116 stories, 100% coverage). Overlay ports backgroundOpacity, color (any CSS or theme colour, mixed with transparent instead of Mantine's runtime rgba), blur, gradient, zIndex (default the theme's modal layer), radius, center, fixed, component, children, onClick (Message), data-center/data-fixed, Styles API root. -webkit-backdrop-filter is not set (Foldkit rejects it; current browsers take the unprefixed property).
2) Real behaviour: default rgba(0,0,0,0.6) absolute at z-index 200 covering a 120px card; white tint at 0.85; gradient; blur(3px) with 8px radius and z-index 5; centred button at the overlay's middle; fixed overlay covers the window and a real click hides it.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-cibt/usage.png, centered-dark.png.

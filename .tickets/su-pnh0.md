---
id: su-pnh0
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
# Scroller

Horizontal scroll container with navigation controls. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Scroller. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T07:20:24Z**

Built: scroll state in the model (canScrollStart/End from a container mount on scroll and resize, RTL-aware), controls that scroll by scrollAmount (smooth, mirrored in RTL), hidden controls with data-hidden and tabindex -1, showStart/EndControl, controlSize (number or CSS length), edgeGradientColor, custom icons, labels; mouse drag scrolling (draggable default true) with the click that ends a drag swallowed synchronously, matching use-scroller's leave/re-enter cases. Model logic tests at 100%; stories 12/12 at 100% (controls, amount, drag + swallowed click, leave/re-enter, sizes, icons, states, RTL, dark). Screenshots ~/tmp/ralph/su-j2e8/su-pnh0: ours/mantine usage (same), dark.

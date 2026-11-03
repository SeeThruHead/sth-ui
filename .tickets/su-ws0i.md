---
id: su-ws0i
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
# LoadingOverlay

An overlay with centered loader. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/LoadingOverlay. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T07:09:11Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (144 stories, 100% coverage). LoadingOverlay ports visible, transitionProps (default fade 0ms) with an optional Transition.Model for a real fade, loaderProps, overlayProps (default 0.75 opacity), zIndex (default the overlay layer, 400; loader one above), Styles API root/loader/overlay. The layer is one light-dark colour (white / dark-5) where Mantine renders two overlays. Also fixed a flaky Splitter story (a key press before the splitter measured itself was ignored by design; the step now retries).
2) Real behaviour: covers its parent exactly at z-index 400 with white at 0.75; dark-5 at 0.75 in dark; toggled on with a pink bars loader named Saving, z-index 1000/1001, blur and a custom overlay style, toggled off; fades with a model at 150ms and disappears after. Hit test: the Save button under it cannot be clicked.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-ws0i/light.png, dark.png.

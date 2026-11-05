---
id: su-ks2z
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
# AlphaSlider

Slider component for selecting alpha channel in color pickers (0 – 1). Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/AlphaSlider. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T05:19:56Z**

Built with HueSlider on a shared port of Mantine's ColorSlider (AlphaSlider/colorSlider.ts and model.ts): role slider with aria-valuenow/max/min, focusable, sizes xs to xl (thumb 8 to 22px), pointer drag via the document drag subscription, Arrow Left/Right by 5%, out messages Changed, ChangeEnded, ScrubStarted, ScrubEnded, parts slider/sliderOverlay/thumb, data-alpha. Alpha rounds to two decimals over a checkerboard fading into color. Model logic tests 3/3 at 100%; AlphaSlider stories 4/4 three runs (aria, overlays, thumb position, drag with scrub events, sizes, focusable false, keyboard and focus ring, dark checkers); core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-ks2z: ours/mantine usage (same), dark.

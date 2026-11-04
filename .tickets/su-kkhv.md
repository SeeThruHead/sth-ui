---
id: su-kkhv
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# SegmentedControl

A linear set of two or more segments. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/SegmentedControl. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T08:15:09Z**

SegmentedControl built on @foldkit/ui's radio group (Model/init/update, Selected out message, roving tab stop, the orientation's arrow keys): data as strings or {value,label,disabled}, sizes xs to xl, radius, color, autoContrast, fullWidth, vertical, withItemsBorders (separators hidden next to the chosen segment), transitionDuration/TimingFunction, readOnly, disabled control or options, name. The indicator is a real element placed with CSS anchor positioning on the chosen segment, so it slides with a transition and nothing is measured (Sliding story catches it mid-move). Default choice is the first enabled item, as Mantine (found comparing the Disabled screenshots). Theme fix: customAccent never set accent.contrast, so autoContrast with a shade or CSS colour kept white text; palette values are var() references at runtime, so contrast is now computed in CSS: oklch(from <colour> round(1.063 - l) 0 0), black above oklch lightness 0.563 (Mantine's 0.179 luminance) and white below. Proof on STHDEV: SegmentedControl stories 15/15 three runs; core:check and docs:check green at 100% (the full suite also covers every other component using customAccent). Screenshots ~/tmp/ralph/su-j2e8/su-kkhv: ours-disabled next to mantine-disabled (same; Code chosen), ours-react-node-as-label, ours-top, ours-phone.

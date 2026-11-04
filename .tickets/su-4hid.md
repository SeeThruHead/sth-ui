---
id: su-4hid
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
# Kbd

Display keyboard key. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Kbd. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T10:46:02Z**

Kbd built on a kbd element to Mantine's measurements (from mantine.dev: 12px bold mono, padding 0.12em 0.45em = 1.44px 5.4px, gray-0 background, gray-7 text, gray-3 border 1px with a 3px bottom, radius sm 4px; dark-6/dark-0/dark-4 in dark): size xs to xl or a number, Styles API root. Proof on STHDEV: Kbd stories 3/3 three runs (Usage with every measured value, Sizes 10/12/14/16/20/24px, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-4hid: ours-usage next to mantine-usage (same keys), ours-size, ours-phone.

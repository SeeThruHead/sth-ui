---
id: su-4jx2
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
# Spoiler

Hide long sections of content under a spoiler. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Spoiler. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T10:53:24Z**

Spoiler built with a small Model (expanded, measured content height from a ResizeObserver mount, as Splitter measures): cuts content at maxHeight (100 by default) and shows an Anchor button control only when the content is taller, 24px below with the root's 24px bottom margin, opening to the measured height with a max-height transition (transitionDuration, 0 for none), hideLabel null removes the control once open, showAriaLabel/hideAriaLabel, aria-expanded and aria-controls on the region, init expanded, ExpandedChanged out message, Styles API root/content/control. Proof on STHDEV: Spoiler stories 4/4 three runs (Usage, Expanding and collapsing, Transitions at 0s, States: hideLabel null, starts open, short content without a control); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-4jx2: ours-usage next to mantine-usage (same cut-off and Show more), ours-phone.

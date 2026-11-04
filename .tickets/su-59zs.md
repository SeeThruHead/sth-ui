---
id: su-59zs
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, typography]
---
# Blockquote

Blockquote with optional cite. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Blockquote. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T11:32:20Z**

Blockquote built on a blockquote element to Mantine's measurements (from mantine.dev: padding 32px 38px, 3px start border in the colour, background the colour at 7% (6% in dark), end corners rounded, 38px icon circle in the body colour offset by half its size, cite 85% at 0.6 opacity 16px below): color, iconSize (48), radius, textWrap, icon, cite, Styles API root/icon/cite. Proof on STHDEV: Blockquote stories 4/4 three runs (Usage with every measured value, TextWrap wrap and balance, Plain without icon or cite, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-59zs: ours-usage next to mantine-usage (same quote, icon and cite), ours-text-wrap, ours-phone.

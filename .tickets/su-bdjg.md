---
id: su-bdjg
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
# Code

Inline and block code. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Code. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T23:33:38Z**

Code built to Mantine's measurements: inline code in the monospace font, 12px, 2px 5px padding, 4px radius, gray.0 (dark.6 in dark) background, line height 1.55, dir=ltr; block renders pre with 10px padding, data-block and overflow auto; color sets the background from a theme color (blue.9) or any CSS color. Also steadied a FloatingWindow ResizeHandle story that checked height after waiting only for width. Proof on STHDEV: Code stories 4/4 three runs (Usage measurements, Block, Colors, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-bdjg: ours/mantine block-code and custom-color, ours-usage, ours-phone. Also: TreeSelect now waits on Tree (it reuses Tree's tree helpers).

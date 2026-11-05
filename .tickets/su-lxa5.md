---
id: su-lxa5
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, feedback]
---
# EmptyState

Display a placeholder for no data, empty results and first-run states. Mantine Feedback component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/EmptyState. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T06:12:23Z**

Built: icon/title/description/actions/children (Mantine's compound parts as props), titleOrder h1-h6, size xs-xl (indicator, gap, title and description font sizes), align center/left/right, variant filled/light with color, withIndicatorBackground; parts root/body/indicator/title/description/actions; data-align, data-variant, data-with-background. Stories 8/8 three runs (geometry and colours vs Mantine's CSS, Mantine 9 light shades, dark). core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-lxa5: ours/mantine usage (same), variants, dark.

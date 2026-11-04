---
id: su-khje
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [core, navigation]
---
# Tabs

Switch between different views. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Tabs. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T00:03:16Z**

Proof. Checks: core:check (231 stories, 100% coverage; keyboard logic unit tested in core:test-logic, 48 tests), docs typecheck/lint/format. Ported Mantine 9.7.4 Tabs with tabsList/tabsTab/tabsPanel as tagged children (any order, plain content passes through): variants default/outline/pills, color (Tabs and per tab), radius, orientation, placement, inverted, loop, activateTabWithKeyboard, allowTabDeactivation, keepMounted (Tabs and panel), autoContrast, list grow/justify, tab left/right sections and disabled, parts root/list/panel/tab/tabSection/tabLabel, Mantine's data attributes, ids <id>-tab-<value> / <id>-panel-<value> with aria-controls only when the panel exists. Measured mantine.dev in Chrome and match: Gallery tab 99.2x36, 10px/16px padding, 2px rgb(34,139,230) active border, 8px top radius, 2px rgb(222,226,230) list line, 10px icon gap, tabindex 0 on the active tab only. Mantine's ::before line and the outline tab's corner pixels are real aria-hidden spans. Arrow keys (direction and orientation aware, skip disabled, loop), Home and End run from a Mount on the tablist that follows its data attributes. Differences: always controlled (value + onChange from the model; id required since there's no useId); keepMountedMode is React's Activity and has no equivalent. Screenshots in ~/tmp/ralph/su-j2e8/su-khje: ours-top, ours-sections, ours-phone, mantine-top, mantine-sections. Filed su-m23l for an Image Contain timeout seen once under load.

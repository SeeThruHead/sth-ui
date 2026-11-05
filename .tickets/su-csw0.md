---
id: su-csw0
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
# DataList

Display label-value pairs as a description list. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/DataList. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T00:11:32Z**

DataList built to Mantine's CSS: a dl of dt/dd rows, 14px text at line height 1.45 (sm) by default, dimmed labels 120px wide, 10px between label and value, 12px between rows, withDivider (1px default-border lines with 12px above and below), vertical orientation (value under label, full-width labels), size xs to xl, gap from the spacing scale and labelWidth as a number (px) or CSS value. Rows are items data. Proof on STHDEV: DataList stories 5/5 three runs (Usage geometry and tags, Divider, Vertical, States for size/gap/labelWidth/rich value, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-csw0: ours/mantine with-divider, ours-vertical-orientation, ours-usage, ours-phone.

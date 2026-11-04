---
id: su-kvox
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:31Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# Textarea

Autosize or regular textarea. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Textarea. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T06:56:45Z**

Textarea built (InputBase as a multiline textarea; Input gained resize (--input-resize), autosize with minRows/maxRows through CSS field-sizing: content bounded by 1lh rows, the bottomSection part with data-with-bottom-section and data-no-overflow as Mantine). Proof on STHDEV: Textarea stories 11/11 three runs (Usage, Loading, Autosize at 4 and 2 rows, Growing to 7 rows and capped at 4, BottomSection height 4 rows + 28px, Counting, Resize, Error, Success, Disabled, Dark); Input stories 44/44; core:check and docs:check green, 100% coverage (dropped a rows prop no demo used; Mantine has none). Docs page follows Mantine's sections; screenshots ~/tmp/ralph/su-j2e8/su-kvox (ours-top, ours-bottom-section next to mantine-bottom-section: same height and counter placement, ours-autosize, ours-phone).

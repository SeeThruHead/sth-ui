---
id: su-4aov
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
# Timeline

Display list of events in chronological order. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Timeline. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T10:41:23Z**

Timeline built to Mantine's measurements (taken from mantine.dev: with bulletSize 24 and lineWidth 2, root, item and body each pad 13px so text starts 39px in, bullet at the root's edge, line 2px left of the item running 32px below it): items as data with title, children, bullet, opposite, alternate, color, radius, lineVariant, active and lineActive; active (and reverseActive) colours bullets and the line before them, bullets with content fill with the colour, align left/right, opposite content on a three-column grid with the line down the middle, alternate swapping sides, autoContrast icon colour, Styles API parts root/item/itemBullet/itemBody/itemTitle/itemContent/itemOpposite. Grid placement uses longhands (gridColumnStart), as the house rules require. Proof on STHDEV: Timeline stories 7/7 four runs (Usage measured against Mantine, LineAndBullet, Opposite, Alternate, Bullet, States right/reverseActive/autoContrast/manual item, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-4aov: ours-usage next to mantine-usage, ours-alternate-items next to mantine-alternate-items (same sides and lines), ours-opposite-content, ours-phone. Bullet demo uses an initials Avatar where Mantine has ThemeIcon (not ported yet).

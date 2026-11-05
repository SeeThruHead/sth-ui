---
id: su-cb2j
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, miscellaneous]
---
# Toolbar

Accessible toolbar with toggle groups and roving tabindex keyboard navigation. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Toolbar. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T00:06:10Z**

Toolbar built to Mantine's measurements: 44px bar (30px toggles at md, 6px padding, 12px gap, 8px radius, gray.4 border), toggles with Mantine's derived radius (2px), first/middle/last joins in groups (horizontal and vertical), sizes xs to xl, variant filled or light, color with autoContrast, radius, withBorder, orientation, loop. Parts come from a children function (Toggle, Group, ToggleGroup, Divider) so they share orientation and the Styles API; toggle groups take items as data, single (null when pressed again) or multiple, controlled. Roving tabindex as Mantine's hook: a mount keeps one tab stop among enabled toggles, moves it on focus, re-syncs on data-disabled changes, and handles arrows (rtl aware), Home and End with loop. Pure navigation and toggling in navigation.ts with logic tests 4/4. Proof on STHDEV: Toolbar stories 10/10 three runs (Usage measurements and roles, Toggling, Keyboard roving, ToggleGroup, Variants incl. vertical joins, AutoContrast, AutoWidth, Disabled skipping, States incl. plain toolbar, link without target, unlabelled, tab stop moving when the stop is disabled, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-cb2j: ours/mantine usage and disabled-state, ours-variants, ours-usage-dark, ours-phone.

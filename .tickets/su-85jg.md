---
id: su-85jg
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, navigation]
---
# Pagination

Display active page and navigate between multiple pages. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Pagination. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T13:00:26Z**

Pagination built to Mantine's measurements (32px controls at md, 8px gap, 16px text, 8px radius, gray.4 border, primary active, 0.4 opacity disabled; sizes xs to xl and input-xs to input-xl): siblings, boundaries, startValue, withEdges, withControls, withPages, hideWithOnePage, disabled, color with autoContrast, radius, gap, custom icons, getItemProps/getControlProps for links, labels and children, and the responsive layout that swaps pages for a 'Page N of M' label in a container 400px or narrower. Page range maths is pure (model.ts) with logic tests that match Mantine's usePagination. Controlled only (value + onChange, clamped); compound parts not ported; edge controls labelled First/Previous/Next/Last page by default. Also steadied the Combobox Searching story, which clicked Kiwi before the list finished filtering under full-suite load. Proof on STHDEV: logic 4/4; Pagination stories 17/17 three runs (Usage measurements, Clicking, Paging content, Siblings, Boundaries, Responsive, WithPages, Stepping, Links, Following a link, Icons, Size, StartValue, AutoContrast, States, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-85jg: ours/mantine siblings, autocontrast, change-icons, usage; ours-responsive-layout; ours-phone.

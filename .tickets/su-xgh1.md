---
id: su-xgh1
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:36Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, dates]
---
# Calendar

Base component for custom date pickers. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T15:30:38Z**

Ported as a Foldkit submodel: model.ts (levels clamped to min/maxLevel, paging by columnsToScroll, choosing years and months, Mantine's page keys: Ctrl/Cmd+Arrow for a year, with Shift for a decade, Y for the year level), keys.ts (Mantine's handleControlKeyDown as a pure function over the grid shape, skipping disabled/outside controls), levels.ts (header limits from min/maxDate and column dates), and Calendar.ts rendering numberOfColumns of Month, MonthsList or YearsList with CalendarHeader, label formats, aria labels, static and full width, plus a keyboard Mount. Logic at 100% with a property; stories cover navigation, keyboard and options at 100%.

---
id: su-knw2
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:37Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, schedule]
---
# DayView

Standalone schedule day view component. Mantine @mantine/schedule; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/schedule. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T19:36:02Z**

Layout ported in packages/schedule/src/dayLayout.ts: slot intervals and labels (clamped as Mantine does), overlap, all-day, multiday and time-range checks, vertical positions, current-time position, column layout with width expansion into free columns, cascade mode with overlap clusters, and the split into all-day, timed and background events. Tests follow Mantine's expected numbers. The view comes next.

**2026-11-05T19:44:22Z**

Part one built: header (previous, next, today, view tabs), slot labels and grid, all-day row, column and cascade layout, background events, current time line, business hours, static mode, labels and formats, Styles API parts; docs page apps/docs/docs/schedule/day-view.mdx. Still to do: drag and drop with placement rules, resizing, drag slot select, eventOverlapRaiseDelay hover raise.

**2026-11-05T19:53:49Z**

Part two built: drag and drop, resize and drag slot select as an interaction submodel (DayView/interaction.ts) with a pointer Mount, placement rules (placement.ts: preventEventOverlap, canDropEvent, canResizeEventTo), eventDragInterval, eventResizeInterval, eventOverlapRaiseDelay. Still to do: startScrollTime, all-day +N more, withInteractiveBackgroundEvents, renderEvent, getTimeSlotProps, control props, external drops, withAgenda.

**2026-11-05T20:07:07Z**

Done: every Mantine DayView prop, including renderEvent, getTimeSlotProps, control props, external drops and withAgenda.

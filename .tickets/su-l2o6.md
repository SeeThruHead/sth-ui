---
id: su-l2o6
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, dates]
---
# @sth-ui/dates package

Get started with @mantine/dates package. Mantine @mantine/dates; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dates. Port the package: workspace, Storybook stories, docs section.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T15:17:15Z**

Package set up (packages/dates, same tasks and 100% coverage as the others, Storybook port 6123, in the all-stories Storybook, docs tools, a Dates docs section, dagger CI). Foundation: date/date.ts does calendar arithmetic on YYYY-MM-DD strings with no Date (days from civil and back, add days/months/years with day clamping, weekdays, week edges, Mantine's month grid with consistentWeeks, ISO week numbers, month and year lists, min/max checks and clamping, dayjs-style formatting with Intl names), property-tested. Day, WeekdaysRow and Month ported with Mantine's data attributes and styles; 'today' is a prop since views cannot read the clock.

**2026-11-05T16:47:27Z**

Every Mantine dates component is ported: Day, WeekdaysRow, Month, PickerControl, CalendarHeader, MonthsList, YearsList, Calendar, MiniCalendar, DatePicker, MonthPicker, YearPicker, the three picker inputs, DateInput, TimeInput, TimeValue, TimePicker, TimeGrid, InlineDateTimePicker and DateTimePicker, each with a docs page. The package publishes as @sth-ui/dates.

---
id: su-9xw7
status: closed
deps: []
links: []
created: 2026-11-06T13:06:29Z
type: task
priority: 2
assignee: Shane Keulen
parent: su-adtu
---
# Story tests: dates (Calendar, DateInput, DateTimePicker, InlineDateTimePicker, picker, TimePicker)


## Notes

**2026-11-06T13:38:10Z**

Converted Calendar, DateInput, DateTimePicker, InlineDateTimePicker, TimePicker and the picker and picker input models. The pickers reuse core's popover steps from @sth-ui/core/testing/popover.ts; typing, clearing and arrow keys in TimePicker move focus, so those steps resolve its focus command.

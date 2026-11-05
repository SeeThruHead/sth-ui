---
id: su-e5a0
status: closed
deps: []
links: []
created: 2026-11-05T16:16:04Z
type: task
priority: 2
assignee: Shane Keulen
parent: su-j2e8
---
# Charts: the last x-axis label spills past a full-width chart

Found smoke-testing the first published canary: a LineChart filling a 900px page made the page 905px wide, because the grid svg is overflow: visible and the last tick label (and point) sit on the plot's right edge. recharts clips at the root svg. Decide between clipping like recharts or keeping labels inside the plot (preserveStartEnd shifting), and check every grid chart at full width.


## Notes

**2026-11-05T16:54:44Z**

Fixed the recharts way: the tick-measuring Mount now moves the first label right and the last label left until they sit inside the axis (recharts getTicksStart with preserveStartEnd), via the pure endShifts/shiftedSpans in grid.ts, and thins the ticks from the shifted positions. A LineChart story checks the end labels stay inside the axis.

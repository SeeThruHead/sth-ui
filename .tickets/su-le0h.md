---
id: su-le0h
status: closed
deps: []
links: []
created: 2026-11-06T13:06:29Z
type: task
priority: 2
assignee: Shane Keulen
parent: su-adtu
---
# Story tests: core sliders, colours and drag (AlphaSlider, AngleSlider, ColorInput, ColorPicker, RangeSlider, Slider, Splitter, ScrollArea, Scroller, FloatingWindow)


## Notes

**2026-11-06T13:28:59Z**

Converted AlphaSlider, AngleSlider, ColorInput, ColorPicker, RangeSlider, Slider, Splitter, ScrollArea, Scroller and FloatingWindow. RangeSlider, ScrollArea and Scroller described their focus or scroll as data that the component file turned into commands; their update in model.ts now returns the commands, defined in focus.ts or commands.ts so the browser suite covers their DOM work.

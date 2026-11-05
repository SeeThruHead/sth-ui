---
id: su-onen
status: closed
deps: []
links: []
created: 2026-11-04T07:57:04Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# Slider: domain, scale, restrictToMarks, startPointValue, inverted, onChangeEnd

Mantine Slider props not in the first port (su-jvtp): domain, scale, precision, restrictToMarks, startPointValue, inverted, onChangeEnd and labelTransitionProps; their demos (domain, scale, start point, inverted, restrict to marks, change end, hidden marks, custom slider). @foldkit/ui's slider fills from the minimum and has no change-end message, so inverted, start point and change end need either upstream support or a layer on top. Listed in inputs/slider.mdx's Differences section.


## Notes

**2026-11-05T10:50:45Z**

Built: Slider.updateWith(model, message, context) layered over foldkit's slider: domain clamp inside min/max, precision rounding, restrictToMarks (nearest mark when dragging, next mark in the key's direction), ChangeEnded out message after a released drag or a key press. View: scale for the label and aria-valuetext, startPointValue bar (horizontal and vertical) and filled marks between start and value; inverted kept. Logic tests 100%; Slider stories 19/19 at 100%. labelTransitionProps still open (noted in docs).

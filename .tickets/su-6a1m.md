---
id: su-6a1m
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# FloatingWindow

Draggable floating area. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/FloatingWindow. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T12:04:57Z**

FloatingWindow built as a Paper fixed on screen with Mantine's use-floating-window behaviour: drag from a pointerdown on the window (left button, dragHandleSelector / excludeDragHandleSelector, enabled) followed through a document subscription like Splitter's, clamped to the viewport with constrainOffset (or not, constrainToViewport false), axis lock, initialPosition from top/left/right/bottom placed once on mount, FloatingWindow.setPosition command (Mantine's setPositionRef), FloatingWindowResizeHandle resizing from the bottom right by pointer or arrow keys in steps of 10 within dimensions and the screen, out messages PositionChanged/DragStarted/DragEnded/SizeChanged/ResizeStarted/ResizeEnded, zIndex 400, withinPortal. Position, size and z-index go through StyleX variables so they merge with Paper's own style (an h.Style beside Paper's lost the position, and a raw style attribute crashed the app). The pure state and maths live in model.ts with logic tests, as Splitter's do. Proof on STHDEV: FloatingWindow stories 13/13 three runs (Usage, Dragging with viewport clamp and excluded buttons, DragHandle, Axis, Enabled, SetPosition incl. while hidden, ResizeHandle by pointer and keys within limits, States, plus the docs examples), model logic tests in the 54 passing; core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-6a1m: ours-dragged (moved 200px by a real mouse), ours-resize-dark, ours-usage next to mantine-usage (both start with the Show button), ours-phone.

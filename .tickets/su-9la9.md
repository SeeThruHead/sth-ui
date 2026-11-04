---
id: su-9la9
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
# ScrollArea

Area with custom scrollbars. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/ScrollArea. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T23:17:09Z**

ScrollArea built: native scrolling in a viewport with hidden browser scrollbars, and Mantine's thin scrollbars drawn over it (12px, padding size/5, rgba thumb 0.4 to 0.5 on scrollbar hover, gray.0/dark.8 track on hover, 18px minimum thumb, corner that shows when a scrollbar is hovered). Thumb size and position come from CSS variables (ratio and progress), so no layout measuring per frame. Model in model.ts (logic tests 7/7, 100%): types hover/scroll/auto/always/never with scrollHideDelay (generation-guarded hide timer), Mantine's thumb maths for dragging (scrollFromPointer) and track clicks, wheel over a scrollbar within bounds, ScrollPositionChanged plus Top/Bottom/Left/RightReached (edges updated only on scroll, as Mantine), OverflowChanged (not on first render, as Mantine). View: scrollbars x/y/xy/false, offsetScrollbars true/x/y/present, verticalScrollbarPosition left/right, overscrollBehavior per axis, scrollbarSize number or string, startScrollPosition, ScrollArea.scrollTo command, ScrollAreaAutosize (root flex column, viewport shrinks to mah). Shared document drag stream moved to src/hooks/drag.ts (RangeSlider uses it too) and added to component coverage. Fixed along the way: RangeSlider and ScrollArea drag stories used separate userEvent calls, which lose the pressed button, so releases never fired; they now use one userEvent.setup() and wait for the drag to start. Proof on STHDEV: ScrollArea stories 21/21 three runs (Usage, Hovering with hide delay, Scrolling, DraggingThumb, Wheeling, Types, ScrollType, OffsetSize, Horizontal, Scrollbars, VerticalScrollbarPosition, ScrollPosition, Boundaries, ScrollTo/ScrollingTo, StartScrollPosition, Autosize, Growing, States, DraggingSideways, Dark); RangeSlider 27/27; core:check and docs:check green at 100%. Real behaviour checked in dev Storybook with Playwright (wheel on each type's scrollbar, scroll event order). Screenshots ~/tmp/ralph/su-j2e8/su-9la9: ours-hovered, ours-types-dark, ours/mantine horizontal-scrollbars and scrollarea-autosize, ours-scrollbar-type. Not ported: viewportRef/viewportProps (use scrollTo and out messages), scroll-into-view hook.

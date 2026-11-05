---
id: su-rpt8
status: closed
deps: []
links: []
created: 2026-11-04T00:20:22Z
type: bug
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, layout]
---
# AspectRatio: give each child the ratio, as Mantine does

Mantine's AspectRatio gives every direct child aspect-ratio and width 100%, and images and videos object-fit cover, so a bare img fills the box and an absolutely positioned child (an Overlay) takes no room. Ours wraps each child in its own ratio cell (StyleX can't style children without descendant selectors), so a bare img keeps its natural size and an Overlay child adds an empty cell below the picture. Found redoing the docs demos (su-3y87), which use ui.Image with h 100% and put the overlay inside one child for now. Decide how to match Mantine without descendant selectors (for example one shared cell that stacks children in a single grid area).

## Acceptance Criteria

Mantine's AspectRatio demos work with a bare img and with an Overlay as a second child; stories assert both.


## Notes

**2026-11-05T07:53:42Z**

AspectRatio now renders its children directly and a message-free mount gives every direct child (not style) aspect-ratio from the ratio variable and width 100%, and img/video object-fit cover, re-applied when children change (MutationObserver) - Mantine's '& > *' rule without a descendant selector. A bare img fills the box and an absolutely positioned Overlay sits on top without taking room; the Overlay usage demo is now Mantine's (bare img + Overlay as second child). Stories 6/6 at 100% (bare image + overlay, flex, embed, children added later, no style on <style>); Overlay stories 5/5. Docs updated. Screenshots ~/tmp/ralph/su-j2e8/su-rpt8.

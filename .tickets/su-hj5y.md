---
id: su-hj5y
status: closed
deps: []
links: []
created: 2026-11-03T22:44:38Z
type: bug
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core]
---
# Set Mantine's data attributes on the built components

The Styles API tab (su-tp4m) compares our data attributes with Mantine's. Missing: Button data-disabled, data-loading, data-block, data-with-left-section, data-with-right-section, data-position (section); Text and Anchor data-truncate, data-line-clamp, data-inline, data-inherit; Title data-order, data-line-clamp; Paper data-with-border; Group data-grow; Grid data-with-gap, data-with-col-vars; AppShell data-resizing, data-section, data-orientation, data-active (the last ones come with resizing, su-cmcf). AGENTS.md: same data attributes as Mantine.

## Acceptance Criteria

Every built component's Styles API tab shows no 'Mantine also sets' line except AppShell's resize attributes; stories assert the attributes by role.


## Notes

**2026-11-05T02:59:36Z**

Done. Compared every built component's data attributes with Mantine's data (47 missing across 22 components, more than the ticket listed) and added them: Button (disabled, loading on root and label, block, with-left/right-section, section position), Text and Anchor (truncate end/start, line-clamp, inline, inherit), Title (order, line-clamp), Paper (with-border), Group (grow), Grid (with-gap, with-col-vars), Checkbox (indeterminate), Combobox/MultiSelect/TreeSelect options (combobox-active, combobox-disabled; dropdown hidden when empty), FloatingIndicator (initialized), Popover and HoverCard (position: the requested one; data-placement keeps the flipped side, noted on their pages), Menu items (disabled), ScrollArea corner (hovered, from a new scrollbar hover flag in the model), SegmentedControl (with-items-borders, read-only), Slider (orientation, disabled on marks/bar, dragging on thumb, and the missing inverted prop with data-inverted, demo and docs section), Tree (hovered on node and label, from a hover field in the model). The docs tool now follows part-type unions (MultiSelect gains Combobox's parts and attributes, inputs gain the wrapper's) and reads setAttribute data attributes (Image's data-fallback). Only AppShell's resize attributes remain, as the ticket allows. Proof on STHDEV: affected stories 242/242 three runs, logic tests for Tree and ScrollArea models at 100%; core:check docs:check exit 0 at 100%; Styles API tabs of Button, Slider, Text, Grid, Tree, Combobox, Popover show no 'Mantine also sets' line, AppShell's does. Screenshots ~/tmp/ralph/su-j2e8/su-hj5y.

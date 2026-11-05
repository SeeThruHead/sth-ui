---
id: su-h3om
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# Accordion

Divide content into collapsible sections. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Accordion. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T02:37:11Z**

Built as Mantine's Accordion from part values (accordionItem, accordionControl, accordionPanel), controlled: value/onChange for one open item or multiple: true with a list. Props: variant default/contained/filled/separated, order h2-h6 (itemTitle), chevron (or null, or per control), chevronPosition, chevronSize, chevronIconSize, disableChevronRotation (data-rotate for custom rotation), disableCollapse, loop, transitionDuration (panel Collapse and chevron), radius, keepMounted (accordion or panel), unstyled, every named part's styles and attributes, AccordionChevron exported. Controls: icon, disabled, ariaLabel, own chevron, and wrap for composing (Mantine's side controls). Panels are Collapse with role region labelled by the control; keyboard as Mantine's (ArrowUp/Down with loop skipping disabled, Home/End) via Tabs' keyboard logic. Proof on STHDEV: 18 stories pass three runs (with Collapse 28/28): aria, h2-h6, chevron rotation and sizes, borders/radii/backgrounds of all four variants in light and dark, control height 49px like mantine.dev, keyboard, multiple, disableCollapse, disabled, side controls, unstyled, keepMounted; core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-h3om: ours/mantine change-chevron and with-icons, variants dark, label at phone width. Fixed on the way: rows were 6px short of Mantine's (label line height).

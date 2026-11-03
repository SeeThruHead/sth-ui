---
id: su-8xw6
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# Card

Card with sections. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Card. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T23:18:32Z**

Proof. Checks: core:check (188 stories, 100% coverage), docs typecheck/lint/format. Ported Mantine 9.7.4 Card and Card.Section: shadow, radius (default md), withBorder, padding (default md, via cardVars.padding), orientation vertical/horizontal, component; cardSection({ withBorder, inheritPadding, component, styles, style props }). Mantine positions sections with :first-child and & + &; StyleX has no such selectors, so the card places each section among its children (first, last, after a section) and sets data-first-section, data-last-section, data-orientation, data-with-border, data-inherit-padding. Stories by role and label: Mantine's Usage card (image flush with the top edge, 340-2px wide, button 340-2-40px), horizontal (cover flush left, border on its inline end only, inherited block padding), sections (bordered header without top border, middle image with -16px margins, footer with no bottom border flush with the card's bottom), as a link, padding xl / radius 0 / shadow md without border, dark (#2e2e2e, border #424242). Docs page follows mantine.dev's Card page. Screenshots in ~/tmp/ralph/su-j2e8/su-8xw6: ours-top, mantine-top, ours-sections, mantine-sections, ours-phone. Horizontal demo uses stats instead of RingProgress (not built yet).

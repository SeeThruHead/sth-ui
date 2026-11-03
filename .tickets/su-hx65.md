---
id: su-hx65
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, buttons]
---
# Button

Button component to render button or link. Mantine Buttons component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Button. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:27:27Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (111 stories, 100% coverage). Button was built in the foundation (variants, sizes incl. compact, radius, color incl. custom, gradient, justify, fullWidth, sections and order, loading with Loader, disabled, autoContrast, Styles API parts root/inner/section/label/loader, docs page). This pass adds the missing Button.Group and Button.GroupSection as ui.ButtonGroup (orientation, borderWidth, role group, data-orientation, part group) and ui.ButtonGroupSection (size, radius, color, variant, gradient, autoContrast, part groupSection). StyleX has no child selectors, so the group takes groupButton/groupSection items and passes each its position; joined borders share borderWidth halved through a variable.
2) Real behaviour: horizontal group corners square at the joins, 8px on the outside, buttons touching; vertical with borderWidth 2 has 1px joins; section 36px between buttons; a real click moves the counter 135 to 136 (and 137, back to 136 in the story); section variants, xl and compact sizes, radius, gradient and contrast render. Follow-up opened: auto contrast for custom colours (customAccent has no runtime contrast, same as Button).
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-hx65/with-section.png, vertical-dark.png, sections.png.

---
id: su-obkn
status: closed
deps: [su-wf50]
links: []
created: 2026-11-03T03:50:29Z
type: task
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [foundation]
---
# Styles API and component factory

Every component (StyleX form of Mantine's Styles API, see docs/architecture.md): StyleX styles per named part (styles prop), attributes per part, id on the root, unstyled, defaultProps and per-part styles from createUi({ components }), slot order where Mantine allows rearranging parts, and createUi binding every component to that configuration. Runtime values set StyleX variables through setVars. Source: core/src/core/styles-api, factory.


## Notes

**2026-11-03T04:12:53Z**

Styles API is StyleX styles per named part (styles prop and createUi component config), attributes per part, unstyled, defaultProps from createUi; no classNames/static classes/vars (documented in docs/architecture.md). Done for UnstyledButton, Loader, Button. Still to do: stories proving each piece, 100% component coverage.

**2026-11-03T04:26:49Z**

Proof.
1) Checks: core suites green, 27 browser stories, 100% statements/branches/functions/lines (bun run test:components; moon core:check below at commit).
2) Real behaviour: Storybook 6120, Theming/Styles API stories run in Storybook's own UI; Interactions panel PASS for Theme Then Props (6 steps) and Every Part (8 steps). EveryPart: styles on root/inner/label/section and attributes per part land on those elements. ThemeThenProps: createUi defaultProps (variant, order) and part styles apply, and a caller's per-part styles win over the theme's while non-conflicting theme styles stay. Unstyled: only the caller's styles remain.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-obkn/theming-styles-api--every-part-scheme_light-600.png, theming-styles-api--theme-then-props-scheme_light-600.png, theming-styles-api--unstyled-scheme_dark-390.png, interactions-theming-styles-api--theme-then-props.png.

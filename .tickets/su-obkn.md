---
id: su-obkn
status: open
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

Every component: static class per part (sth-Button-root), classNames, styles, vars and attributes per named part, className and style on the root, unstyled, data attributes (mod), defaultProps/classNames/styles/vars from theme.components, slot order where Mantine allows rearranging parts, and createUi(theme) binding every component to a theme. Source: core/src/core/styles-api, factory.


## Notes

**2026-11-03T04:12:53Z**

Styles API is StyleX styles per named part (styles prop and createUi component config), attributes per part, unstyled, defaultProps from createUi; no classNames/static classes/vars (documented in docs/architecture.md). Done for UnstyledButton, Loader, Button. Still to do: stories proving each piece, 100% component coverage.

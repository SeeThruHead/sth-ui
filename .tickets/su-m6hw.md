---
id: su-m6hw
status: closed
deps: [su-h3dq]
links: []
created: 2026-11-03T03:50:29Z
type: task
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [foundation]
---
# Docusaurus site

apps/docs, laid out like mantine.dev: theming and styling pages, a page per component with live examples from Storybook, its props generated from source, its Styles API parts and CSS variables, and a theming example.


## Notes

**2026-11-03T04:47:25Z**

Proof.
1) Checks: moon docs:check green (typecheck incl. generated props, lint of tools, format, full docusaurus build with onBrokenLinks throw); core suite 35 stories at 100%. Fixed on the way: Docusaurus SSR fails with 'require.resolveWeak is not a function' when the package is type module (removed); the navbar Storybook link needs pathname:// so the link checker treats it as a static file.
2) Real behaviour: built site served on 3220; drove the Button page with Playwright by role and name: the example's Theme/Scheme/Width radio groups switched the live story to Grape + dark (button background dark grape, radius 32px) and phone width; clicking Save inside the embed logged 'saved'. Found the docs showing a test's click ('saved, saved'); Usage now only checks what is on screen, clicking moved to a Clicking story, rule added to AGENTS.md; re-checked: no events on load.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-m6hw/getting-started.png, button-example-grape-dark.png, button-example-phone.png, button-props.png, status-page.png, theme-phone.png, button-usage-untouched.png.

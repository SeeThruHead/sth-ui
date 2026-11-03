---
id: su-zcsn
status: open
deps: []
links: []
created: 2026-11-03T22:33:03Z
type: bug
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [docs]
---
# Docs: examples load when the built site is served

docusaurus serve redirects /storybook/iframe.html?id=... to /storybook/iframe and drops the query, so every example in the built site is empty. The dev server is fine. Found in su-yz5c.

## Acceptance Criteria

bun run build then bun run serve: every example on the Getting started and Button pages renders its story; checked in Chrome.


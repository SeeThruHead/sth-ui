---
id: su-zcsn
status: closed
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


## Notes

**2026-11-05T08:56:28Z**

Fixed: docusaurus serve (serve-handler cleanUrls) redirected /storybook/iframe.html?id=... to /storybook/iframe and dropped the query. Production builds now load /storybook/iframe?id=... (served as iframe.html with the query intact); the dev server, which has no clean URLs, keeps iframe.html. Checked: bun run build, bun run serve, Chrome: Getting started 1/1 and Button 9/9 examples render (screenshots ~/tmp/ralph/su-j2e8/su-zcsn).

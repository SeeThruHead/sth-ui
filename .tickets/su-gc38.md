---
id: su-gc38
status: closed
deps: []
links: []
created: 2026-11-06T13:06:29Z
type: task
priority: 2
assignee: Shane Keulen
parent: su-adtu
---
# Story tests: code-highlight and hooks (CodeHighlight, JsonViewer, useQueue)


## Notes

**2026-11-06T13:42:42Z**

Converted CodeHighlight and JsonViewer. hooks/useQueue was a false match: its test calls the pure updateQueue helper, not an Elm update, so it stays a plain unit test.

---
id: su-97wj
status: closed
deps: []
links: []
created: 2026-11-06T13:06:29Z
type: task
priority: 2
assignee: Shane Keulen
parent: su-adtu
---
# Story tests: form (form, field)


## Notes

**2026-11-06T13:41:55Z**

Converted form and field. Their async validation commands are defined per call because each wraps the caller's validator, so the tests declare same-named definitions to resolve them (Story matches a definition by name), and test the validator's effect once directly.

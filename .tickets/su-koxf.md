---
id: su-koxf
status: open
deps: [su-cf3j, su-i8wu, su-fhzy]
links: []
created: 2026-11-04T00:30:06Z
type: task
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [docs]
---
# Docs: LoadingOverlay's Usage follows Mantine's form demo

Split from su-3y87. Mantine's LoadingOverlay Usage puts the overlay over a sign-up form (first and last name, email, password, confirm password, a checkbox) with a toggle button. Ours shows a faint 'Profile form' with a button, because TextInput, PasswordInput and Checkbox aren't built. Rebuild the demo with them once they are.

## Acceptance Criteria

Our LoadingOverlay Usage next to mantine.dev's shows the same form under the overlay.


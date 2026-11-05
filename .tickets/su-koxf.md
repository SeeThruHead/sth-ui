---
id: su-koxf
status: closed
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


## Notes

**2026-11-05T05:19:47Z**

LoadingOverlay's Usage now follows Mantine's demo: the AuthenticationForm (first and last name in a grow group, email with an at icon, password and confirm password with lock icons and working visibility toggles, the terms checkbox ticked) in a relative box under LoadingOverlay with zIndex 1000 and overlayProps radius sm, blur 2, and a centered Toggle overlay button; starts hidden like Mantine. Stories: Usage (static, form fields by role), TogglingOverlay (eye toggles, checkbox, overlay covers the box, z-index 1000, blur 2px, radius 4px, hides again), Dark. 6/6 three runs; core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-koxf: ours/mantine overlay over the form (same).

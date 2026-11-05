---
id: su-hs0g
status: closed
deps: []
links: []
created: 2026-11-05T12:14:43Z
type: bug
priority: 2
assignee: Shane Keulen
---
# Find the StyleX rule behind 'Invalid empty selector' in core's component tests

core:test-components logs '[vite] Internal server error: Invalid empty selector' from @stylexjs/unplugin's processCollectedRulesToCSS (lightningcss). Tests pass; some generated rule has an empty selector, so its CSS is dropped. In charts it came from defineVars({ color: "" }); core has no empty var defaults, so bisect by story file.


## Notes

**2026-11-05T21:36:54Z**

Cause: the dev CSS endpoint builds CSS from the rules collected so far; when a module using breakpoints.xs is transformed before breakpoints.stylex.ts, its media query keeps the unresolved var(--x...) placeholder and lightningcss rejects that one request. All rules combined compile cleanly (~/tmp/ralph/su-j2e8/stylex-bisect.mjs). Fix: core's Storybook preview (shared by every package) imports breakpoints.stylex.ts first; lint allows side-effect imports of *.stylex.ts. Full core check logged no error.

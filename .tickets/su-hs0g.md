---
id: su-hs0g
status: open
deps: []
links: []
created: 2026-11-05T12:14:43Z
type: bug
priority: 2
assignee: Shane Keulen
---
# Find the StyleX rule behind 'Invalid empty selector' in core's component tests

core:test-components logs '[vite] Internal server error: Invalid empty selector' from @stylexjs/unplugin's processCollectedRulesToCSS (lightningcss). Tests pass; some generated rule has an empty selector, so its CSS is dropped. In charts it came from defineVars({ color: "" }); core has no empty var defaults, so bisect by story file.


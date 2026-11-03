---
id: su-0bui
status: closed
deps: []
links: []
created: 2026-11-03T07:15:39Z
type: bug
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, testing]
---
# Intermittent core:test-components failure

Twice (passes 35 and 36) moon run core:check failed in core:test-components, then 6+ reruns passed. The output was filtered, so the failing test is unknown. One cause found and fixed in pass 35 (Splitter pixel story pressed a key before measurement). Next time: keep the full check log in ~/tmp/ralph/su-j2e8/check-<n>.log and read the failing test from it.

## Acceptance Criteria

The flaky test is identified from a captured log and made deterministic, or 20 consecutive core:check runs pass.


## Notes

Two causes, both found from captured logs:

1. FocusTrap Nested story (failed run 23 of 25): each trap focuses its first field a frame after mounting; when the outer trap mounted a frame later, its focus landed mid-test and pulled focus to "Outer". Fixed in the component: first focus is skipped when focus is already inside the trap, and the pending frame is cancelled on cleanup. The story now asserts "Inner one" exactly. After the fix: 25 of 25 runs passed, core:check green.
2. "Failed to connect to the browser session": headless Chromium stuck on macOS's pasteboard daemon (traced in the habits repo with a stack sample). Machine-level; documented in AGENTS.md (killall pboard). connectTimeout cut to 60s so a stall fails fast. No moon retry: it would hide flaky tests like (1).

---
id: su-3zfr
status: open
deps: []
links: []
created: 2026-11-04T02:06:56Z
type: bug
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [tooling, flake]
---
# Bun segfaults running the component tests (bun --bun vitest)

On 3 Nov (su-m23l) one run of test:components on the Image file ended with Bun 1.3.12 crashing: 'panic(main thread): Segmentation fault at address 0x214 ... This indicates a bug in Bun', SIGTRAP; log ~/tmp/ralph/su-j2e8/img-4.log. Separately, a full run lost the browser mid-file ('Browser connection was closed while running tests') with no crash printed (m23l-d1.log). test:components and test:logic run vitest under Bun's runtime (bun --bun vitest). Check whether Bun has a fix (upgrade, report the crash with the bun.report link in the log), and whether running vitest under node removes both.

## Acceptance Criteria

The crash is reported or fixed upstream and the scripts use whatever runs stably; repeated full runs show neither crash nor lost browser.


---
id: su-76bc
status: open
deps: []
links: []
created: 2026-11-04T01:32:06Z
type: bug
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [core, flake]
---
# Modal Scrollbar Gap: page unlocks when the second of two modals closes

Modal.stories.ts > Scrollbar Gap fails now and then under a full run (CI run 1632, and a local full run on 3 Nov during su-kbrx): after closing the second of two open modals, document.body overflow is visible though the first modal is still meant to be open (line 287). The fix in 'Hold the modal scroll lock while any open modal asks for it' (page-wide lock, re-synced on every change) did not stop it, so the lock's ownership was not the cause: at that moment the page has no element with data-opened and data-lock-scroll, meaning the first modal's root lost data-opened or closed. Find out which (log the first modal's state and the dialogs present when it fails; check whether clicking the second modal's Close reaches the first modal's overlay, or whether the portals' DOM moves let the virtual DOM remove or replace the first modal's root). Don't make the test wait for the overflow.

## Acceptance Criteria

The cause is found and fixed in the component; Scrollbar Gap passes in repeated full runs.


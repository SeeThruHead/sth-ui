---
id: su-76bc
status: closed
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


## Notes

**2026-11-04T01:50:04Z**

Cause found, and it was the test, not the component. A probe that checked focus 300ms after the story focuses the second modal's search box failed deterministically: focus had moved to a Close button. The dialogs become findable while their opening transition runs, but each modal's FocusTrap only activates (and moves focus into its modal, as Mantine's does on open) once the modal is fully open. The story focused the search box in between, so under load the first modal's trap activated afterwards, took focus to its Close button, and the following Escape (aimed at that button, not the opted-out search box) closed both modals, as Mantine also does for every open modal. The 'two dialogs' check passed before that re-render landed, and the page then unlocked. Fix: the story now waits until both modals are fully open (both lock the page) and focus is inside a dialog before moving focus, and checks the search box keeps focus. The page-wide lock from the earlier commit wasn't the cause but stays (no single mount owns the lock). Proof: the probe passed twice after the fix; Scrollbar Gap passed in two full core:check runs, the second fully green (284 stories, 100% coverage); the first run, while the Mac was over its load limit, failed two picture waits (su-m23l) and Splitter Pixel Sizes on the 20s test timeout. CI run 1639 had this same failure.

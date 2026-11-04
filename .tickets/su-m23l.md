---
id: su-m23l
status: open
deps: []
links: []
created: 2026-11-04T00:01:20Z
type: bug
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, flake]
---
# Image Contain story timed out waiting for the picture to load

In a full core:check on the Mac (3 Nov, while the docs dev server ran), Image.stories.ts > Contain failed after 3039ms: its loaded() wait never saw images/forest.svg complete with a natural width. Four runs of the Image file alone and the next full core:check passed. Find out whether the picture really took that long under load, or whether LoadImage's src was never set (for example if Foldkit re-acquired the mount after a replay, the way the Modal scroll lock lost its owner). Fix the cause; don't lengthen the wait to hide it.

## Acceptance Criteria

The cause is known and fixed or shown to be load time; the story can't time out for a reason the component controls.


## Notes

**2026-11-04T01:01:50Z**

Seen again 3 Nov during su-2s68: a full core:check failed Image Contain and Fallback at about 1.5s each (loaded() never saw the picture complete); the Image file alone passed and the next full run passed. Both stories now render demo modules (components/Image/demos), content unchanged.

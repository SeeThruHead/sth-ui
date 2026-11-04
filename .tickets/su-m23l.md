---
id: su-m23l
status: open
deps: []
links: []
created: 2026-11-04T00:01:20Z
type: bug
priority: 0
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

**2026-11-04T01:18:55Z**

Third occurrence (3 Nov, during su-kbrx): full core:check failed Avatar Broken Image at 1.5s, the missing picture's error event not seen within waitFor's 1s. That is three stories (Image Contain, Image Fallback, Avatar Broken Image), all waiting on a picture's load or error event from the Vite dev server under the full run, all passing alone and on the next run. Evidence now points to load time on the picture requests rather than the components; decide the fix with that in mind (for example wait on the element's load or error event itself instead of polling, or a longer async timeout scoped to picture stories).

**2026-11-04T01:29:06Z**

Fourth occurrence (3 Nov, su-kbrx): Image Switching failed at about 1.5s in a full run with the docs dev server up; raised to P0 because it now fails one full run per pass and can fail CI.

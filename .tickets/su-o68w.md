---
id: su-o68w
status: closed
deps: [su-fl03]
links: []
created: 2026-11-05T00:48:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
---
# Tree: async loading

Port Mantine Tree's async children (merge-async-children, loading state): Tree.demo.asyncLoading. Acceptance: Mantine's behaviour and demos for this part, stories by role and name, docs section, light/dark/phone, checks green at 100%.


## Notes

**2026-11-05T06:44:34Z**

Ported async children: model loading/loaded/loadErrors; expanding a hasChildren node without children (context.loadChildren) marks it loading and sends LoadChildren once; ChildrenLoaded / ChildrenLoadFailed (error kept until a retry) / LoadNode; mergeAsyncChildren exported; renderNode payload gains isLoading and loadError; loader row (Loader 16, 4px inset) under an expanded loading node with no children. Demo mirrors Mantine's asyncLoading (Documents/Photos load three children after a delay, subfolders load again). Logic tests 34/34 at 100%; Tree stories 59/59 at 100%; full core:check docs:check. Screenshots ~/tmp/ralph/su-j2e8/su-o68w: ours loading, ours/mantine loaded (same), dark.

---
id: su-pmef
status: closed
deps: [su-fl03]
links: []
created: 2026-11-05T00:48:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
---
# Tree: search and filter

Port filter-tree-data and the search demos (searchFilter, searchFuzzy, searchHighlight). Acceptance: Mantine's behaviour and demos for this part, stories by role and name, docs section, light/dark/phone, checks green at 100%.


## Notes

**2026-11-05T06:56:44Z**

Ported Mantine's three search demos on filterTreeData/defaultTreeNodeFilter (already Mantine's semantics): filter (expand what's left, collapse when cleared), fuzzy (custom filter; letters in order instead of Fuse.js, noted in docs), highlight (whole tree, matching branches expanded, Highlight in renderNode). Stories: static ones for docs plus typing ones asserting visible rows, expansion and marks; Tree/Highlight stories 74/74, Tree.ts 100%. Docs: Search and filter section. Screenshots ~/tmp/ralph/su-j2e8/su-pmef: ours/mantine highlight (same), filter dark.

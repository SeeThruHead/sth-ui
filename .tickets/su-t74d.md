---
id: su-t74d
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:38Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, code-highlight]
---
# JsonViewer

Interactive JSON data viewer with expand/collapse, type indicators and copy to clipboard. Mantine @mantine/code-highlight; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/code-highlight. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T17:04:40Z**

New @sth-ui/code-highlight package (scaffolded like dates and wired into Storybook, docs, CI and the publish order). JsonViewer is a submodel (model.ts: expanded paths, expanded strings, copy state with clipboard and expiry commands), jsonValue.ts ports json-viewer-utils (paths, chunks, toJSON, sorted entries, expandable paths with depth/chunks/cycles, type labels, string collapse that keeps surrogate pairs, safe stringify), keyboard.ts ports the keyboard handler and the line-number measuring. All Mantine props, parts, variables and data attributes. Logic and stories at 100%.

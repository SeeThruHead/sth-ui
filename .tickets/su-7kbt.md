---
id: su-7kbt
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
# CodeHighlight

Highlight code with shiki or highlight.js. Mantine @mantine/code-highlight; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/code-highlight. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T17:12:16Z**

CodeHighlight, CodeHighlightTabs and InlineCodeHighlight with Mantine's parts, variables and data attributes; a CodeHighlight submodel for expanded state, copy (shared clipboard commands) and the active tab; highlighter.ts replaces the adapters with a Highlighter function plus highlight.js and shiki wrappers (structurally typed, no dependency) and normalizeCode. Logic and stories at 100%.

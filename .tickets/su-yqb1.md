---
id: su-yqb1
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
# @sth-ui/code-highlight package

Get started with @mantine/code-highlight package. Mantine @mantine/code-highlight; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/code-highlight. Port the package: workspace, Storybook stories, docs section.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T17:12:16Z**

@sth-ui/code-highlight holds CodeHighlight, CodeHighlightTabs, InlineCodeHighlight and JsonViewer, built from Highlight.ts (createHighlight), wired into Storybook, docs, CI and the canary publish.

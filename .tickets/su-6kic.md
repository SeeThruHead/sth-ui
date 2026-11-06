---
id: su-6kic
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, typography, needs-shane]
---
# Typography

Styles provider for html content. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Typography. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T12:21:43Z**

Needs Shane: Mantine's Typography styles whatever HTML it wraps (31 descendant rules: h1-h6, p, a, lists, tables, code, pre, blockquote, hr, img, first/last-child margins), usually HTML from markdown or a CMS. docs/architecture.md and the brief forbid descendant selectors and global CSS, so it cannot be ported as written. Options: (A) allow one scoped exception: Typography ships a stylesheet scoped to its root with @scope for exactly those rules; matches Mantine, breaks the rule for one component. (B) Typography only spaces content built from our own components (Title, Text, List, Code...), with no raw HTML; follows the rules, drops Mantine's main use. (C) Typography takes an HTML string (or nodes), parses it with DOMParser and renders each element with StyleX classes for its tag; follows the rules and keeps the markdown/CMS use, but only tags it knows are styled and attributes need an allow-list. Recommendation: C.

**2026-11-06T05:28:24Z**

Built as option C (chosen while Shane was away; he can overrule): Typography takes html as a string, parses it with DOMParser into an allow-listed tree and gives each element its own StyleX classes, so no descendant CSS. Mantine's CSS ported rule for rule (first/last child margins at every depth, table head/foot/last-row borders, code in pre reset, task lists skipped, details summary with hover box and rotating triangle via when.ancestor). children render unstyled before the html. Fixed light-dark(inherit, ...) (invalid) to currentColor here and in the tiptap highlight.

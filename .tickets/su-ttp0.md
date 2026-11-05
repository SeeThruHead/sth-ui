---
id: su-ttp0
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, typography]
---
# Highlight

Highlight given part of a string with mark. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Highlight. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T06:53:56Z**

Built on Text + Mark with a loop-free port of Mantine's highlighter (case- and accent-insensitive by default incl. decomposed accents, wholeWord with Unicode boundaries, regex escaping, trimmed/empty terms ignored, longest term first), string | string[] | {text,color}[] terms with per-term colours matched case/accent-insensitively, color default yellow, highlightStyles, data-highlight, all Text props incl. component. Also added the 'anchor' colour keyword for c. highlighter logic tests at 100% (Mantine's cases); stories 9/9 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-ttp0: ours/mantine usage (same), colours dark.

---
id: su-1tj1
status: open
deps: [su-h3dq, su-m6hw, su-zoq9]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Modal

An accessible overlay dialog. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Modal. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:19:13Z**

From Portal (su-2iua): portalled content leaves ThemeProvider's subtree, so it gets the default theme and the document's colour scheme. Modal (and every overlay) needs a fix first: either ThemeProvider can also apply its themes and color-scheme to the portal root / :root (Mantine puts its variables on :root), or Portal re-wraps its content in the active theme. Decide before Modal.

**2026-11-03T06:31:24Z**

Resolved by su-64l2: ThemeProvider (scope document, the default) themes <html>, so portalled overlays keep the theme.

---
id: su-rpst
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, navigation]
---
# TableOfContents

Renders a list of headings on the page and tracks current heading visible in the viewport. Mantine Navigation component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/TableOfContents. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T07:50:04Z**

Built: scroll spy in a mount (scans the selector, follows the scroll host, Mantine's closest-to-offset rule), headings and active index in the model, initialData before the scan, Reinitialized re-keys the scan, ScrolledTo scrolls a heading into view, getControlProps (children, href makes a link, onClick message), variants filled/light/none with color/autoContrast, size, radius, depthOffset/minDepthToOffset, data-active/data-variant. Model logic tests at 100%; stories 9/9 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-rpst: usage, states, dark.

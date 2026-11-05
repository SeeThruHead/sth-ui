---
id: su-02xa
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:38Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, schedule]
---
# ResourcesDayView

Day view with resource columns for scheduling across resources. Mantine @mantine/schedule; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/schedule. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T21:04:43Z**

Built: ResourcesDayView (resourcesLayout.ts), interaction model now carries the resource under the pointer; docs schedule/resources-day-view.mdx.

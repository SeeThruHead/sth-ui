---
id: su-xrb3
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, feedback]
---
# Notification

Show dynamic notifications and alerts to user, part of notifications system. Mantine Feedback component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Notification. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T08:13:13Z**

Built: role alert (or given role), coloured ::before bar hidden with an icon or loader, icon badge, loader (size 28, colour, loaderProps), title and description (dimmed with a title), withBorder, radius, color, withCloseButton and onClose message on a close button with hover colour, data-with-icon/border/title. Stories 5/5 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-xrb3: ours/mantine (same).

---
id: su-ifey
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:38Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, notifications]
---
# Notifications system

Mantine notifications system. Mantine @mantine/notifications; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/notifications. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T17:44:15Z**

Ported in core as Notifications: model.ts follows Mantine's notifications store and NotificationContainer (show with given or numbered ids ignoring repeats, per-position limit with a priority queue that fills as others close, update merging in place, hide, clean and cleanQueue, auto close resolved as getAutoClose with timers paused while any or the hovered notification is hovered, swipe and wheel dismissal past 35% of the width or a fast flick, stacked expand on hover, focus or touch pin with outside-tap release, measured heights for expanded offsets). queue.ts holds the pure placement maths; gesture.ts the drag, wheel, resize and outside-tap Mounts. The view renders six fixed position roots, slide and collapse transitions, the stacked layout and the auto-close progress bar, with renderNotification and named icons. Logic and stories at 100%.

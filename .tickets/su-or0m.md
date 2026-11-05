---
id: su-or0m
status: closed
deps: []
links: []
created: 2026-11-05T04:56:22Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
---
# Tour: compound parts and step transitions

Port Mantine's Tour compound parts (Tour.Root, Tour.Overlay, Tour.Tooltip, Tour.Title, Tour.Body, Tour.Navigation, Tour.Beacon, Tour.CloseButton) for custom layouts, scrollToHandler, transitionProps, stepTransitionDuration (tooltip slides between steps instead of popping in again), withinPortal, and returning focus when the tour closes. Base Tour is su-klwb.


## Notes

**2026-11-05T07:08:00Z**

Ported: the tooltip stays mounted across steps and slides to each new target over stepTransitionDuration (300ms, cubic-bezier(0.16,1,0.3,1)) via a per-step placing mount; transitionProps (transition by name from the Transition presets, duration, timingFunction) animate it in; focus returns to the previously focused element on close; withinPortal (default true); scrollIntoViewOptions in place of scrollToHandler; custom layouts via renderTooltip(parts) in place of the compound components (documented); centred steps take focus only when not trapped, as Mantine. Stories 23/23 at 100% (slide transition and same element, untrapped centred focus, no portal, return focus, custom content). Screenshots ~/tmp/ralph/su-j2e8/su-or0m: mid-slide, custom content light/dark.

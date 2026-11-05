---
id: su-1r0g
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:38Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, carousel]
---
# Carousel

Embla based carousel component. Mantine @mantine/carousel; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/carousel. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T18:44:11Z**

Ported in core as Carousel on a port of embla's engine (engine.ts: Alignment, SlideSizes, SlidesToScroll by number or size, ScrollSnaps, ScrollContain with trimSnaps and keepSnaps, ScrollSnapList, ScrollLimit, Counter, ScrollTarget's byIndex, byDistance and loop shortcut, SlideLooper's loop points and canLoop, DragHandler's release with force boosts, the go-to-next threshold, dragFree and skipSnaps). model.ts drives index and location with a settle step that brings looping locations back inside the loop. gesture.ts measures slides with ResizeObserver and MutationObserver and drags with pointer events on the document, swallowing the click after a drag. The view follows Mantine's parts, responsive slideSize and slideGap for media or container queries, controls, indicators with their keys, and the live status. Logic and stories at 100%.

---
id: su-k6rp
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:38Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, lightbox]
---
# Lightbox

Full-screen media lightbox with carousel navigation. Mantine @mantine/lightbox; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/lightbox. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T19:03:27Z**

Ported in core as Lightbox: model.ts follows Mantine's lightbox store and LightboxRoot (open at a clamped index, next and previous through an embedded Carousel model with loop, thumbnails toggle, zoom by click, wheel and drag with useLightboxZoom's maths in zoom.ts, keyboard as useLightboxKeyboard including panning while zoomed, fullscreen that is only left on close when the lightbox entered it, swipe down to close, download with Mantine's same-origin fetch and new-tab fallback). gesture.ts holds the document key and fullscreen listeners, the page scroll lock shared with Modal, image zoom and pan, and swipe; the view renders the toolbar, slides, navigation, caption and thumbnails in a focus-trapped dialog. Carousel gained statusLabel, slideLabel and ariaLabel, and starts at its model's index. Logic and stories at 100%.

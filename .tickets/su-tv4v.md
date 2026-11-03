---
id: su-tv4v
status: closed
deps: [su-obkn]
links: []
created: 2026-11-03T03:50:29Z
type: task
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [foundation]
---
# Box and style props

Box with the style props (m, p, c, bg, w, h, ff, fz, fw, ta, ...), responsive values by breakpoint, and the polymorphic component option. Source: core/src/core/Box.


## Notes

**2026-11-03T04:35:39Z**

Proof.
1) Checks: moon core:check green; 33 browser stories, 100% coverage. Box (polymorphic component, mod data attributes, hiddenFrom/visibleFrom), Mantine's 50 style props on every component root via stylesApi, responsive values through generated StyleX vars+rules (tools/styleProps.ts), resolvers ported (spacing incl. negative, size, radius, fontSize incl. h1-h6, lineHeight, fontFamily text/mono/heading, colour and text colour incl. shades and dimmed/bright, border).
2) Real behaviour: Playwright at 390/800/1300 on the responsive story: padding 10/32/32px, font 16/16/30px, colour blue/blue/red (base, sm, md+lg cascade); hiddenFrom sm and visibleFrom sm flip at 48em. Phone-width stories assert innerWidth 390 through Storybook's viewport global. Found and confirmed harmless: a stale Lightning CSS overlay from the old dev server, gone after restart.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-tv4v/layout-box--style-props-scheme_light-600.png, layout-box--style-props-scheme_dark-390.png, responsive-390.png, responsive-1300.png.

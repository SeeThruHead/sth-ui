---
id: su-2dei
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:37Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, charts]
---
# Sparkline

Simplified area chart to show trends. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T12:03:46Z**

Built as a hand-drawn SVG (no recharts): recharts' nice value domain (0 to a rounded top, getNiceTickValues with 5 ticks and its correction step), d3's curves (linear, natural, monotoneX, step, stepBefore, stepAfter, bumpX) ported in geometry.ts with logic tests at 100%, 5px plot margin, gradient (fillOpacity to 0.01) or flat fill, trendColors, connectNulls. Stories 3/3 at 100%; screenshot of the trend demo matches mantine.dev/charts/sparkline. New docs Charts section.

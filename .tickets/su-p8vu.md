---
id: su-p8vu
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:36Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, charts]
---
# CandlestickChart

Financial OHLC candlestick chart. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:48:58Z**

Ported Mantine's CandlestickChart onto the shared grid frame (no recharts): rows with four finite prices drawn as a wick (low to high) and open/close body (min 1px) in up or down colour, 80% of the band capped by maxCandleWidth, candleStrokeWidth; y-axis over the padded low/high domain with recharts' fixed-domain ticks (reproduces mantine.dev's 121.8/136.8/151.8/170.2); custom dataKeys and labels; column tooltip with the four prices and no swatch (new per-row tooltip hook in gridView); reference lines, axis labels, grid/tick options from the grid frame. Screenshot compared with mantine.dev. Tests at 100%.

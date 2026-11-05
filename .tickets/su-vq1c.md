---
id: su-vq1c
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
# BulletChart

Compact KPI chart with value, target, and qualitative ranges. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:24:07Z**

Ported Mantine's BulletChart (plain HTML there): ranges sorted largest first as bands, value bar, target line, range/target/value labels, label, horizontal and vertical layouts as style variants, size/barSize/targetRatio/targetSize, colours, valueFormatter, tooltip via the shared floating label (now finds the labelled ancestor and can grow in flex rows). Tests at 100%.

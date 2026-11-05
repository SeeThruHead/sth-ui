---
id: su-zw7z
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
# BarsList

Display a list of bars with names and values. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T13:31:05Z**

Ported Mantine's BarsList (plain HTML there): bars as wide as their share of the largest value (shrinking for the value column as Mantine's flex layout does), light/filled variants through core's accent tokens with custom colours and autoContrast, item and list text colours, bar height/gap/min size, column labels, valueFormatter, renderBar. Tests at 100%.

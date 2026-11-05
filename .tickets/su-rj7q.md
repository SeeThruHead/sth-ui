---
id: su-rj7q
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# NumberFormatter

Format number with thousands/decimal separators and suffix/prefix. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/NumberFormatter. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T07:33:10Z**

Built: a port of react-number-format's NumericFormat text formatting (thousand/lakh/wan/none grouping, separator true or custom, decimalSeparator, decimalScale rounding numbers half-up via the fraction like roundToPrecision and cutting strings, fixedDecimalScale, allowNegative, prefix/suffix with the sign first, exponent-free numbers) as formatNumber; NumberFormatter renders it in a span and nothing without a value. Logic tests at 100%; stories 5/5 at 100%. Screenshot ~/tmp/ralph/su-j2e8/su-rj7q: usage ($ 1,000,000 as Mantine).

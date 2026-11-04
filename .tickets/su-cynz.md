---
id: su-cynz
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:31Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# Rating

Pick and display rating. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Rating. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T08:49:06Z**

Rating built: a radiogroup of role=radio items (fractions per symbol, each a transparent button covering its share, stacked as Mantine's labels), the full symbol drawn over the empty one and clipped to the filled amount (fractions, read-only 3.5), hover preview kept in a small Model (Mantine's internal hovered state; Hovered out message is onHover), Changed out message, FocusItem command, arrow keys step by one fraction, one tab stop, allowClear, readOnly, count, size xs to xl or a number, color (yellow default), emptySymbol/fullSymbol as content or functions of the value, highlightSelectedOnly, getSymbolLabel, ariaLabel, name. Proof on STHDEV: Rating stories 11/11 three runs (Usage, Choosing with hover preview, click, arrows, ReadOnly, AllowClear/Clearing, Fractions, ChoosingFractions incl. half-width targets, Symbol, CustomSymbol, Options, Dark); core:check and docs:check green at 100%. Also fixed a PinInput story flake under full-suite load (stale handler before Delete; now waits 50ms). Screenshots ~/tmp/ralph/su-j2e8/su-cynz: ours-fractions next to mantine-fractions (identical half, third and quarter fills), ours-symbols-for-each-item, ours-top, ours-phone.

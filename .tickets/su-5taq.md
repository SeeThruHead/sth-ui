---
id: su-5taq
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
# RollingNumber

Animate value changes with rolling digits. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/RollingNumber. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T11:46:58Z**

RollingNumber built with Mantine's digit-parts and render-slot logic ported without loops: each digit on a 0-9,0,1 strip in a keyed column so a change replays the roll from previousValue (the caller keeps it; Mantine uses a ref), wrap-forward rolls (9 to 10 rolls 0 up through the strip), empty slots shrinking for lost digits, sign, decimal point and separators, prefix/suffix, decimalScale/fixedDecimalScale, decimalSeparator, thousandSeparator (true or a string), animationDuration (600)/timingFunction, tabularNumbers, role img named by the value or a status live region, the value as transparent copyable text, Styles API root/copyValue/digit/digitColumn/char. A screenshot 250ms after a change showed the number already settled: an inline top style was overwriting the roll offsets set as inline variables, so nothing rolled; top now goes through a variable and a story asserts the offsets reach each column. Proof on STHDEV: RollingNumber stories 5/5 four runs (Usage, Counting up/down/jumps/shrinking, Prefix with grouping, Duration 0.2/0.6/1.2s, States: negative, string separator with live region, rounded to zero, comma decimals, infinity, wrap and lost sign); a Playwright read 150ms into a change shows the columns mid-transform; core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-5taq: ours-mid-roll (digits sliding), ours-after-roll (8406), ours-prefix-and-suffix next to mantine-prefix-and-suffix, ours-usage, ours-phone. Random buttons step through fixed values.

---
id: su-5dvw
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, layout]
---
# Grid

Responsive 12 columns grid system. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Grid. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:27:28Z**

Proof.
1) Checks: moon core:check and docs:check green (73 stories, 100% coverage). Grid ports gutter (plain or by breakpoint), grow, justify, align, columns, overflow, type media/container; columns as gridCol({ span (number, auto, content), offset, order, align }) each plain or by breakpoint, with Mantine's flex-basis/max-width/grow/offset maths; generated StyleX vars and media + container rule sets.
2) Real behaviour at 1440: three span-4 columns of (900-32)/3 each 16px apart; offset 3 starts at 225px; content + auto + span 2 fill 900; grow fills the last row; span 6 of 24 = 225; no span = full width; justify center, overflow hidden; responsive: stacked and reordered with 5px gap at phone 390, side by side with 32px gap and centred second column at 1440; container grid 700px takes xs spans. Docs screenshots showed fixed-width stories clipped in the docs embed; stories now use maw (rule added to AGENTS.md).
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-5dvw/offset-auto-content.png, grow-columns.png, responsive-phone-dark.png.

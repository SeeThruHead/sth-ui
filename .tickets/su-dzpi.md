---
id: su-dzpi
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, feedback]
---
# Alert

Attract user attention with important static message. Mantine Feedback component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Alert. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T00:40:32Z**

Alert built to Mantine's CSS: 16px padding, default radius, light variant by default (blue.1 background, blue.9 title), a 20px icon box 16px from the title, bold 14px title, 10px to a black (white in dark) message that takes the alert color when filled and black on white, 1px transparent border that outline and default color in. Variants filled, light, outline, default, transparent, white from the shared static variants, color, radius, autoContrast, withCloseButton (CloseButton 20px, transparent, colored like the alert) with onClose and closeButtonLabel, role (alert by default), and with an id the ARIA links (labelled by the title, described by the message). Proof on STHDEV: Alert stories 6/6 three runs (Usage geometry and ARIA, Variants colors, Close, Dismissing and restoring, States incl. title only with autoContrast, status role, unlabelled close, Dark message); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-dzpi: ours-usage next to mantine-usage, ours-variants, ours-variants-dark, ours-phone.

---
id: su-6q3m
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, buttons]
---
# ActionIcon

Icon button. Mantine Buttons component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/ActionIcon. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T07:13:58Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (149 stories, 100% coverage). ActionIcon ports size (xs-xl, input-xs to input-xl, px, CSS), color (theme or CSS), variant (Button's variants incl. gradient), radius, gradient, autoContrast, loading (Loader over the icon, aria-busy, disabled, icon slides out; loaderProps), disabled, component, label for the accessible name, Styles API root/icon/loader; ActionIcon.Group and GroupSection as ui.ActionIconGroup with groupActionIcon/groupActionIconSection items (orientation, borderWidth, section sizes xs-xl and input-*). Shares Button's variants, radii and group joins.
2) Real behaviour: 28px default filled in primary blue, outline border; sizes 18, 44, 42, 40, 48px; loading disabled with aria-busy and hidden icon; disabled grey; gradient with 32px radius; auto contrast black on yellow; custom #7048e8; click logs; group joins with square inner corners and touching edges, section heights 28 and 34px, vertical orientation with 1px joins at borderWidth 2. Demo sections given matching sizes (Mantine's section defaults to sm while ActionIcon defaults to md).
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-6q3m/variants.png, states-dark.png, group.png.

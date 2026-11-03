---
id: su-t5f3
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, typography]
---
# Text

Display text. Mantine Typography component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Text. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T04:56:05Z**

Proof.
1) Checks: moon core:check and docs:check green (43 stories, 100% coverage). Text ports Mantine's size, variant gradient (+gradient prop), lineClamp, truncate end/start, inline, inherit, span, textWrap, component; style props for weight/colour/etc. Gradient handling shared with Button through theme/gradient.ts.
2) Real behaviour: stories assert computed font size/line height per size, gradient background images (default and grape->orange 90deg), ellipsis overflow, rtl start truncation, -webkit-line-clamp 2 and two-line height, inherited 24px bold, span/label elements. Drove the docs page: switched the truncate example to dark + phone.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-t5f3/gradient.png, truncate-dark-phone.png.

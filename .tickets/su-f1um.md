---
id: su-f1um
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
# AspectRatio

Maintain responsive consistent width/height ratio. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/AspectRatio. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:29:26Z**

Proof.
1) Checks: moon core:check and docs:check green (75 stories, 100% coverage). AspectRatio ports ratio (default 1); each child sits in a cell with the ratio (StyleX has no child selector); images need their own object-fit (Image's fit), documented.
2) Real behaviour: 16/9 at 480px is 480x270; default square; 1/2 at 120px is 240 tall; on the docs page at phone width the box narrows and keeps 1.778.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-f1um/ratios.png, usage-phone.png.

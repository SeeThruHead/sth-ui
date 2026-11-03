---
id: su-92bq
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
# Loader

Indicate loading state. Mantine Feedback component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Loader. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:23:17Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (106 stories, 100% coverage). Loader ports size (xs-xl, number, CSS), color (theme, shade, CSS), type oval/bars/dots plus Mantine's loaders record (custom types and replacing built-ins, settable as a default; unknown type falls back to oval), children, Styles API root; status role with Loading or label as its name. Docs page feedback/loader replaces the generated stub.
2) Real behaviour: three types render (bars and dots have 3 pieces); xs 18px, xl 58px red border, 50px dots in #12b886; a custom line type from defaults and a replaced oval are 4px tall; unknown type is a 36px oval; defaults from createUi apply.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-92bq/types.png, sizes-dark.png, custom.png.
Also closed su-r8ls (Box) as a duplicate of su-tv4v.

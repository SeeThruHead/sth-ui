---
id: su-hf4y
status: open
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:36Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, charts]
---
# @sth-ui/charts package

Get started with @mantine/charts package. Mantine @mantine/charts; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/charts. Port the package: workspace, Storybook stories, docs section.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T12:14:43Z**

Package set up: packages/charts (@sth-ui/charts) with its own typecheck, lint, format, logic and component test tasks (100% coverage), Storybook config reusing core's preview, createCharts({ components }) builder, CI steps in dagger. The docs Storybook build uses core's .storybook-all config, which adds charts stories; docs tools (props, examples) read both packages, chart files keyed charts/<Folder>/<file>. Sparkline moved here from core.

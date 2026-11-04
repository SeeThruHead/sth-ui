---
id: su-cf3j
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
# TextInput

Capture string input from user. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/TextInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T02:22:06Z**

Built (not closed: docs screenshots pending, see below). Ported Mantine 9.7.4 InputBase and TextInput: an InputWrapper around an Input, with every Input prop (variant, size, radius, sections, loading, error, success, disabled, type, value with onInput/onChange) and every wrapper prop (label, description, error, success, required, withAsterisk, inputWrapperOrder, labelElement). Style props go on the root only (Effect's Struct.omit with the style prop names); the Styles API takes both components' parts; TextInput's own createUi config (defaults and styles) applies over Input's and InputWrapper's, as Mantine's useProps(['Input','InputWrapper','TextInput']) does (new mergeStyles helper). Demos follow Mantine's (usage with label and description, loading, sections, error, success, disabled, input types, Styles API) plus a Controlled demo bound to the model. Checks: the 33 Input-folder stories pass; a full core:check passed (296 stories, 100% coverage) before Shane asked to stop full local runs; typecheck, lint, format; docs typecheck/lint/format. Docs page follows mantine.dev's TextInput page. Pending: the docs screenshot next to mantine.dev's, held back because the docs dev server is heavy and Shane is using the Mac.

**2026-11-04T02:24:20Z**

Screenshots taken (docs server under nice 10, stopped straight after): ours-top vs mantine-top (usage: Input label, Input description, placeholder field) and ours-sections vs mantine-sections (error state: Boolean error and With error message with Invalid name, red borders) match; ours-phone. In ~/tmp/ralph/su-j2e8/su-cf3j.

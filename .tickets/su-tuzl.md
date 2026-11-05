---
id: su-tuzl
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
# FileButton

Open file picker with a button click. Mantine Buttons component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/FileButton. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T08:05:10Z**

Built on FileInput's model and picker command: children(open) renders any button, hidden file input with accept/multiple/name/form/capture/disabled/inputAttributes, Changed with the files, Cleared resets the input (resetRef). Stories 4/4 at 100% (click opens the input, upload one, multiple, reset with attributes and disabled).

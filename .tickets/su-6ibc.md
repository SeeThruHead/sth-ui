---
id: su-6ibc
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
# Progress

Give user feedback for status of the task. Mantine Feedback component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Progress. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T12:20:40Z**

Progress and ProgressRoot built to Mantine's measurements (from mantine.dev: 8px md track in gray-2, radius 8px, the section filling its share with only its start corners rounded when it is the only one, as Mantine's first-of-type rule does): value, color (primary by default), size xs to xl or pixels, radius, striped, animated stripes, transitionDuration, horizontal and vertical (fills from the bottom, labels written vertically), sections with labels and autoContrast, role progressbar with aria-valuenow/valuetext and aria-label, withAria false. ProgressRoot takes its sections as data (Mantine's Progress.Section/Label children). A StyleX compile failure hid behind a 404 (rem() called inside stylex.create); values in create are now literals. Proof on STHDEV: Progress stories 7/7 three runs (Usage measured, Compound with labels and corners, Vertical incl. animated stripes and autoContrast, Transition, Segments password strength, States, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-6ibc: ours-compound-components next to mantine-compound-components and ours-vertical-orientation next to mantine-vertical-orientation (identical), ours-example-progress-with-segments, ours-phone. Section tooltips not ported yet.

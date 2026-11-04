---
id: su-hgrc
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
# Switch

Capture boolean input from user. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Switch. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T07:27:14Z**

Switch and SwitchGroup built. Switch on @foldkit/ui's switch: the role=switch button is the track (part track) with thumb, a real thumbIndicator element (Mantine's ::before) and trackLabel; sizes xs to xl (16/32 to 36/72px), radius, color, onLabel/offLabel, thumbIcon, withThumbIndicator, label left/right, description, error, readOnly, name/value. CheckboxGroup and SwitchGroup now share InlineInput/InputsGroup (one group helper with the control passed in). Proof on STHDEV: Switch stories 17/17 three runs (Usage, Toggling incl. Space, States, InnerLabels in every size, SwitchingLabels, IconLabels, SwitchingIcons, ThumbIcon, SwitchingThumbIcon, Group, Choosing, MaxSelected, ReachingTheMax, GroupDisabled, Options, Dark); Checkbox 24/24 on the shared group; core:check and docs:check green at 100%. Docs follow Mantine's sections; screenshots ~/tmp/ralph/su-j2e8/su-hgrc: ours-states next to mantine-states and ours-inner-labels next to mantine-inner-labels (same tracks, thumbs, dots and labels), ours-top, ours-phone.

---
id: su-wh7i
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
# Radio

Wrapper for input type radio. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Radio. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T07:41:31Z**

Radio and RadioGroup built. Radio: a role=radio button (part radio) with Mantine's circle, dot icon, filled/outline/light variants, sizes xs to xl (16 to 36px; dot 6 to 16px), radius, color, iconColor, autoContrast, label left/right, description, error/withErrorStyles, name/value hidden input; named by aria-labelledby (label[for] does not name a role=radio button). RadioGroup on @foldkit/ui's radioGroup: Model/init/update with the Selected out message, roving tabindex and the orientation's arrow keys; options data laid out by children; InputWrapper label/description/error; name sends the value (type=hidden added: foldkit leaves it off with no selection, which showed an empty text box). Bugs found by the screenshots and stories: the radio's id was also set on its root (labels pointed at the div), and the hidden input. Proof on STHDEV: Radio stories 13/13 three runs (Usage, Checking via label, States, CheckingStates, LightVariant, Icon, IconColor, Disabled, Group, Choosing incl. ArrowRight, GroupDisabled, Options, Dark); core:check and docs:check green at 100%. Docs follow Mantine's sections; screenshots ~/tmp/ralph/su-j2e8/su-wh7i: ours-states next to mantine-states (same circles, dots, outline and disabled), ours-radio-group-component, ours-top, ours-phone. Indicator and Card filed as su-u5iz.

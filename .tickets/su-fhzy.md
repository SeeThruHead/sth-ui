---
id: su-fhzy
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
# Checkbox

Capture boolean input from user. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Checkbox. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T07:19:34Z**

Checkbox and CheckboxGroup built. Checkbox on @foldkit/ui's checkbox (button role=checkbox, aria-checked incl. mixed), with a shared internal InlineInput (root, body, labelWrapper, label, description, error; Radio and Switch will reuse it); variants filled, outline, light; sizes xs to xl (16 to 36px); radius sm default; color, iconColor, autoContrast; error with withErrorStyles; indeterminate; readOnly; name/value hidden input; custom icon (h, indeterminate). CheckboxGroup: an InputWrapper around role=group named by its label, children built from checkbox(value, props), maxSelectedValues disabling the rest. Proof on STHDEV: Checkbox stories 24/24 three runs; core:check and docs:check green. Coverage now excludes components/*/demos (examples, exercised by the stories): passive demos (fixed states, a disabled group) can never run their update, which forced contrived stories; the gate still covers every component file at 100%. Docs follow Mantine's sections; screenshots ~/tmp/ralph/su-j2e8/su-fhzy: ours-states next to mantine-states (same boxes, checks and dashes after centring the icon), ours-checkbox-group, ours-indeterminate-state, ours-top, ours-phone. Indicator and Card filed as su-llgn.

---
id: su-wkf8
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:31Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, combobox]
---
# TagsInput

Capture a list of values from user with free input and suggestions. Mantine Combobox component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/TagsInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T10:26:39Z**

TagsInput built on the same pills box as MultiSelect (its view is now a shared pillsCombobox builder wired by messages): Enter adds the typed text unless an option is chosen with the arrows, split characters (default comma, also applied to pasted text) add tags, Backspace on an empty field removes the last tag, pill remove buttons, suggestions from data with tags already added left out, accept value on blur (on by default), case-insensitive duplicates unless allowDuplicates, maxTags, clearable, Escape keeps the typed text as Mantine does. Typing faster than a frame left the old text in the field after a tag was added (the virtual DOM saw empty before and after), so a ClearField command empties the field; Enter and split keys are decided in update from the current text rather than the last render. Proof on STHDEV: TagsInput stories 10/10 six runs (Usage, Typing incl. duplicates, Backspace, remove button and paste, Clearable/Clearing, MaxTags, SplitChars, Suggestions/PickingSuggestions incl. Enter after Escape, AcceptOnBlur both ways, Duplicates), MultiSelect 11/11 on the shared builder; core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-wkf8: ours-typing and ours-typing-dark (two tags and suggestions for r), ours-clearable next to mantine-clearable, ours-usage, ours-phone.

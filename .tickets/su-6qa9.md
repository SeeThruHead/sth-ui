---
id: su-6qa9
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
# FileInput

Capture files from user. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/FileInput. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T12:42:15Z**

FileInput built as InputBase rendered as a button (multiline, pointer) that opens a hidden file input through a click command, as Mantine's FileButton does, so accept, multiple, name, form and capture are native and the files arrive through OnFileChange: placeholder in the placeholder colour (error colour with error), file names joined by commas or a valueComponent (pills), clearable with clearSectionMode both/rightSection/clear and Mantine's combined section widths (xs 41 to xl 89px), Changed out message, disabled and read only. Clearing re-keys the hidden input instead of mutating it. Screenshots caught two layout bugs, both fixed and asserted: a wrapper div shrank the field to its text when centred (now display: contents), and the clear button and icon overflowed one section width. Also steadied a FloatingWindow Enabled story that dragged from a stale render under load. Proof on STHDEV: FileInput stories 12/12 three runs (Usage, Picking opens the picker, Uploading, Multiple, Accept, Clearable, ValueComponent, Error, Sections, States incl. name/form/capture and modes, BothSections, Dark); core:check and docs:check green at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-6qa9: ours-picked and ours-picked-dark (a file chosen through the real file chooser), ours-left-and-right-sections next to mantine-left-and-right-sections, ours-usage, ours-phone. value is always a list of files.

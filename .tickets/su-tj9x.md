---
id: su-tj9x
status: closed
deps: []
links: []
created: 2026-11-04T09:11:26Z
type: task
priority: 3
assignee: Shane Keulen
parent: su-j2e8
---
# Combobox extras

Port the Combobox parts left out of su-plhn: Combobox.Search, header and footer, ScrollArea list, viewport-fitted height, hidden dropdown, controlled opened state, virtualization, the chosen option active on open, and gray hover instead of pointer activation.


## Notes

**2026-11-04T09:20:35Z**

From Select (su-u8cl): clear button and chevron shown together (clearSectionMode both/clear/rightSection); foldkit's combobox has one button slot, so clearing currently swaps the chevron out.

**2026-11-05T11:48:07Z**

Done: pointer-activated options are tinted gray and only keyboard-active ones blue with data-combobox-selected (Combobox, Select, MultiSelect via listInputs pointer flag); hiddenDropdown. Still open: chosen option active on open (needs the item order in update, e.g. an updateWith(model, message, {items, value}) for Select/MultiSelect), header/footer and Combobox.Search inside the dropdown (@foldkit/ui combobox has no slot for children around the items; ComboboxPopover covers search), ScrollArea list, viewport-fitted height, controlled opened, virtualization.

**2026-11-05T21:44:12Z**

Done: the chosen option is active when the list opens by focus, click or arrow key (the chevron button still opens with none, since foldkit's toggle also focuses the input). Still open: header/footer and Combobox.Search inside the dropdown (no slot in @foldkit/ui combobox), ScrollArea list, viewport-fitted height, virtualization.

**2026-11-05T23:49:23Z**

Viewport-fitted height already works: foldkit's anchor applies floating-ui size(), so the dropdown's max-height follows the available space and it scrolls (FitsViewport story). Virtualization is not a Mantine feature (its docs use an outside library), so nothing to port. ScrollArea list: kept as native scrolling, documented as a difference (Mantine's withScrollArea would need a ScrollArea model inside foldkit's fixed combobox model). Remaining and blocked upstream: Combobox.Search, header and footer inside the dropdown (no slot in @foldkit/ui combobox).

**2026-11-06T06:13:30Z**

Header and footer done on ComboboxPopover (header/footer props and parts, Mantine's borders and negative margins, outside the listbox), which is also where Combobox.Search lives (searchable). Combobox itself keeps its field as the search box; its docs now point to ComboboxPopover for dropdowns opened from another target. Everything in this ticket is ported or documented as a difference.

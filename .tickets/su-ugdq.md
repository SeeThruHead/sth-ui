---
id: su-ugdq
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Menu

Combine a list of secondary actions into single interactive area. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Menu. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T04:08:00Z**

Design, pass 32 (not started in code): @foldkit/ui/menu renders its own <button> (buttonAttributes appended last, buttonContent), unlike Popover's toView/bind, so Mantine's Menu.Target can't be a bind bundle. Plan: give Button (and later other button-like components) Mantine's renderRoot: renderRoot?: (attributes, children) => Html, called instead of h.button. Menu's target is (renderRoot) => Html; Menu's renderRoot runs in the parent's boundary, wraps the target's root attributes with foldkit/html childAttributes (which captures the parent's dispatcher, so the Button's own handlers keep sending parent messages) and passes them as buttonAttributes, with the children as buttonContent (one element as is, more in a display: contents span). Items via Menu.create<Item>(): itemToConfig gives each item's content (Mantine's Menu.Item with leftSection, rightSection, color, disabled), itemGroupKey/groupToHeading for Menu.Label, separatorAttributes for Menu.Divider. Dropdown and arrow reuse Popover's dropdown styles and Floating/FloatingArrow.

**2026-11-04T04:16:09Z**

Pass 33 (uncommitted, held until Tooltip's CI result): Button gained Mantine's renderRoot: renderRoot?: (attributes: ReadonlyArray<ChildAttribute>, children) => Html; Button wraps its own root attributes with childAttributes (parent boundary, so its handlers keep sending parent messages; also keeps ButtonProps covariant, which button-group demos need). Menu (components/Menu) on FoldkitMenu.create(): target(renderRoot) puts the Button's styles and content on the menu's own button; items { value, label, leftSection, rightSection, color, disabled, group, searchText }, labels per group (Menu.Label, a role=group named by it), a divider between groups (Menu.Divider); dropdown shares Popover's dropdownStyles; parts dropdown, item, itemLabel, itemSection, label, divider; init defaults isAnimated true, isModal false (Mantine doesn't lock scroll). No arrow: @foldkit/ui's menu has no arrow slot. Proof so far: Menu stories 5/5 (Usage, Opening with layout and colours, Selecting, Keyboard with arrows, Enter and Escape, Dark); Button stories 18/18 after renderRoot; typecheck and lint clean. To do: demos for disabled items, position and controlled; coverage stories; docs page next to mantine.dev; three runs.

**2026-11-04T04:22:20Z**

Pass 34: Menu lookups made total (Option.getOrThrow over items built from the same list, so there is no unreachable fallback for the coverage gate); demos disabled (disabled items, groups without labels), position (right-start, offset 16, 14rem, md radius, zIndex 400, inline, searchText) and options (disabled loading target, width target, ariaLabel, a toggle so the menu can open); stories 10/10 including typeahead, disabled items being skipped, the dropdown placement and width; docs page written. Unported parts filed. To do: lint, three runs, docs screenshots next to mantine.dev, commit after Tooltip's CI.

**2026-11-04T04:29:16Z**

Proof, pass 35: Menu stories 10/10 three runs in a row (niced, one file); Button stories 18/18 after renderRoot; typecheck and lint clean. Docs screenshots (~/tmp/ralph/su-j2e8/su-ugdq): ours-usage-open and ours-phone-open show the open menu with the Application and Danger zone labels, icons, the dimmed ⌘K, a divider and Delete my account in red, as mantine.dev's usage demo (mantine-top); frames raised to 440 and 400 so the open dropdown fits at phone width; ours-disabled, mantine-disabled. CI (full suite, coverage) is the remaining proof.

**2026-11-04T06:21:47Z**

Proof on STHDEV: Menu stories 10/10 three runs; full suite 335/335 at 100% coverage after removing Menu's unreachable branches (section style by lookup, a typeahead to an item without searchText, the disabled demo without a width as Mantine's); one dropdownWidth shared with Popover (Predicate.isNumber, per effect-review). Keyboard story presses keys one at a time (two quick Arrow Downs registered as one). core:check, docs:check, lint:check green. effect-review mechanical pass clean; code-clarity pass found the duplicated width helper, fixed.

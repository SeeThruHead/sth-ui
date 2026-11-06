---
id: su-qd04
status: closed
deps: []
links: []
created: 2026-11-04T04:22:20Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Menu: hover trigger, submenus, checkbox and radio items, search, context menu

Mantine Menu parts not in the first port (su-ugdq): trigger hover and click-hover with open and close delays, closeOnItemClick false, Menu.Sub, Menu.CheckboxItem and CheckboxGroup, Menu.RadioItem and RadioGroup, Menu.Search, Menu.ContextMenu, and the dropdown arrow (@foldkit/ui's menu has no arrow slot). Listed in overlays/menu.mdx's Differences section.


## Notes

**2026-11-05T11:43:48Z**

Blocked upstream in part: @foldkit/ui/menu's ItemConfig takes only content and className, so items can't carry menuitemcheckbox/menuitemradio roles or aria-checked (nesting the role inside a menuitem is invalid ARIA); selecting always closes (no closeOnItemClick=false hook short of rewriting its model); there are no nested submenus or an arrow slot. Hover trigger and context menu need a model layer over FoldkitMenu (like Tooltip's), which changes Menu.Model for Menubar too. Next step: propose the item role/keep-open options upstream, then layer hover/context menu.

**2026-11-05T23:06:04Z**

When alignItemsLabels lands, add Menu's configurator (demos/configurator.ts with Mantine's alignItemsLabels control, a Configurator story, <Configurator> on the docs page).

**2026-11-05T23:58:42Z**

Hover trigger done: trigger hover/click-hover with openDelay/closeDelay, via a Mount that watches pointermove over the button and the portaled dropdown and emits FoldkitMenu Opened/Closed after the delay (switchMap cancels a pending one); Menu.Model unchanged so Menubar is untouched. Still blocked: checkbox/radio items, closeOnItemClick false, submenus, search, arrow (no hooks in @foldkit/ui menu); Menu.ContextMenu needs anchoring at the pointer, which @foldkit/ui's anchor (button-based) doesn't offer.

**2026-11-06T00:10:59Z**

Context menu done (right-click) as the contextMenu prop: the menu's target becomes a zero-size anchor moved to the pointer before opening, so foldkit's anchor places the dropdown there. Long press (longPressDelay) was built and dropped: after another menu has opened and closed, a programmatic open following touch input leaves foldkit's open animation stuck at data-enter/opacity 0 (right-click opens fine in the same state); needs a look inside foldkit's animation.

**2026-11-06T05:47:45Z**

Checkbox and radio items, closeOnItemClick, closeMenuOnClick, alignItemsLabels and checkIcon done. Items take kind and checked; the rendered tree from foldkit's menu view is rewritten (items found by their key, the item id) to give them role menuitemcheckbox/menuitemradio and aria-checked, which is safe because foldkit finds items by id. Menu.update takes { items, closeOnItemClick } and returns Selected without closing for items that stay open. The view must be one module-level defineView (roles passed as a view input): a new view function per render left the open animation stuck at data-enter, which is likely what broke the long press too. Left: submenus, Menu.Search, arrow, long press.

**2026-11-06T06:02:55Z**

Long press (longPressDelay, touch events) and the dropdown arrow (withArrow, arrowSize, arrowOffset, arrowRadius, arrowPosition with centre self) done. The arrow is appended to foldkit's items container through the same tree rewrite (keyed id-items-container), which is now a map from key to change. Left: submenus, Menu.Search.

**2026-11-06T06:22:46Z**

Menu.Search done as the search prop: an Input prepended to foldkit's items container by the rewrite; a Mount on the field stops non-navigation keys at the field (so foldkit's typeahead and Space selection don't fire), lets arrows/Home/End/Enter/Escape bubble to foldkit's handler, refocuses the field when foldkit focuses the container, and sends Closed when focus moves to an element outside the dropdown. Menu.update takes search: true to ignore BlurredItems. Only submenus remain.

**2026-11-06T06:49:09Z**

Submenus done: items with kind submenu plus a submenus prop (model, toParentMessage, items, labels, width). The submenu is a nested Menu whose hidden target sits in a zero-size corner span at the item's right edge (foldkit puts an inline position: relative on its button, so the corner is a wrapper). A SubmenuTrigger Mount opens it on hover (150ms close delay), click (document-level, since foldkit's Enter clicks the item element) and ArrowRight on the active item, closes it on ArrowLeft in the submenu, and returns focus to the parent dropdown when foldkit focuses the submenu's hidden button. The parent ignores BlurredItems when it has submenus and closes through a FocusGuard Mount on focusout. Search now drops foldkit's FocusItems command so the field keeps focus. Every part of Mantine's Menu is ported.

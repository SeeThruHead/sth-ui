---
id: su-pfqo
status: closed
deps: []
links: []
created: 2026-11-03T06:59:39Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Modal.Root, compound parts and Modal.Stack

Modal (su-1tj1) ships the full Modal. Mantine also has Modal.Root with Modal.Overlay, Modal.Content, Modal.Header, Modal.Title, Modal.CloseButton and Modal.Body for custom layouts, and Modal.Stack for several modals where only the top one takes Escape and focus. Source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Modal.

## Acceptance Criteria

Compound parts compose a custom modal with the same behaviour; Modal.Stack orders z-index and hands Escape and focus to the top modal; stories and docs; checks green at 100%.


## Notes

**2026-11-05T11:39:30Z**

Built: ModalBase split into modalFrame with parts (overlay, content, header, title, closeButton, body); Modal and Drawer compose them as before, ui.ModalRoot hands them to children for custom layouts. Modal.Stack as a stack prop (open ids in order) with Modal.stackOpened/stackClosed/stackZIndex: only the top modal takes Escape, traps focus and shows its overlay (no transition), the rest get data-hidden (opacity 0, no pointer events) and z-index calc(modal + index + 1). Body drops its top padding when it is not the only child, as Mantine's CSS. Demos: compound, stack (Mantine's three confirm modals). Modal and Drawer stories 26/26 at 100%.

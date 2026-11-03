---
id: su-pfqo
status: open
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


---
id: su-44ki
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:39Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, modals]
---
# Modals manager

Centralized modals manager with option to handle state of multi-step modals. Mantine @mantine/modals; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/modals. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T17:26:56Z**

Ported in core as ModalsManager: model.ts follows Mantine's modals reducer and provider (open with given or numbered ids ignoring repeats, close with cancel reporting for confirm modals, close all newest first, update merging settings and innerProps, confirm and cancel with closeOnConfirm/closeOnCancel) with one Modal transition per entry, removed after its exit; helpers build the Messages (openModal, openConfirmModal, openContextModal, closeModal, closeAllModals, updateModal). The view shows the newest entry in core's Modal with content, confirm or context bodies from named registries. Split Modal/model.ts and Transition/model.ts out of their views so models can be logic-tested. Logic and stories at 100%.

---
id: su-8tel
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:38Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, dropzone]
---
# Dropzone

Capture files from user with drag and drop. Mantine @mantine/dropzone; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/dropzone. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T18:15:51Z**

Ported in core as Dropzone: validate.ts follows react-dropzone and attr-accept (accept by MIME type, wildcard or extension, accept maps, size limits with react-dropzone's error codes and messages, the validator, too-many-files rejecting all when multiple is false or maxFiles is passed, accept or reject state while dragging); model.ts reports Dropped, Rejected, DroppedAny and the file dialog's open and cancel. drag.ts tracks nested drag enter and leave, prevents drops elsewhere on the document, and follows window drags for DropzoneFullScreen; dialog.ts opens foldkit's file picker. View: Dropzone with Accept, Reject and Idle status parts, LoadingOverlay, light and filled colors, and DropzoneFullScreen. Logic and stories at 100%.

---
id: su-3zmn
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:39Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, tiptap]
---
# Rich text editor

Tiptap based rich text editor. Mantine @mantine/tiptap; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/tiptap. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T23:37:52Z**

Built so far (pushed): @sth-ui/tiptap package, RichTextEditor with create()/init/update, toolbar (sticky, offset), groups, generic and every named control from Mantine's controls table, Link, ColorPicker/Color/UnsetColor, SourceCode, Details, InvisibleCharacters, TableInsert and all table controls; content styled by node decorations (no stylesheet, Tiptap's injected CSS off); docs tiptap/rich-text-editor.mdx; 100% coverage. Left: (1) ImageUpload control + upload extension. Plan: uploadImageExtension(Image, { onImageUpload, onImageUploadError }) keeps the callbacks in extension options (as Mantine's getUploadImageExtension); the control's file input sends PickedImageFiles (Schema.instanceOf(File)); an UploadImages Command finds the editor, reads the options from editor.extensionManager, inserts placeholder image nodes (uploading attr + blob URL), runs onImageUpload with Effect.tryPromise, then setNodeMarkup on success or marks the error and removes it after Effect.sleep(3s); ids from Effect's Random, no module-level maps or setTimeout. Paste and drop need the extension's plugin to start uploads outside Foldkit, so they need a decision on running an Effect from a ProseMirror handler (lint allows Effect.run* only at entry points). (2) withTypographyStyles / withCodeHighlightStyles wait on the Typography decision (su-6kic).

**2026-11-05T23:47:42Z**

Image upload done: ImageUploads extension (options onImageUpload/onImageUploadError, upload attributes on image nodes), ImageUpload control via FileButton, UploadImages Command (placeholders from blob URLs, Effect.tryPromise, error outline then removal after 3s, ids from Effect Random). Paste and drop: the extension's ProseMirror plugin dispatches a DOM CustomEvent that the content Mount turns into DroppedImageFiles, so no Effect runs outside Foldkit. Only withTypographyStyles / withCodeHighlightStyles remain, waiting on su-6kic.

**2026-11-06T05:38:53Z**

Style switches done: withTypographyStyles and withCodeHighlightStyles are RichTextEditor.create options. Code blocks from CodeBlockLowlight get Mantine's token colors: the content plugin finds the lowlight instance in the extensions' options, re-highlights each code block (registered language or highlightAuto), decodes the hast tree with Schema and adds inline decorations with StyleX classes. Decorations are now cached in plugin state and rebuilt only when the document changes. Mantine never reads withCodeHighlightStyles; here false turns the colors off. Every part of Mantine's RichTextEditor is now ported.

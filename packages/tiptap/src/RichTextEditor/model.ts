import { Editor } from "@tiptap/core"
import type { AnyExtension } from "@tiptap/core"
import { Effect, Option, Queue, Schema, Stream } from "effect"
import * as Command from "foldkit/command"
import { defineMessageUnion } from "foldkit/message"
import * as Mount from "foldkit/mount"
import { ContentStyles, editorClass } from "../content.ts"
import { controlNames } from "../controls.ts"
import { contentId, editorOf, emptySnapshot, runControl, snapshotOf, Snapshot } from "../editor.ts"

export const ControlName = Schema.Literals(controlNames)

export const Model = Schema.Struct({ id: Schema.String, content: Schema.String, snapshot: Snapshot })
export type Model = typeof Model.Type

export const Message = defineMessageUnion({
  Changed: { snapshot: Snapshot },
  PressedControl: { control: ControlName },
  Ran: {}
})
export type Message = typeof Message.Type

export const OutMessage = defineMessageUnion({ ChangedContent: { html: Schema.String } })
export type OutMessage = typeof OutMessage.Type

export const init = (config: { readonly id: string; readonly content?: string }): Model => ({
  id: config.id,
  content: config.content ?? "",
  snapshot: emptySnapshot
})

export const RunControl = Command.define("RichTextEditorRunControl", {
  args: { id: Schema.String, control: ControlName },
  messages: [Message.Ran],
  execute: ({ id, control }) =>
    Effect.sync(() => {
      Option.map(editorOf(id), (editor) => runControl(editor, control))

      return Message.Ran()
    })
})

export const SetContent = Command.define("RichTextEditorSetContent", {
  args: { id: Schema.String, html: Schema.String },
  messages: [Message.Ran],
  execute: ({ id, html }) =>
    Effect.sync(() => {
      Option.map(editorOf(id), (editor) => editor.commands.setContent(html))

      return Message.Ran()
    })
})

export type Result = {
  readonly model: Model
  readonly commands: ReadonlyArray<Command.Command<Message>>
  readonly outMessages: ReadonlyArray<OutMessage>
}

export const update = (model: Model, message: Message): Result =>
  Message.match(message, {
    Changed: ({ snapshot }) => ({
      model: { ...model, snapshot },
      commands: [],
      outMessages: snapshot.html === model.snapshot.html ? [] : [OutMessage.ChangedContent({ html: snapshot.html })]
    }),
    PressedControl: ({ control }) => ({ model, commands: [RunControl({ id: model.id, control })], outMessages: [] }),
    Ran: () => ({ model, commands: [], outMessages: [] })
  })

export const setContent = (model: Model, html: string): Result => ({
  model,
  commands: [SetContent({ id: model.id, html })],
  outMessages: []
})

export type EditorConfig = { readonly extensions: ReadonlyArray<AnyExtension>; readonly editable?: boolean }

export const create = (config: EditorConfig) => ({
  config,
  Mount: Mount.defineStream("RichTextEditorContent", {
    args: { content: Schema.String },
    messages: [Message.Changed],
    execute: ({ element, content }) =>
      Stream.callback<typeof Message.Changed.Type>((queue) => {
        const report = ({ editor }: { readonly editor: Editor }) => {
          Queue.offerUnsafe(queue, Message.Changed({ snapshot: snapshotOf(editor) }))
        }

        return Effect.acquireRelease(
          Effect.sync(
            () =>
              new Editor({
                element,
                content,
                extensions: [...config.extensions, ContentStyles],
                editable: config.editable ?? true,
                injectCSS: false,
                editorProps: { attributes: { class: editorClass, role: "textbox", "aria-multiline": "true" } },
                onCreate: report,
                onTransaction: report,
                onFocus: report,
                onBlur: report
              })
          ),
          (editor) => Effect.sync(() => editor.destroy())
        ).pipe(Effect.flatMap(() => Effect.never))
      })
  })
})

export type EditorBundle = ReturnType<typeof create>

export { contentId }

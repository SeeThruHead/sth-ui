import { Editor } from "@tiptap/core"
import type { AnyExtension } from "@tiptap/core"
import { Effect, Option, Queue, Schema, Stream } from "effect"
import * as Command from "foldkit/command"
import { defineMessageUnion } from "foldkit/message"
import * as Mount from "foldkit/mount"
import { ContentStyles, editorClass } from "../content.ts"
import { controlNames } from "../controls.ts"
import * as Popover from "@sth-ui/core/components/Popover/Popover.ts"
import { contentId, editorOf, emptySnapshot, linkCalls, runCalls, runControl, snapshotOf, Snapshot } from "../editor.ts"

export const ControlName = Schema.Literals(controlNames)

export const LinkEditor = Schema.Struct({
  popover: Popover.Model,
  url: Schema.String,
  external: Schema.Boolean,
  initialExternal: Schema.Boolean
})

export const Model = Schema.Struct({ id: Schema.String, content: Schema.String, snapshot: Snapshot, link: LinkEditor })
export type Model = typeof Model.Type

export const Message = defineMessageUnion({
  Changed: { snapshot: Snapshot },
  PressedControl: { control: ControlName },
  Ran: {},
  GotLinkPopover: { message: Popover.Message },
  ChangedLinkUrl: { url: Schema.String },
  ToggledLinkExternal: {},
  SavedLink: {}
})
export type Message = typeof Message.Type

export const OutMessage = defineMessageUnion({ ChangedContent: { html: Schema.String } })
export type OutMessage = typeof OutMessage.Type

export type InitConfig = { readonly id: string; readonly content?: string; readonly initialExternal?: boolean }

export const linkPopoverId = (id: string): string => `${id}-link`

export const init = (config: InitConfig): Model => ({
  id: config.id,
  content: config.content ?? "",
  snapshot: emptySnapshot,
  link: {
    popover: Popover.init({ id: linkPopoverId(config.id) }),
    url: "",
    external: config.initialExternal === true,
    initialExternal: config.initialExternal === true
  }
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

export const SetLink = Command.define("RichTextEditorSetLink", {
  args: { id: Schema.String, href: Schema.String, external: Schema.Boolean },
  messages: [Message.Ran],
  execute: ({ id, href, external }) =>
    Effect.sync(() => {
      Option.map(editorOf(id), (editor) => runCalls(editor, linkCalls(href, external)))

      return Message.Ran()
    })
})

export type Result = {
  readonly model: Model
  readonly commands: ReadonlyArray<Command.Command<Message>>
  readonly outMessages: ReadonlyArray<OutMessage>
}

type PopoverResult = ReturnType<typeof Popover.update>

const opened = (model: Model): Model["link"] => ({
  ...model.link,
  url: model.snapshot.link.href,
  external: model.snapshot.link.href === "" ? model.link.initialExternal : model.snapshot.link.external
})

const linkAfter = (model: Model, result: PopoverResult): Model["link"] => {
  const link = { ...model.link, popover: result.model }
  if (result.outMessage?._tag === "Opened") return { ...opened(model), popover: result.model }

  return result.outMessage?._tag === "Closed" ? { ...link, url: "", external: model.link.initialExternal } : link
}

const linkPopover = (model: Model, result: PopoverResult): Result => ({
  model: { ...model, link: linkAfter(model, result) },
  commands: (result.commands ?? []).map((command) =>
    Command.mapMessage(command, (message) => Message.GotLinkPopover({ message }))
  ),
  outMessages: []
})

export const update = (model: Model, message: Message): Result =>
  Message.match(message, {
    Changed: ({ snapshot }) => ({
      model: { ...model, snapshot },
      commands: [],
      outMessages: snapshot.html === model.snapshot.html ? [] : [OutMessage.ChangedContent({ html: snapshot.html })]
    }),
    PressedControl: ({ control }) => ({ model, commands: [RunControl({ id: model.id, control })], outMessages: [] }),
    Ran: () => ({ model, commands: [], outMessages: [] }),
    GotLinkPopover: ({ message: inner }) => linkPopover(model, Popover.update(model.link.popover, inner)),
    ChangedLinkUrl: ({ url }) => ({ model: { ...model, link: { ...model.link, url } }, commands: [], outMessages: [] }),
    ToggledLinkExternal: () => ({
      model: { ...model, link: { ...model.link, external: !model.link.external } },
      commands: [],
      outMessages: []
    }),
    SavedLink: () => {
      const closed = linkPopover(model, Popover.close(model.link.popover))

      return {
        ...closed,
        commands: [...closed.commands, SetLink({ id: model.id, href: model.link.url, external: model.link.external })]
      }
    }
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

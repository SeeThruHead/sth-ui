import { Schema, Predicate } from "effect"
import * as Command from "foldkit/command"
import type { Html, HtmlBuilder } from "foldkit/html"
import { defineMessageUnion } from "foldkit/message"
import * as Combobox from "../Combobox.ts"
import type { Ui } from "../../../Ui.ts"

export const Model = Schema.Struct({ first: Combobox.Model, firstValue: Schema.NullOr(Schema.String) })
export type Model = typeof Model.Type

export const Message = defineMessageUnion({ GotFirst: { message: Combobox.Message } })
export type Message = typeof Message.Type

export const init = (): Model => ({
  first: Combobox.init({ id: "grocery-groups" }),
  firstValue: null
})

export const update = (
  model: Model,
  message: Message
): { readonly model: Model; readonly commands: ReadonlyArray<Command.Command<Message>> } =>
  Message.match(message, {
    GotFirst: ({ message: inner }) => {
      const result = Combobox.update(model.first, inner)
      const chosen = Predicate.isTagged(result.outMessage, "Selected") ? result.outMessage.value : model.firstValue

      return {
        model: { ...model, first: result.model, firstValue: chosen },
        commands: (result.commands ?? []).map((command) =>
          Command.mapMessage(command, (lifted) => Message.GotFirst({ message: lifted }))
        )
      }
    }
  })

const first = (model: Model) => ({
  model: model.first,
  value: model.firstValue,
  toParentMessage: (message: Combobox.Message) => Message.GotFirst({ message })
})

export const view = (model: Model, h: HtmlBuilder<Message>, ui: Ui): Html =>
  ui.Combobox(h, {
    ...first(model),
    w: "100%",
    maw: 340,
    label: "Grocery",
    placeholder: "Pick value",
    data: [
      { value: "🍎 Apples", label: "🍎 Apples", group: "Fruits" },
      { value: "🍌 Bananas", label: "🍌 Bananas", group: "Fruits" },
      { value: "🍇 Grapes", label: "🍇 Grapes", group: "Fruits" },
      { value: "🥦 Broccoli", label: "🥦 Broccoli", group: "Vegetables" },
      { value: "🥕 Carrots", label: "🥕 Carrots", group: "Vegetables" },
      { value: "🥬 Lettuce", label: "🥬 Lettuce", group: "Vegetables" }
    ]
  })

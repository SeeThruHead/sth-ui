import { Schema } from "effect"
import { Runtime } from "foldkit"
import type { Html, HtmlBuilder } from "foldkit/html"
import { defineMessageUnion } from "foldkit/message"
import { createUi } from "../Ui.ts"
import type { UiConfig } from "../Ui.ts"
import type { Ui } from "../Ui.ts"
import { themes } from "./themes.ts"
import type { StoryTheme } from "./themes.ts"

const Model = Schema.Struct({
  values: Schema.Record(Schema.String, Schema.String),
  events: Schema.Array(Schema.String)
})
type Model = typeof Model.Type

export const Message = defineMessageUnion({
  Set: { key: Schema.String, value: Schema.String },
  Logged: { event: Schema.String }
})
export type Message = typeof Message.Type

export type Kit = {
  readonly h: HtmlBuilder<Message>
  readonly ui: Ui
  readonly value: (key: string, fallback?: string) => string
  readonly set: (key: string, value: string) => Message
  readonly log: (event: string) => Message
  readonly events: ReadonlyArray<string>
}

export type Globals = { readonly globals: { readonly [name: string]: unknown } }

const update = (model: Model, message: Message): { readonly model: Model } =>
  Message.match(message, {
    Set: ({ key, value }) => ({ model: { ...model, values: { ...model.values, [key]: value } } }),
    Logged: ({ event }) => ({ model: { ...model, events: [...model.events, event] } })
  })

const whenAttached = (container: HTMLElement, start: () => void): void => {
  const check = (): void => {
    if (container.isConnected) return start()
    requestAnimationFrame(check)
  }
  queueMicrotask(check)
}

const chosen = (globals: Globals["globals"], name: string, fallback: string): string => {
  const value = globals[name]

  return typeof value === "string" ? value : fallback
}

const schemeOf = (value: string): "light" | "dark" | "auto" => {
  if (value === "dark") return "dark"
  if (value === "auto") return "auto"

  return "light"
}

export type StoryOptions = { readonly values?: { readonly [key: string]: string }; readonly config?: UiConfig }

export const story =
  (view: (kit: Kit) => Html, options: StoryOptions = {}) =>
  (_args: unknown, context: Globals): HTMLElement => {
    const container = document.createElement("div")
    container.setAttribute("id", "sth-story")
    const theme: StoryTheme = themes[chosen(context.globals, "theme", "Mantine")] ?? { themes: [], config: {} }
    const ui = createUi(options.config ?? theme.config)
    const scheme = schemeOf(chosen(context.globals, "scheme", "light"))

    whenAttached(container, () =>
      Runtime.embed(
        Runtime.makeElement({
          Model,
          init: () => ({ model: { values: options.values ?? {}, events: [] } }),
          update,
          view: (model: Model, h: HtmlBuilder<Message>) =>
            ui.ThemeProvider(h, {
              colorScheme: scheme,
              themes: theme.themes,
              ...(theme.primaryColor === undefined ? {} : { primaryColor: theme.primaryColor }),
              children: [
                h.div(
                  [h.Style({ padding: "16px" })],
                  [
                    view({
                      h,
                      ui,
                      value: (key, fallback = "") => model.values[key] ?? fallback,
                      set: (key, value) => Message.Set({ key, value }),
                      log: (event) => Message.Logged({ event }),
                      events: model.events
                    }),
                    h.output(
                      [h.AriaLabel("Events"), h.Style({ display: "block", marginTop: "12px", fontSize: "12px" })],
                      [model.events.join(", ")]
                    )
                  ]
                )
              ]
            }),
          container
        })
      )
    )

    return container
  }

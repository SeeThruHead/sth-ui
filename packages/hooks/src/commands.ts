import { Duration, Effect, Option, Schema } from "effect"
import * as Command from "foldkit/command"
import { defineMessageUnion } from "foldkit/message"
import { titleOf } from "./useDocumentTitle/title.ts"
import { faviconType } from "./useFavicon/favicon.ts"
import { withHash } from "./useHash/hash.ts"
import { scrollOptions } from "./useWindowScroll/scroll.ts"
import { storageChangeEvent } from "./useLocalStorage/storage.ts"

export const BrowserMessage = defineMessageUnion({
  Done: {},
  Copied: {},
  CopyFailed: { error: Schema.String },
  CopyExpired: { generation: Schema.Int },
  Failed: { error: Schema.String },
  Picked: { color: Schema.String }
})
export type BrowserMessage = typeof BrowserMessage.Type

const done = BrowserMessage.Done()

export const setDocumentTitle = Command.define("SetDocumentTitle", {
  args: { title: Schema.String },
  messages: [BrowserMessage.Done],
  execute: ({ title }) =>
    Effect.sync(() => {
      Option.map(titleOf(title), (text) => Reflect.set(document, "title", text))

      return done
    })
})

const faviconLink = () =>
  Option.getOrElse(Option.fromNullishOr(document.querySelector<HTMLLinkElement>("link[data-sth-favicon]")), () => {
    document.querySelectorAll('link[rel*="icon"]').forEach((element) => element.remove())
    const link = document.createElement("link")
    link.setAttribute("rel", "shortcut icon")
    link.setAttribute("data-sth-favicon", "")
    document.head.append(link)

    return link
  })

export const setFavicon = Command.define("SetFavicon", {
  args: { url: Schema.String },
  messages: [BrowserMessage.Done],
  execute: ({ url }) =>
    Effect.sync(() => {
      const link = faviconLink()
      Option.match(faviconType(url), {
        onNone: () => link.removeAttribute("type"),
        onSome: (type) => link.setAttribute("type", type)
      })
      link.setAttribute("href", url)

      return done
    })
})

export const setHash = Command.define("SetHash", {
  args: { hash: Schema.String },
  messages: [BrowserMessage.Done],
  execute: ({ hash }) =>
    Effect.sync(() => {
      window.location.replace(withHash(hash))

      return done
    })
})

export const scrollWindow = Command.define("ScrollWindow", {
  args: { x: Schema.optional(Schema.Finite), y: Schema.optional(Schema.Finite) },
  messages: [BrowserMessage.Done],
  execute: (position) =>
    Effect.sync(() => {
      window.scrollTo(scrollOptions(position))

      return done
    })
})

export const copyText = Command.define("CopyText", {
  args: { text: Schema.String },
  messages: [BrowserMessage.Copied, BrowserMessage.CopyFailed],
  execute: ({ text }) =>
    Effect.tryPromise({ try: () => navigator.clipboard.writeText(text), catch: String }).pipe(
      Effect.as(BrowserMessage.Copied()),
      Effect.catch((error) => Effect.succeed(BrowserMessage.CopyFailed({ error })))
    )
})

export const expireCopy = Command.define("ExpireCopy", {
  args: { generation: Schema.Int, timeout: Schema.Finite },
  messages: [BrowserMessage.CopyExpired],
  execute: ({ generation, timeout }) =>
    Effect.sleep(Duration.millis(timeout)).pipe(Effect.as(BrowserMessage.CopyExpired({ generation })))
})

const toggle = (selector: string): Promise<unknown> =>
  document.fullscreenElement === null
    ? Promise.all(
        Array.from(document.querySelectorAll(selector))
          .slice(0, 1)
          .map((element) => element.requestFullscreen())
      )
    : document.exitFullscreen()

export const toggleFullscreen = Command.define("ToggleFullscreen", {
  args: { selector: Schema.String },
  messages: [BrowserMessage.Done, BrowserMessage.Failed],
  execute: ({ selector }) =>
    Effect.tryPromise({ try: () => toggle(selector), catch: String }).pipe(
      Effect.as(done),
      Effect.catch((error) => Effect.succeed(BrowserMessage.Failed({ error })))
    )
})

const Picked = Schema.Struct({ sRGBHex: Schema.String })

const pick = (): Promise<unknown> => {
  const dropper: unknown = Reflect.construct(Reflect.get(window, "EyeDropper"), [])

  return Promise.resolve(Reflect.apply(Reflect.get(Object(dropper), "open"), dropper, []))
}

export const openEyeDropper = Command.define("OpenEyeDropper", {
  args: {},
  messages: [BrowserMessage.Picked, BrowserMessage.Failed],
  execute: () =>
    Effect.tryPromise({ try: pick, catch: String }).pipe(
      Effect.flatMap((result) => Schema.decodeUnknownEffect(Picked)(result).pipe(Effect.mapError(String))),
      Effect.map(({ sRGBHex }) => BrowserMessage.Picked({ color: sRGBHex })),
      Effect.catch((error) => Effect.succeed(BrowserMessage.Failed({ error })))
    )
})

const Kind = Schema.Literals(["localStorage", "sessionStorage"])

const announce = (kind: "localStorage" | "sessionStorage") => window.dispatchEvent(new Event(storageChangeEvent(kind)))

const encodeJson = Schema.encodeUnknownEffect(Schema.fromJsonString(Schema.Unknown))

export const writeStorage = Command.define("WriteStorage", {
  args: { kind: Kind, key: Schema.String, value: Schema.Unknown },
  messages: [BrowserMessage.Done, BrowserMessage.Failed],
  execute: ({ kind, key, value }) =>
    encodeJson(value).pipe(
      Effect.mapError(String),
      Effect.flatMap((text) => Effect.try({ try: () => window[kind].setItem(key, text), catch: String })),
      Effect.map(() => announce(kind)),
      Effect.as(done),
      Effect.catch((error) => Effect.succeed(BrowserMessage.Failed({ error })))
    )
})

export const removeStorage = Command.define("RemoveStorage", {
  args: { kind: Kind, key: Schema.String },
  messages: [BrowserMessage.Done],
  execute: ({ kind, key }) =>
    Effect.sync(() => {
      window[kind].removeItem(key)
      announce(kind)

      return done
    })
})

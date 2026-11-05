import type { Cause } from "effect"
import { Effect, Queue, Schema, Stream } from "effect"
import { defineMessageUnion } from "foldkit/message"
import * as Mount from "foldkit/mount"
import { hotkeysOn } from "./useHotkeys/hotkey.ts"
import { longPressOn, pointOf } from "./useLongPress/longPress.ts"

export const ElementMessage = defineMessageUnion({
  HotkeyPressed: { hotkey: Schema.String },
  Pressed: { stage: Schema.Literals(["started", "longPressed", "finished", "cancelled"]) },
  MouseMoved: { x: Schema.Finite, y: Schema.Finite },
  FocusChanged: { focused: Schema.Boolean },
  Mutated: { types: Schema.Array(Schema.String) }
})
export type ElementMessage = typeof ElementMessage.Type

const HotkeyMount = Mount.defineStream("HotkeyHandler", {
  args: { hotkeys: Schema.Array(Schema.String), preventDefault: Schema.Boolean, usePhysicalKeys: Schema.Boolean },
  messages: [ElementMessage.HotkeyPressed],
  execute: ({ element, hotkeys, preventDefault, usePhysicalKeys }) =>
    hotkeysOn(
      element,
      hotkeys.map((hotkey) => [hotkey, { preventDefault, usePhysicalKeys }] as const),
      { tagsToIgnore: [], triggerOnContentEditable: true }
    ).pipe(Stream.map((hotkey) => ElementMessage.HotkeyPressed({ hotkey })))
})

export const hotkeyHandler = (
  hotkeys: ReadonlyArray<string>,
  options: { readonly preventDefault?: boolean; readonly usePhysicalKeys?: boolean }
) => HotkeyMount({ hotkeys, preventDefault: true, usePhysicalKeys: false, ...options })

const LongPressMount = Mount.defineStream("LongPress", {
  args: {
    threshold: Schema.Finite,
    events: Schema.Array(Schema.Literals(["mouse", "touch"])),
    cancelOnMove: Schema.Union([Schema.Boolean, Schema.Finite])
  },
  messages: [ElementMessage.Pressed],
  execute: ({ element, threshold, events, cancelOnMove }) =>
    longPressOn(element, { threshold, events, cancelOnMove }).pipe(
      Stream.map((stage) => ElementMessage.Pressed({ stage }))
    )
})

export type LongPressMountOptions = {
  readonly threshold?: number
  readonly events?: ReadonlyArray<"mouse" | "touch">
  readonly cancelOnMove?: boolean | number
}

export const longPressDefaults = { threshold: 400, events: ["mouse", "touch"], cancelOnMove: false } as const

export const longPress = (options: LongPressMountOptions) => LongPressMount({ ...longPressDefaults, ...options })

const relative = (element: Element, event: Event) => {
  const box = element.getBoundingClientRect()
  const point = pointOf(event)

  return ElementMessage.MouseMoved({
    x: Math.max(0, Math.round(point.x - box.left)),
    y: Math.max(0, Math.round(point.y - box.top))
  })
}

const MouseMount = Mount.defineStream("Mouse", {
  args: { resetOnExit: Schema.Boolean },
  messages: [ElementMessage.MouseMoved],
  execute: ({ element, resetOnExit }) =>
    Stream.merge(
      Stream.fromEventListener<Event>(element, "mousemove").pipe(Stream.map((event) => relative(element, event))),
      Stream.fromEventListener<Event>(element, "mouseleave").pipe(
        Stream.filter(() => resetOnExit),
        Stream.map(() => ElementMessage.MouseMoved({ x: 0, y: 0 }))
      )
    )
})

export const mouse = (options: { readonly resetOnExit?: boolean }) => MouseMount({ resetOnExit: false, ...options })

const leaves = (element: Element, event: Event) => {
  const related = Reflect.get(event, "relatedTarget")

  return !(related instanceof Node && element.contains(related))
}

const FocusWithinMount = Mount.defineStream("FocusWithin", {
  args: {},
  messages: [ElementMessage.FocusChanged],
  execute: ({ element }) =>
    Stream.merge(
      Stream.fromEventListener<Event>(element, "focusin").pipe(Stream.map(() => true)),
      Stream.fromEventListener<Event>(element, "focusout").pipe(
        Stream.filter((event) => leaves(element, event)),
        Stream.map(() => false)
      )
    ).pipe(
      Stream.changes,
      Stream.map((focused) => ElementMessage.FocusChanged({ focused }))
    )
})

export const focusWithin = () => FocusWithinMount({})

type MutationOptions = {
  readonly childList: boolean
  readonly subtree: boolean
  readonly attributes: boolean
  readonly characterData: boolean
}

type Mutated = ReturnType<typeof ElementMessage.Mutated>

const observe = (queue: Queue.Queue<Mutated, Cause.Done>, element: Element, options: MutationOptions) => {
  const observer = new MutationObserver((records) =>
    Queue.offerUnsafe(queue, ElementMessage.Mutated({ types: records.map((record) => record.type) }))
  )
  observer.observe(element, options)

  return observer
}

const MutationMount = Mount.defineStream("MutationObserver", {
  args: {
    childList: Schema.Boolean,
    subtree: Schema.Boolean,
    attributes: Schema.Boolean,
    characterData: Schema.Boolean
  },
  messages: [ElementMessage.Mutated],
  execute: ({ element, ...options }) =>
    Stream.callback<Mutated>((queue) =>
      Effect.acquireRelease(
        Effect.sync(() => observe(queue, element, options)),
        (observer) => Effect.sync(() => observer.disconnect())
      )
    )
})

export const mutationObserver = (options: Partial<MutationOptions>) =>
  MutationMount({ childList: false, subtree: false, attributes: false, characterData: false, ...options })

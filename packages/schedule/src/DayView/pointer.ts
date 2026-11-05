import { Cause, Effect, Option, Queue, Schema, Stream } from "effect"
import * as Mount from "foldkit/mount"
import type { EventId } from "../events.ts"
import { Message } from "./interaction.ts"

const Gesture = Schema.Union([
  Message.StartedDrag,
  Message.StartedResize,
  Message.StartedSelect,
  Message.MovedPointer,
  Message.Released,
  Message.Cancelled,
  Message.DroppedExternal
])
type Gesture = typeof Gesture.Type

const dragThreshold = 4

const isHtmlElement = (element: Element): element is HTMLElement => element instanceof HTMLElement

const numberAt = (element: Element, name: string) => Number(element.getAttribute(name))

const closest = (target: EventTarget | null, selector: string): Option.Option<Element> =>
  target instanceof Element ? Option.fromNullishOr(target.closest(selector)) : Option.none()

const idOf = (element: Element, name: string, numeric: string): EventId => {
  const id = String(element.getAttribute(name))

  return element.hasAttribute(numeric) ? Number(id) : id
}

const minutesAt = (grid: HTMLElement, event: PointerEvent) => minutesAtPoint(grid, event.clientY)

const begin = (grid: HTMLElement, event: PointerEvent) => {
  grid.setAttribute("data-press-x", String(event.clientX))
  grid.setAttribute("data-press-y", String(event.clientY))
  grid.removeAttribute("data-moved")
}

const activate = (grid: HTMLElement, event: PointerEvent, offer: (gesture: Gesture) => void, gesture: Gesture) => {
  event.preventDefault()
  begin(grid, event)
  grid.setAttribute("data-interacting", "")
  offer(gesture)
}

const pressResize = (grid: HTMLElement, event: PointerEvent, offer: (gesture: Gesture) => void) =>
  Option.match(
    closest(event.target, "[data-resize-edge]").pipe(Option.filter(() => grid.hasAttribute("data-resize"))),
    {
      onNone: () => false,
      onSome: (handle) => {
        const edge = handle.getAttribute("data-resize-edge") === "start" ? "start" : "end"
        const eventId = idOf(handle, "data-event-id", "data-event-numeric")
        activate(grid, event, offer, Message.StartedResize({ eventId, edge }))

        return true
      }
    }
  )

const pressEvent = (grid: HTMLElement, event: PointerEvent) =>
  Option.match(closest(event.target, "[data-draggable]").pipe(Option.filter(() => grid.hasAttribute("data-drag"))), {
    onNone: () => false,
    onSome: (owner) => {
      begin(grid, event)
      grid.setAttribute("data-press-event", String(owner.getAttribute("data-event-id")))
      grid.toggleAttribute("data-press-numeric", owner.hasAttribute("data-event-numeric"))

      return true
    }
  })

const pressSlot = (grid: HTMLElement, event: PointerEvent, offer: (gesture: Gesture) => void) =>
  Option.match(closest(event.target, "[data-time-slot]").pipe(Option.filter(() => grid.hasAttribute("data-select"))), {
    onNone: () => false,
    onSome: () => {
      activate(grid, event, offer, Message.StartedSelect({ minutes: minutesAt(grid, event) }))

      return true
    }
  })

const press = (grid: HTMLElement, offer: (gesture: Gesture) => void) => (event: PointerEvent) => {
  if (event.button !== 0) return
  if (pressResize(grid, event, offer)) return
  if (pressEvent(grid, event)) return
  pressSlot(grid, event, offer)
}

const travelled = (grid: HTMLElement, event: PointerEvent) =>
  Math.hypot(event.clientX - numberAt(grid, "data-press-x"), event.clientY - numberAt(grid, "data-press-y"))

const startPendingDrag = (grid: HTMLElement, event: PointerEvent, offer: (gesture: Gesture) => void) => {
  if (travelled(grid, event) <= dragThreshold) return
  const eventId = idOf(grid, "data-press-event", "data-press-numeric")
  grid.removeAttribute("data-press-event")
  grid.setAttribute("data-interacting", "")
  grid.setAttribute("data-moved", "")
  offer(Message.StartedDrag({ eventId, minutes: minutesAt(grid, event) }))
}

const move = (grid: HTMLElement, offer: (gesture: Gesture) => void) => (event: PointerEvent) => {
  if (grid.hasAttribute("data-press-event")) return startPendingDrag(grid, event, offer)
  if (!grid.hasAttribute("data-interacting")) return
  if (travelled(grid, event) > dragThreshold) grid.setAttribute("data-moved", "")
  offer(Message.MovedPointer({ minutes: minutesAt(grid, event) }))
}

const finish = (grid: HTMLElement, offer: (gesture: Gesture) => void, gesture: Gesture) => () => {
  grid.removeAttribute("data-press-event")
  if (!grid.hasAttribute("data-interacting")) return
  grid.removeAttribute("data-interacting")
  offer(gesture)
}

const escape = (grid: HTMLElement, offer: (gesture: Gesture) => void) => (event: KeyboardEvent) => {
  if (event.key !== "Escape") return
  finish(grid, offer, Message.Cancelled())()
}

const transferData = (transfer: DataTransfer): Readonly<Record<string, string>> =>
  Object.fromEntries(transfer.types.map((type) => [type, transfer.getData(type)]))

const minutesAtPoint = (grid: HTMLElement, clientY: number) => {
  const box = grid.getBoundingClientRect()

  return Math.min(1, Math.max(0, (clientY - box.top) / Math.max(1, box.height))) * numberAt(grid, "data-grid-minutes")
}

const allowDrop = (grid: HTMLElement) => (event: DragEvent) => {
  if (!grid.hasAttribute("data-external")) return
  event.preventDefault()
}

const dropExternal = (grid: HTMLElement, offer: (gesture: Gesture) => void) => (event: DragEvent) => {
  if (!grid.hasAttribute("data-external")) return
  if (event.dataTransfer === null) return
  event.preventDefault()
  offer(
    Message.DroppedExternal({ minutes: minutesAtPoint(grid, event.clientY), data: transferData(event.dataTransfer) })
  )
}

const swallowClick = (grid: HTMLElement) => (event: MouseEvent) => {
  if (!grid.hasAttribute("data-moved")) return
  grid.removeAttribute("data-moved")
  event.stopPropagation()
  event.preventDefault()
}

const listen = <K extends keyof HTMLElementEventMap>(
  node: HTMLElement,
  type: K,
  listener: (event: HTMLElementEventMap[K]) => void,
  capture = false
) => {
  node.addEventListener(type, listener, capture)

  return () => node.removeEventListener(type, listener, capture)
}

const listenDocument = <K extends keyof DocumentEventMap>(
  owner: Document,
  type: K,
  listener: (event: DocumentEventMap[K]) => void
) => {
  owner.addEventListener(type, listener)

  return () => owner.removeEventListener(type, listener)
}

const offerTo =
  (queue: Queue.Queue<Gesture, Cause.Done>) =>
  (gesture: Gesture): void => {
    Queue.offerUnsafe(queue, gesture)
  }

export const WatchDayGrid = Mount.defineStream("DayViewGrid", {
  messages: [
    Message.StartedDrag,
    Message.StartedResize,
    Message.StartedSelect,
    Message.MovedPointer,
    Message.Released,
    Message.Cancelled,
    Message.DroppedExternal
  ],
  execute: ({ element }) =>
    Stream.callback<Gesture>((queue) =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const grid = Option.fromNullishOr(element.querySelector("[data-time-grid]")).pipe(
            Option.filter(isHtmlElement),
            Option.getOrThrow
          )
          const offer = offerTo(queue)
          const owner = grid.ownerDocument
          const cleanups = [
            listen(grid, "pointerdown", press(grid, offer)),
            listenDocument(owner, "pointermove", move(grid, offer)),
            listenDocument(owner, "pointerup", finish(grid, offer, Message.Released())),
            listenDocument(owner, "pointercancel", finish(grid, offer, Message.Cancelled())),
            listenDocument(owner, "keydown", escape(grid, offer)),
            listen(grid, "click", swallowClick(grid), true),
            listen(grid, "dragover", allowDrop(grid)),
            listen(grid, "drop", dropExternal(grid, offer))
          ]

          return () => cleanups.forEach((cleanup) => cleanup())
        }),
        (release) => Effect.sync(release)
      ).pipe(Effect.flatMap(() => Effect.never))
    )
})

import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import {
  clean,
  cleanQueue,
  dismissElapsed,
  expanded,
  gotTransition,
  hideNotification,
  init,
  Message,
  OutMessage,
  renderedEntries,
  show,
  timerElapsed,
  update,
  updateNotification,
  visibleEntries
} from "./model.ts"
import type { Entry, Model, NotificationsContext } from "./model.ts"

const empty = init({ id: "n" })

const entry = (model: Model, id: string): Entry => {
  const found = model.entries.find((item) => item.id === id)
  if (found === undefined) throw new Error(`no ${id}`)

  return found
}

const generation = (model: Model, id: string) =>
  Number(Reflect.get(Object(entry(model, id).transition), "transitionGeneration"))

const step = (
  model: Model,
  id: string,
  tag: "CompletedWaitForPaint" | "EndedAnimation",
  context: NotificationsContext = {}
) => update(model, Message.GotTransition({ id, message: { _tag: tag, generation: generation(model, id) } }), context)

const settle = (model: Model, id: string, context: NotificationsContext = {}) =>
  step(step(model, id, "CompletedWaitForPaint", context).model, id, "EndedAnimation", context)

const showAll = (model: Model, ids: ReadonlyArray<string>, context: NotificationsContext = {}) =>
  ids.reduce((state, id) => update(state, show({ id, message: id }), context).model, model)

const commandNames = (result: ReturnType<typeof update>) => result.commands.map((command) => command.name)

describe("notifications state, as Mantine's notifications store and container", () => {
  it("shows with given or counted ids, ignores repeats and starts the auto close timer", () => {
    const first = update(empty, show({ message: "Saved" }))
    expect(first.outMessages).toEqual([OutMessage.Opened({ id: "n-0" })])
    expect(entry(first.model, "n-0")).toMatchObject({ message: "Saved", running: true, timer: 1 })
    expect(commandNames(first)).toContain("NotificationsWait")
    expect(update(first.model, show({ id: "n-0", message: "again" })).model).toBe(first.model)
    const manual = update(empty, show({ id: "m", message: "Stay", autoClose: false }))
    expect(entry(manual.model, "m").running).toBe(false)
    const off = update(empty, show({ id: "o", message: "Stay" }), { autoClose: false })
    expect(entry(off.model, "o").running).toBe(false)
  })

  it("queues past the limit and shows the next when one leaves", () => {
    const context = { limit: 2 }
    const model = showAll(empty, ["a", "b", "c"], context)
    expect(visibleEntries(model, context).map((item) => item.id)).toEqual(["a", "b"])
    expect(entry(model, "c").transition.isShowing).toBe(false)
    const shown = settle(model, "a", context).model
    const hidden = update(shown, hideNotification("a"), context)
    expect(hidden.outMessages).toEqual([OutMessage.Closed({ id: "a" }), OutMessage.Opened({ id: "c" })])
    expect(entry(hidden.model, "a")).toMatchObject({ running: false, closing: true })
    expect(entry(hidden.model, "c").transition.isShowing).toBe(true)
    expect(renderedEntries(hidden.model, context).map((item) => item.id)).toEqual(["a", "b", "c"])
    expect(update(hidden.model, hideNotification("a"), context).model).toBe(hidden.model)
    const gone = settle(hidden.model, "a", context)
    expect(gone.model.entries.map((item) => item.id)).toEqual(["b", "c"])
    expect(gone.outMessages).toEqual([])
    const queuedHide = update(model, hideNotification("c"), context)
    expect(queuedHide.model.entries.map((item) => item.id)).toEqual(["a", "b"])
    expect(queuedHide.outMessages).toEqual([OutMessage.Closed({ id: "c" })])
    expect(update(model, hideNotification("x"), context).model).toBe(model)
    expect(
      update(model, Message.GotTransition({ id: "x", message: { _tag: "EndedAnimation", generation: 0 } })).model
    ).toBe(model)
  })

  it("closes when its own timer elapses, not a stale one", () => {
    const model = update(empty, show({ id: "a", message: "a" })).model
    expect(update(model, Message.TimerElapsed({ id: "a", timer: 0 })).model).toBe(model)
    expect(update(model, Message.TimerElapsed({ id: "a", timer: 1 })).outMessages).toEqual([
      OutMessage.Closed({ id: "a" })
    ])
  })

  it("pauses every timer while one is hovered, or only its own", () => {
    const model = showAll(empty, ["a", "b"])
    const hovered = update(model, Message.HoverStarted({ id: "a" })).model
    expect(hovered.entries.map((item) => item.running)).toEqual([false, false])
    const shown = update(hovered, show({ id: "c", message: "c" }))
    expect(entry(shown.model, "c").running).toBe(false)
    const left = update(hovered, Message.HoverEnded({ id: "a" }))
    expect(left.model.entries.map((item) => item.running)).toEqual([true, true])
    expect(commandNames(left)).toEqual(["NotificationsWait", "NotificationsWait"])
    const own = update(model, Message.HoverStarted({ id: "a" }), { pauseResetOnHover: "notification" }).model
    expect(own.entries.map((item) => item.running)).toEqual([false, true])
    const leaving = update(settle(model, "b").model, hideNotification("b")).model
    expect(entry(update(leaving, Message.HoverStarted({ id: "a" })).model, "b").running).toBe(false)
  })

  it("updates a notification in place and restarts its timer", () => {
    const model = update(empty, show({ id: "a", message: "Loading", loading: true, autoClose: false })).model
    const done = update(model, updateNotification({ id: "a", message: "Done", loading: false, autoClose: 2000 }))
    expect(entry(done.model, "a")).toMatchObject({ message: "Done", loading: false, running: true })
    expect(update(model, Message.Updated({ notification: { message: "x" } })).model).toBe(model)
  })

  it("cleans everything or only the queue", () => {
    const context = { limit: 1 }
    const model = showAll(empty, ["a", "b"], context)
    expect(update(model, cleanQueue(), context).model.entries.map((item) => item.id)).toEqual(["a"])
    const cleaned = update(model, clean(), context)
    expect(cleaned.outMessages).toEqual([OutMessage.Closed({ id: "a" }), OutMessage.Closed({ id: "b" })])
    expect(cleaned.model.entries.map((item) => item.id)).toEqual(["a"])
    const again = update(cleaned.model, clean(), context)
    expect(again.outMessages).toEqual([])
    expect(again.model.entries.map((item) => item.id)).toEqual(["a"])
  })

  it("swipes away past the threshold, springs back otherwise", () => {
    const model = update(empty, show({ id: "a", message: "a" })).model
    const moved = update(model, Message.DragMoved({ id: "a", offset: 30 })).model
    expect(entry(moved, "a")).toMatchObject({ dragging: true, offset: 30, running: false })
    const back = update(moved, Message.DragEnded({ id: "a", movement: 30, velocity: 0, width: 400 }))
    expect(entry(back.model, "a")).toMatchObject({ dragging: false, offset: 0, running: true })
    const away = update(moved, Message.DragEnded({ id: "a", movement: -200, velocity: 0, width: 400 }), {
      transitionDuration: 100
    })
    expect(entry(away.model, "a")).toMatchObject({ dismissed: true, offset: -440 })
    expect(commandNames(away)).toEqual(["NotificationsWait"])
    const right = update(moved, Message.DragEnded({ id: "a", movement: 300, velocity: 0, width: 400 }))
    expect(entry(right.model, "a").offset).toBe(440)
    expect(update(away.model, Message.DismissElapsed({ id: "a" })).outMessages).toEqual([
      OutMessage.Closed({ id: "a" })
    ])
  })

  it("expands a stack while hovered, pinned or one of its notifications is hovered", () => {
    const model = update(empty, show({ id: "a", message: "a", position: "top-left" })).model
    expect(expanded(model, "top-left")).toBe(false)
    const group = update(model, Message.GroupHovered({ position: "top-left", hovered: true })).model
    expect(expanded(group, "top-left")).toBe(true)
    expect(update(group, Message.GroupHovered({ position: "top-left", hovered: false })).model.groupHovered).toEqual([])
    expect(update(group, Message.GroupHovered({ position: "top-right", hovered: true })).model.groupHovered).toEqual([
      "top-left",
      "top-right"
    ])
    expect(expanded(update(model, Message.Pinned({ position: Option.some("top-left") })).model, "top-left")).toBe(true)
    const hovered = update(model, Message.HoverStarted({ id: "a" })).model
    expect(expanded(hovered, "top-left")).toBe(true)
    expect(expanded(hovered, "bottom-right")).toBe(false)
    const plain = update(empty, show({ id: "b", message: "b" })).model
    expect(expanded(update(plain, Message.HoverStarted({ id: "b" })).model, "bottom-right")).toBe(true)
  })

  it("maps waits and transitions to its Messages, and defaults its context", () => {
    expect(timerElapsed("a", 2)()).toEqual(Message.TimerElapsed({ id: "a", timer: 2 }))
    expect(dismissElapsed("a")()).toEqual(Message.DismissElapsed({ id: "a" }))
    const inner = { _tag: "EndedAnimation" as const, generation: 1 }
    expect(gotTransition("a")(inner)).toEqual(Message.GotTransition({ id: "a", message: inner }))
    const model = showAll(empty, ["a"])
    expect(visibleEntries(model).map((item) => item.id)).toEqual(["a"])
    expect(renderedEntries(model).map((item) => item.id)).toEqual(["a"])
  })

  it("remembers measured heights", () => {
    const model = update(empty, show({ id: "a", message: "a" })).model
    expect(entry(update(model, Message.Measured({ id: "a", height: 72 })).model, "a").height).toEqual(Option.some(72))
  })
})

import { describe, expect, it } from "@effect/vitest"
import {
  actionId,
  actionsOf,
  close,
  completedReveal,
  gotModal,
  init,
  isOpened,
  listId,
  Message,
  open,
  OutMessage,
  searchId,
  selectIndex,
  toggle,
  update
} from "./model.ts"
import type { Model, SpotlightContext } from "./model.ts"

const context: SpotlightContext = {
  actions: [
    { id: "home", label: "Home" },
    { id: "docs", label: "Documentation" },
    { id: "stay", label: "Dashboard", closeSpotlightOnTrigger: false }
  ]
}

const empty = init({ id: "spot" })

const transition = (model: Model, tag: "CompletedWaitForPaint" | "EndedAnimation", ctx: SpotlightContext = context) =>
  update(
    model,
    Message.GotModal({
      message: {
        _tag: "GotTransition",
        message: { _tag: tag, generation: Number(Reflect.get(Object(model.modal), "transitionGeneration")) }
      }
    }),
    ctx
  )

const settle = (model: Model, ctx: SpotlightContext = context) =>
  transition(transition(model, "CompletedWaitForPaint", ctx).model, "EndedAnimation", ctx)

const opened = settle(update(empty, open(), context).model).model

describe("spotlight state, as Mantine's spotlight store", () => {
  it("names its parts and maps messages", () => {
    expect([actionId(empty, 2), listId(empty), searchId(empty)]).toEqual([
      "spot-action-2",
      "spot-actions",
      "spot-search"
    ])
    expect(gotModal({ _tag: "RequestedClose" })).toEqual(Message.GotModal({ message: { _tag: "RequestedClose" } }))
    expect(completedReveal()).toEqual(Message.CompletedReveal())
    expect(update(empty, completedReveal()).model).toBe(empty)
    expect(init({ id: "q", opened: true, query: "x" })).toMatchObject({ query: "x" })
  })

  it("opens, closes and toggles, reporting both", () => {
    const first = update(empty, open(), context)
    expect(first.outMessages).toEqual([OutMessage.SpotlightOpened()])
    expect(isOpened(first.model)).toBe(true)
    expect(update(first.model, toggle(), context).outMessages).toEqual([OutMessage.SpotlightClosed()])
    expect(isOpened(update(empty, toggle(), context).model)).toBe(true)
    expect(update(opened, close(), context).outMessages).toEqual([OutMessage.SpotlightClosed()])
  })

  it("selects with wrapping, as selectAction", () => {
    expect(selectIndex(-1, 3)).toBe(2)
    expect(selectIndex(3, 3)).toBe(0)
    expect(selectIndex(1, 3)).toBe(1)
    expect(selectIndex(0, 0)).toBe(-1)
    const next = update(opened, Message.SelectedNext(), context)
    expect(next.model.selected).toBe(0)
    expect(next.commands.map((command) => command.name)).toEqual(["SpotlightReveal"])
    expect(update(opened, Message.SelectedPrevious(), context).model.selected).toBe(0)
    expect(update(next.model, Message.SelectedPrevious(), context).model.selected).toBe(2)
    expect(update({ ...opened, query: "zzz" }, Message.SelectedNext(), context)).toMatchObject({
      model: { selected: -1 },
      commands: []
    })
  })

  it("filters on the query and selects the first action", () => {
    const typed = update(opened, Message.ChangedQuery({ query: "do" }), context)
    expect(typed.model).toMatchObject({ query: "do", selected: 0 })
    expect(typed.outMessages).toEqual([OutMessage.QueryChanged({ query: "do" })])
    expect(actionsOf(typed.model, context).map((action) => action.id)).toEqual(["docs"])
  })

  it("triggers the selected or clicked action and closes unless told not to", () => {
    const selected = update(opened, Message.SelectedNext(), context).model
    const enter = update(selected, Message.TriggeredSelected(), context)
    expect(enter.outMessages).toEqual([OutMessage.ActionTriggered({ id: "home" }), OutMessage.SpotlightClosed()])
    expect(update(opened, Message.TriggeredSelected(), context).model).toBe(opened)
    const stay = update(opened, Message.ClickedAction({ id: "stay" }), context)
    expect(stay.outMessages).toEqual([OutMessage.ActionTriggered({ id: "stay" })])
    expect(isOpened(stay.model)).toBe(true)
    expect(
      update(opened, Message.ClickedAction({ id: "home" }), { ...context, closeOnActionTrigger: false }).outMessages
    ).toEqual([OutMessage.ActionTriggered({ id: "home" })])
    expect(update(opened, Message.ClickedAction({ id: "nope" }), context).model).toBe(opened)
  })

  it("clears the query and selection once closed, unless asked to keep the query", () => {
    const typed = update(opened, Message.ChangedQuery({ query: "do" }), context).model
    const closing = update(typed, close(), context).model
    const done = settle(closing)
    expect(done.model).toMatchObject({ query: "", selected: -1 })
    expect(done.outMessages).toEqual([OutMessage.QueryChanged({ query: "" })])
    const kept = settle(closing, { ...context, clearQueryOnClose: false })
    expect(kept.model).toMatchObject({ query: "do", selected: -1 })
    expect(kept.outMessages).toEqual([])
    expect(settle(update(opened, close(), context).model).outMessages).toEqual([])
  })

  it("closes when the modal asks", () => {
    expect(update(opened, Message.GotModal({ message: { _tag: "RequestedClose" } }), context).outMessages).toEqual([
      OutMessage.SpotlightClosed()
    ])
  })
})

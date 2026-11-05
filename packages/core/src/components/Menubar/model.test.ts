import { describe, expect, it } from "@effect/vitest"
import * as FoldkitMenu from "@foldkit/ui/menu"
import { Effect, Option, Schema } from "effect"
import * as Command from "foldkit/command"
import { gotMenu, init, Message, OutMessage, targetId, update } from "./model.ts"
import type { MenubarContext, Model } from "./model.ts"

const entry = (label: string, disabled = false) => ({ label, first: 0, last: 2, disabled })

const Focus = Command.define("TestFocus", {
  args: { selector: Schema.String },
  messages: [Message.CompletedFocus],
  execute: () => Effect.succeed(Message.CompletedFocus())
})

const focusTarget = (selector: string) => Focus({ selector })

const context: MenubarContext = {
  entries: [entry("File"), entry("Edit"), entry("View", true), entry("Help")],
  focusTarget
}

const model = (): Model => init({ id: "bar", count: 4 })

const press = (state: Model, index: number, key: string, given: MenubarContext = context) =>
  update(state, Message.PressedKey({ index, key }), given)

const openAt = (state: Model, index: number) => press(state, index, "ArrowDown").model

describe("Menubar, as Mantine's", () => {
  it("makes one menu per entry", () => {
    expect(model().menus.map((menu) => menu.id)).toEqual(["bar-0", "bar-1", "bar-2", "bar-3"])
    expect(targetId(model(), 1)).toBe(FoldkitMenu.buttonId("bar-1"))
    expect(gotMenu(2)(FoldkitMenu.Message.Closed())).toEqual(
      Message.GotMenu({ index: 2, message: FoldkitMenu.Message.Closed() })
    )
  })

  it("moves focus between targets, skipping disabled ones and wrapping", () => {
    const next = press(model(), 1, "ArrowRight")
    expect(next.model.focused).toBe(3)
    expect(next.commands).toHaveLength(1)
    expect(press(model(), 3, "ArrowRight").model.focused).toBe(0)
    expect(press(model(), 0, "ArrowLeft").model.focused).toBe(3)
    expect(press(model(), 3, "ArrowRight", { ...context, loop: false }).commands).toEqual([])
    expect(press(model(), 0, "ArrowLeft", { ...context, dir: "rtl" }).model.focused).toBe(1)
    expect(press(model(), 0, "ArrowRight", { ...context, dir: "rtl" }).model.focused).toBe(3)
    expect(press(model(), 1, "Home").model.focused).toBe(0)
    expect(press(model(), 0, "End").model.focused).toBe(3)
    expect(press(model(), 0, "End", { entries: [entry("A", true)], focusTarget }).commands).toEqual([])
  })

  it("moves to the next target starting with a typed letter", () => {
    expect(press(model(), 0, "h").model.focused).toBe(3)
    expect(press(model(), 0, "v").commands).toEqual([])
    expect(press(model(), 0, "Tab").commands).toEqual([])
  })

  it("opens on the first or last item and switches the open menu", () => {
    const opened = openAt(model(), 1)
    expect(opened.menus[1]?.isOpen).toBe(true)
    expect(opened.menus[1]?.maybeActiveItemIndex).toEqual(Option.some(0))
    expect(press(model(), 0, "ArrowUp").model.menus[0]?.maybeActiveItemIndex).toEqual(Option.some(2))
    expect(press(model(), 0, "Enter").model.menus[0]?.isOpen).toBe(true)
    const switched = press(opened, 1, "ArrowRight").model
    expect(switched.menus[3]?.isOpen).toBe(true)
    expect(switched.focused).toBe(3)
    expect(
      press(opened, 1, "ArrowRight", { entries: [entry("File"), entry("Edit")], focusTarget }).model.menus[0]?.isOpen
    ).toBe(true)
    expect(
      press(opened, 1, "ArrowRight", { entries: [entry("File"), entry("Edit")], loop: false, focusTarget }).commands
    ).toEqual([])
  })

  it("opens on hover once a menu is open, or always with the hover trigger", () => {
    expect(update(model(), Message.Hovered({ index: 1 }), context).model.menus[1]?.isOpen).toBe(false)
    expect(
      update(model(), Message.Hovered({ index: 1 }), { ...context, trigger: "hover" }).model.menus[1]?.isOpen
    ).toBe(true)
    const opened = openAt(model(), 0)
    expect(update(opened, Message.Hovered({ index: 1 }), context).model.menus[1]?.isOpen).toBe(true)
    expect(update(opened, Message.Hovered({ index: 0 }), context).model).toBe(opened)
  })

  it("tracks focus and reports selected items", () => {
    expect(update(model(), Message.Focused({ index: 2 }), context).model.focused).toBe(2)
    expect(update(model(), Message.CompletedFocus(), context).commands).toEqual([])
    expect(
      update(model(), Message.GotMenu({ index: 0, message: FoldkitMenu.Message.CompletedFocusButton() }), context)
        .commands
    ).toEqual([])
    const opened = openAt(model(), 1)
    const selected = update(
      opened,
      Message.GotMenu({ index: 1, message: FoldkitMenu.Message.SelectedItem({ index: 0, item: "undo" }) }),
      context
    )
    expect(selected.outMessages).toEqual([OutMessage.Selected({ menu: 1, value: "undo" })])
    expect(selected.model.menus[1]?.isOpen).toBe(false)
  })
})

import { describe, expect, it } from "@effect/vitest"
import * as Popover from "@foldkit/ui/popover"
import { gotPopover, init, Message, OutMessage, update } from "./model.ts"
import type { ComboboxPopoverContext, Model } from "./model.ts"

const options = ["React", "Angular", "Vue"]

const single: ComboboxPopoverContext = { options, value: null }

const opened = (): Model => {
  const model = init({ id: "framework" })

  return { ...model, popover: Popover.open(model.popover).model }
}

describe("ComboboxPopover, as Mantine's", () => {
  it("moves the active option with wrap-around", () => {
    const first = update(opened(), Message.Moved({ direction: "next" }), single).model
    expect(first.active).toBe("React")
    expect(update(first, Message.Moved({ direction: "previous" }), single).model.active).toBe("Vue")
    expect(update(opened(), Message.Moved({ direction: "previous" }), single).model.active).toBe("Vue")
    expect(update(opened(), Message.Moved({ direction: "next" }), { ...single, options: [] }).model.active).toBeNull()
  })

  it("submits a single value, closes and deselects the chosen one", () => {
    const chosen = update(opened(), Message.Chose({ value: "Vue" }), single)
    expect(chosen.outMessages).toEqual([
      OutMessage.OptionSubmitted({ value: "Vue" }),
      OutMessage.Changed({ value: "Vue" }),
      OutMessage.Closed()
    ])
    expect(chosen.model.popover.isOpen).toBe(false)
    const again = update(opened(), Message.Chose({ value: "Vue" }), { ...single, value: "Vue" })
    expect(again.outMessages[1]).toEqual(OutMessage.Changed({ value: null }))
    const kept = update(opened(), Message.Chose({ value: "Vue" }), { ...single, value: "Vue", allowDeselect: false })
    expect(kept.outMessages[1]).toEqual(OutMessage.Changed({ value: "Vue" }))
  })

  it("toggles values when multiple and stays open", () => {
    const context = { ...single, multiple: true, value: ["React"] }
    const added = update(opened(), Message.Chose({ value: "Vue" }), context)
    expect(added.outMessages[1]).toEqual(OutMessage.ChangedMany({ value: ["React", "Vue"] }))
    expect(added.model.popover.isOpen).toBe(true)
    expect(added.model.active).toBe("Vue")
    const removed = update(opened(), Message.Chose({ value: "React" }), context)
    expect(removed.outMessages[1]).toEqual(OutMessage.ChangedMany({ value: [] }))
    const fromNothing = update(opened(), Message.Chose({ value: "Vue" }), { ...context, value: null })
    expect(fromNothing.outMessages[1]).toEqual(OutMessage.ChangedMany({ value: ["Vue"] }))
  })

  it("searches, resets the search after a choice and submits the active option on Enter", () => {
    const context = { ...single, searchable: true }
    const searched = update(opened(), Message.Searched({ value: "re" }), context)
    expect(searched.outMessages).toEqual([OutMessage.SearchChanged({ value: "re" })])
    const active = update(searched.model, Message.Moved({ direction: "next" }), context).model
    const entered = update(active, Message.PressedEnter(), context)
    expect(entered.model.search).toBe("")
    expect(entered.outMessages).toContainEqual(OutMessage.SearchChanged({ value: "" }))
    expect(update(searched.model, Message.PressedEnter(), context).outMessages).toEqual([])
  })

  it("follows the popover opening and closing", () => {
    const model = init({ id: "framework" })
    const clicked = update(model, Message.GotPopover({ message: Popover.Message.ClickedButton() }), {
      ...single,
      selectFirstOptionOnDropdownOpen: true
    })
    expect(clicked.outMessages).toEqual([OutMessage.Opened()])
    expect(clicked.model.active).toBe("React")
    expect(
      update(model, Message.GotPopover({ message: Popover.Message.ClickedButton() }), single).model.active
    ).toBeNull()
    const closed = update(clicked.model, Message.GotPopover({ message: Popover.Message.ClickedButton() }), single)
    expect(closed.outMessages).toEqual([OutMessage.Closed()])
    expect(closed.model.active).toBeNull()
    expect(
      update(model, Message.GotPopover({ message: Popover.Message.ClickedButton() }), {
        options: [],
        value: null,
        selectFirstOptionOnDropdownOpen: true
      }).model.active
    ).toBeNull()
    expect(gotPopover(Popover.Message.ClickedButton())).toEqual(
      Message.GotPopover({ message: Popover.Message.ClickedButton() })
    )
    const ignored = update(model, Message.GotPopover({ message: Popover.Message.CompletedFocusButton() }), single)
    expect(ignored.outMessages).toEqual([])
  })
})

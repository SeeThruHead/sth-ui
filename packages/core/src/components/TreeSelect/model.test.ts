import * as FoldkitCombobox from "@foldkit/ui/combobox"
import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import {
  ancestorsOf,
  checkedToValue,
  expandToLeafChecked,
  flattenTreeSelectData,
  init,
  internalChecked,
  labelOf,
  Message,
  nodeState,
  OutMessage,
  update,
  visibleNodes
} from "./model.ts"
import type { Model, TreeSelectContext, TreeSelectNode } from "./model.ts"

const data: ReadonlyArray<TreeSelectNode> = [
  {
    value: "fruits",
    label: "Fruits",
    children: [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" }
    ]
  },
  {
    value: "veg",
    label: "Vegetables",
    children: [
      {
        value: "greens",
        label: "Greens",
        children: [
          { value: "kale", label: "Kale" },
          { value: "spinach", label: "Spinach" }
        ]
      },
      { value: "carrot", label: "Carrot" }
    ]
  },
  { value: "lazy", label: "Lazy", hasChildren: true },
  { value: "bread", label: "Bread" }
]

const { Message: Combo } = FoldkitCombobox

const values = (nodes: ReadonlyArray<{ readonly node: { readonly value: string } }>) =>
  nodes.map((flat) => flat.node.value)

const select = (item: string) =>
  Message.GotCombobox({ message: Combo.SelectedItem({ item, displayText: item, wasSelected: false }) })

const toggle = Message.GotCombobox({
  message: Combo.PressedToggleButton({ restingInputValue: "", isClearable: false })
})

const opened = (model: Model, context: TreeSelectContext) => update(model, toggle, context).model

const activate = (model: Model, index: number, context: TreeSelectContext) =>
  update(
    model,
    Message.GotCombobox({
      message: Combo.ActivatedItem({ index, activationTrigger: "Keyboard", maybeImmediateSelection: Option.none() })
    }),
    context
  ).model

const typed = (model: Model, value: string): Model => ({ ...model, combobox: { ...model.combobox, inputValue: value } })

describe("TreeSelect helpers", () => {
  it("flattens the visible nodes with line guides", () => {
    const flat = flattenTreeSelectData(data, { veg: true, greens: true, lazy: true })
    expect(values(flat)).toEqual(["fruits", "veg", "greens", "kale", "spinach", "carrot", "lazy", "bread"])
    expect(flat[3]).toMatchObject({ level: 3, parent: "greens", lineGuides: [true], isLastChild: false })
    expect(flat[2]).toMatchObject({ level: 2, hasChildren: true, expanded: true, lineGuides: [] })
    expect(flat[6]).toMatchObject({ hasChildren: true, expanded: true })
    expect(flat[7]).toMatchObject({ hasChildren: false, isLastChild: true })
  })

  it("turns checked leaves into values by strategy", () => {
    expect(expandToLeafChecked(["veg", "apple", "kale"], data)).toEqual(["kale", "spinach", "carrot", "apple"])
    const checked = ["kale", "spinach", "apple"]
    expect(checkedToValue(checked, data, "child")).toBe(checked)
    expect(checkedToValue(checked, data, "all")).toEqual(["apple", "kale", "spinach", "greens"])
    expect(checkedToValue(checked, data, "parent")).toEqual(["apple", "greens"])
    expect(checkedToValue([], data, "parent")).toEqual([])
    expect(ancestorsOf("spinach", data)).toEqual(Option.some(["veg", "greens"]))
    expect(ancestorsOf("missing", data)).toEqual(Option.none())
    expect(labelOf("kale", data)).toBe("Kale")
    expect(labelOf("bread", data)).toBe("Bread")
    expect(labelOf("missing", data)).toBe("missing")
  })

  it("starts with Mantine's expanded state and search text", () => {
    expect(init({ id: "t", data }).expanded["veg"]).toBe(false)
    expect(init({ id: "t", data, defaultExpandAll: true }).expanded["greens"]).toBe(true)
    expect(init({ id: "t", data, defaultExpandedValues: ["veg"] }).expanded["veg"]).toBe(true)
    expect(init({ id: "t", data, value: ["kale"] }).combobox.inputValue).toBe("Kale")
    expect(init({ id: "t", data, value: ["kale"], mode: "single" }).combobox.inputValue).toBe("Kale")
    expect(init({ id: "t", data, value: ["kale"], mode: "multiple" }).combobox.inputValue).toBe("")
    expect(init({ id: "t", data }).combobox.inputValue).toBe("")
    expect(init({ id: "t", data, value: ["kale"], defaultSearchValue: "ka" }).combobox.inputValue).toBe("ka")
  })

  it("knows each node's state in every mode", () => {
    expect(nodeState("apple", { data, value: ["apple"] })).toEqual({
      selected: true,
      checked: false,
      indeterminate: false
    })
    const checkbox = { data, value: ["kale"], mode: "checkbox" as const }
    expect(internalChecked(checkbox)).toEqual(["kale"])
    expect(internalChecked({ data, value: ["kale"] })).toEqual([])
    expect(nodeState("greens", checkbox)).toEqual({ selected: false, checked: false, indeterminate: true })
    expect(nodeState("kale", checkbox).checked).toBe(true)
    const strict = { ...checkbox, value: ["greens"], checkStrictly: true }
    expect(internalChecked(strict)).toEqual(["greens"])
    expect(nodeState("greens", strict)).toEqual({ selected: false, checked: true, indeterminate: false })
    expect(nodeState("kale", strict).checked).toBe(false)
  })
})

describe("TreeSelect single mode", () => {
  const context = { data, value: [] }

  it("selects, closes and shows the label", () => {
    const open = opened(init({ id: "t", data }), context)
    expect(open.combobox.isOpen).toBe(true)
    const result = update(open, select("apple"), context)
    expect(result.outMessages).toEqual([
      OutMessage.Changed({ value: "apple", values: ["apple"] }),
      OutMessage.DropdownClosed()
    ])
    expect(result.model.combobox.isOpen).toBe(false)
    expect(result.model.combobox.inputValue).toBe("Apple")
    const again = update(opened(result.model, context), select("apple"), { data, value: ["apple"] })
    expect(again.outMessages[0]).toEqual(OutMessage.Changed({ value: null, values: [] }))
    expect(again.model.combobox.inputValue).toBe("")
    const kept = update(open, select("apple"), {
      data,
      value: ["apple"],
      allowDeselect: false,
      clearSearchOnChange: false
    })
    expect(kept.outMessages[0]).toEqual(OutMessage.Changed({ value: "apple", values: ["apple"] }))
    expect(kept.model.combobox.inputValue).toBe("")
  })

  it("expands parents instead of selecting them with expandOnClick", () => {
    const open = opened(init({ id: "t", data }), context)
    const result = update(open, select("fruits"), { ...context, expandOnClick: true })
    expect(result.model.expanded["fruits"]).toBe(true)
    expect(result.outMessages).toEqual([OutMessage.ExpandedChanged({ values: ["fruits"] })])
    expect(update(open, select("bread"), { ...context, expandOnClick: true }).outMessages[0]?._tag).toBe("Changed")
  })

  it("ignores the selection a chevron press causes", () => {
    const open = opened(init({ id: "t", data }), context)
    const pressed = update(open, Message.PressedChevron({ value: "veg" }), context)
    expect(pressed.model.expanded["veg"]).toBe(true)
    expect(pressed.model.skip).toBe("veg")
    const ignored = update(pressed.model, select("veg"), context)
    expect(ignored.outMessages).toEqual([])
    expect(ignored.model.skip).toBeNull()
    expect(ignored.model.combobox.isOpen).toBe(true)
  })

  it("filters while searching but not on the selected label", () => {
    const searchable = { data, value: ["kale"], searchable: true }
    const model = init({ id: "t", data, value: ["kale"] })
    expect(values(visibleNodes(model, searchable))).toEqual(["fruits", "veg", "lazy", "bread"])
    expect(values(visibleNodes(typed(model, "spin"), searchable))).toEqual(["veg", "greens", "spinach"])
    expect(values(visibleNodes(typed(model, "spin"), { data, value: [] }))).toEqual(["fruits", "veg", "lazy", "bread"])
    expect(values(visibleNodes(typed(model, ""), { data, value: [], searchable: true }))).toEqual([
      "fruits",
      "veg",
      "lazy",
      "bread"
    ])
    const open = update(model, toggle, searchable)
    expect(open.model.expanded["greens"]).toBe(true)
    expect(open.outMessages).toEqual([OutMessage.DropdownOpened()])
    expect(
      update(init({ id: "t", data }), toggle, { data, value: ["missing"], searchable: true }).model.expanded["veg"]
    ).toBe(false)
  })

  it("moves through the tree with the arrow keys", () => {
    const open = opened(init({ id: "t", data, defaultExpandedValues: ["veg"] }), context)
    const press = (model: Model, key: string) => update(model, Message.PressedKey({ key }), context)
    expect(press(open, "ArrowRight").model).toBe(open)
    const onVeg = activate(open, 1, context)
    expect(press(onVeg, "ArrowRight").model).toBe(onVeg)
    expect(press(onVeg, "ArrowLeft").model.expanded["veg"]).toBe(false)
    const onGreens = activate(onVeg, 2, context)
    expect(press(onGreens, "ArrowRight").model.expanded["greens"]).toBe(true)
    const toParent = press(onGreens, "ArrowLeft").model
    expect(toParent.combobox.maybeActiveItemIndex).toEqual(Option.some(1))
    const onFruits = activate(onVeg, 0, context)
    expect(press(onFruits, "ArrowLeft").model).toBe(onFruits)
    expect(
      press({ ...onGreens, combobox: { ...onGreens.combobox, isOpen: false } }, "ArrowLeft").model.expanded["veg"]
    ).toBe(true)
    const searching = { ...context, value: [], searchable: true }
    const filtered = activate(typed(open, "kale"), 2, searching)
    expect(
      update(filtered, Message.PressedKey({ key: "ArrowLeft" }), { ...searching, data: data.slice(0, 1) }).model
    ).toBe(filtered)
  })

  it("clears", () => {
    const synced = init({ id: "t", data })
    expect(update(synced, Message.SyncedOptions(), context).model).toBe(synced)
    const result = update(typed(init({ id: "t", data }), "Kale"), Message.Cleared(), context)
    expect(result.model.combobox.inputValue).toBe("")
    expect(result.outMessages).toEqual([OutMessage.Changed({ value: null, values: [] }), OutMessage.Cleared()])
  })
})

describe("TreeSelect multiple mode", () => {
  const context = { data, value: ["apple"], mode: "multiple" as const }

  it("toggles values up to maxValues", () => {
    const open = typed(opened(init({ id: "t", data }), context), "a")
    const added = update(open, select("banana"), context)
    expect(added.outMessages).toEqual([OutMessage.Changed({ value: "apple", values: ["apple", "banana"] })])
    expect(added.model.combobox.isOpen).toBe(true)
    expect(added.model.combobox.inputValue).toBe("")
    const removed = update(open, select("apple"), { ...context, clearSearchOnChange: false })
    expect(removed.outMessages).toEqual([
      OutMessage.Changed({ value: null, values: [] }),
      OutMessage.Removed({ value: "apple" })
    ])
    expect(removed.model.combobox.inputValue).toBe("a")
    expect(update(open, select("banana"), { ...context, maxValues: 1 }).outMessages).toEqual([])
    expect(update(open, select("fruits"), { ...context, expandOnClick: true }).model.expanded["fruits"]).toBe(true)
  })

  it("removes pills, clears the last value with Backspace and opens with Space", () => {
    const model = init({ id: "t", data })
    const pill = update(model, Message.RemovedPill({ value: "apple" }), context)
    expect(pill.outMessages).toEqual([
      OutMessage.Changed({ value: null, values: [] }),
      OutMessage.Removed({ value: "apple" })
    ])
    expect(pill.model.ignoreClick).toBe(true)
    const click = update(pill.model, Message.ClickedBox(), context)
    expect(click.model.ignoreClick).toBe(false)
    expect(click.model.combobox.isOpen).toBe(false)
    expect(update(click.model, Message.ClickedBox(), context).model.combobox.isOpen).toBe(true)
    const back = update(model, Message.PressedKey({ key: "Backspace" }), { ...context, value: ["apple", "kale"] })
    expect(back.outMessages).toEqual([
      OutMessage.Changed({ value: "apple", values: ["apple"] }),
      OutMessage.Removed({ value: "kale" })
    ])
    expect(update(model, Message.PressedKey({ key: "Backspace" }), { ...context, value: [] }).outMessages).toEqual([])
    expect(update(typed(model, "x"), Message.PressedKey({ key: "Backspace" }), context).outMessages).toEqual([])
    expect(update(model, Message.PressedKey({ key: "Backspace" }), { data, value: ["apple"] }).outMessages).toEqual([])
    expect(update(model, Message.PressedKey({ key: "Enter" }), context).model).toBe(model)
    expect(update(model, Message.PressedKey({ key: " " }), context).model.combobox.isOpen).toBe(true)
    expect(update(model, Message.PressedKey({ key: " " }), { ...context, searchable: true }).model).toBe(model)
    expect(update(model, Message.PressedKey({ key: " " }), { data, value: [] }).model).toBe(model)
    const searching = { ...context, searchable: true }
    const open = opened(model, searching)
    expect(update(open, Message.ClickedBox(), searching).model).toBe(open)
  })
})

describe("TreeSelect checkbox mode", () => {
  const context = { data, value: ["apple"], mode: "checkbox" as const }

  it("checks parents with their children", () => {
    const open = opened(init({ id: "t", data }), context)
    expect(update(open, select("fruits"), context).outMessages).toEqual([
      OutMessage.Changed({ value: "apple", values: ["apple", "banana"] })
    ])
    expect(update(open, select("fruits"), { ...context, value: ["fruits"] }).outMessages).toEqual([
      OutMessage.Changed({ value: null, values: [] })
    ])
    expect(update(open, select("greens"), { ...context, checkedStrategy: "parent" }).outMessages).toEqual([
      OutMessage.Changed({ value: "apple", values: ["apple", "greens"] })
    ])
    expect(update(open, select("greens"), { ...context, maxValues: 2 }).outMessages).toEqual([])
    expect(update(open, select("apple"), { ...context, maxValues: 1 }).outMessages[0]?._tag).toBe("Changed")
  })

  it("checks one node at a time with checkStrictly", () => {
    const strict = { ...context, checkStrictly: true }
    const open = opened(init({ id: "t", data }), strict)
    expect(update(open, select("fruits"), strict).outMessages).toEqual([
      OutMessage.Changed({ value: "apple", values: ["apple", "fruits"] })
    ])
    expect(update(open, select("apple"), strict).outMessages).toEqual([OutMessage.Changed({ value: null, values: [] })])
    expect(update(open, Message.RemovedPill({ value: "apple" }), strict).outMessages[0]).toEqual(
      OutMessage.Changed({ value: null, values: [] })
    )
  })

  it("expands a checked parent with expandOnClick once", () => {
    const open = opened(init({ id: "t", data }), context)
    const expanding = { ...context, expandOnClick: true }
    const result = update(open, select("veg"), expanding)
    expect(result.outMessages).toEqual([
      OutMessage.Changed({ value: "apple", values: ["apple", "kale", "spinach", "carrot"] }),
      OutMessage.ExpandedChanged({ values: ["veg"] })
    ])
    expect(update(result.model, select("veg"), expanding).model.expanded["veg"]).toBe(true)
    expect(update(open, select("apple"), expanding).outMessages).toHaveLength(1)
  })

  it("removes a parent's pill with its children", () => {
    const result = update(init({ id: "t", data }), Message.RemovedPill({ value: "greens" }), {
      ...context,
      value: ["kale", "spinach", "apple"]
    })
    expect(result.outMessages[0]).toEqual(OutMessage.Changed({ value: "apple", values: ["apple"] }))
  })
})

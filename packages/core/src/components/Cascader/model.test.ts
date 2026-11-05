import { describe, expect, it } from "@effect/vitest"
import * as Popover from "@foldkit/ui/popover"
import {
  columnsOf,
  defaultFilter,
  flattenPaths,
  gotPopover,
  hasChildren,
  init,
  isCascaderKey,
  labelOf,
  Message,
  OutMessage,
  pathOptions,
  update
} from "./model.ts"
import type { CascaderContext, CascaderOption, Model } from "./model.ts"

const data: ReadonlyArray<CascaderOption> = [
  {
    value: "asia",
    label: "Asia",
    children: [
      {
        value: "jp",
        label: "Japan",
        children: [
          { value: "tokyo", label: "Tokyo" },
          { value: "osaka", label: "Osaka" }
        ]
      }
    ]
  },
  {
    value: "europe",
    label: "Europe",
    children: [
      { value: "fr", label: "France", disabled: true, children: [{ value: "paris", label: "Paris" }] },
      { value: "de", label: "Germany", children: [{ value: "berlin", label: "Berlin" }] }
    ]
  },
  { value: "antarctica" },
  { value: "moon", children: [{ value: "base", disabled: true }] }
]

const context: CascaderContext = { data, value: null }

const opened = (value: ReadonlyArray<string> = []): Model => {
  const model = init({ id: "region", value })

  return { ...model, popover: Popover.open(model.popover).model }
}

const press = (model: Model, key: string, given: CascaderContext = context) =>
  update(model, Message.PressedKey({ key }), given)

describe("Cascader helpers, as Mantine's", () => {
  it("builds one column per highlighted option without expanding the deepest", () => {
    expect(columnsOf(data, []).map((column) => column.map((option) => option.value))).toEqual([
      ["asia", "europe", "antarctica", "moon"]
    ])
    expect(columnsOf(data, ["asia"])).toHaveLength(1)
    expect(columnsOf(data, ["asia", "jp"]).map((column) => column.map((option) => option.value))).toEqual([
      ["asia", "europe", "antarctica", "moon"],
      ["jp"]
    ])
    expect(columnsOf(data, ["antarctica", "x", "y"])).toHaveLength(1)
    expect(columnsOf(data, ["missing", "x"])).toHaveLength(1)
    expect(hasChildren({ value: "x" })).toBe(false)
    expect(hasChildren({ value: "x", children: [] })).toBe(false)
  })

  it("flattens every path with disabled ancestors", () => {
    const paths = flattenPaths(data)
    expect(paths.map((entry) => entry.path.join("/"))).toContain("europe/fr/paris")
    expect(paths.find((entry) => entry.path.join("/") === "europe/fr/paris")?.disabled).toBe(true)
    expect(paths.find((entry) => entry.path.join("/") === "asia")?.leaf).toBe(false)
    expect(paths).toHaveLength(12)
  })

  it("finds the options along a value", () => {
    expect(pathOptions(data, ["asia", "jp", "tokyo"]).map(labelOf)).toEqual(["Asia", "Japan", "Tokyo"])
    expect(pathOptions(data, ["asia", "missing", "tokyo"]).map(labelOf)).toEqual(["Asia"])
    expect(pathOptions(data, null)).toEqual([])
    expect(labelOf({ value: "plain" })).toBe("plain")
    expect(defaultFilter(" TOK ", pathOptions(data, ["asia", "jp", "tokyo"]))).toBe(true)
    expect(isCascaderKey("Enter")).toBe(true)
    expect(isCascaderKey("a")).toBe(false)
  })
})

describe("Cascader navigation, as Mantine's useCascader", () => {
  it("expands an option on click and selects a leaf, closing the dropdown", () => {
    const expanded = update(opened(), Message.ClickedOption({ level: 0, value: "asia" }), context)
    expect(expanded.model.active).toEqual(["asia", "jp"])
    expect(expanded.outMessages).toEqual([])
    const leaf = update(opened(["asia", "jp", "tokyo"]), Message.ClickedOption({ level: 2, value: "osaka" }), context)
    expect(leaf.outMessages).toEqual([OutMessage.Changed({ value: ["asia", "jp", "osaka"] }), OutMessage.Closed()])
    expect(update(opened(), Message.ClickedOption({ level: 0, value: "missing" }), context).outMessages).toEqual([])
  })

  it("selects parents with changeOnSelect, keeps open without closeOnSelect and deselects", () => {
    const parent = update(opened(), Message.ClickedOption({ level: 0, value: "europe" }), {
      ...context,
      changeOnSelect: true
    })
    expect(parent.model.active).toEqual(["europe", "de"])
    expect(parent.outMessages[0]).toEqual(OutMessage.Changed({ value: ["europe"] }))
    const kept = update(opened(), Message.ClickedOption({ level: 0, value: "antarctica" }), {
      ...context,
      closeOnSelect: false
    })
    expect(kept.model.popover.isOpen).toBe(true)
    const again = update(opened(), Message.ClickedOption({ level: 0, value: "antarctica" }), {
      ...context,
      value: ["antarctica"]
    })
    expect(again.outMessages[0]).toEqual(OutMessage.Changed({ value: null }))
    const locked = update(opened(), Message.ClickedOption({ level: 0, value: "antarctica" }), {
      ...context,
      value: ["antarctica"],
      allowDeselect: false
    })
    expect(locked.outMessages[0]).toEqual(OutMessage.Changed({ value: ["antarctica"] }))
    const other = update(opened(), Message.ClickedOption({ level: 0, value: "antarctica" }), {
      ...context,
      value: ["asia", "jp"]
    })
    expect(other.outMessages[0]).toEqual(OutMessage.Changed({ value: ["antarctica"] }))
  })

  it("expands on hover with the hover trigger only", () => {
    const hover = { ...context, expandTrigger: "hover" as const }
    expect(update(opened(), Message.HoveredOption({ level: 0, value: "asia" }), context).model.active).toEqual([])
    expect(update(opened(), Message.HoveredOption({ level: 0, value: "asia" }), hover).model.active).toEqual([
      "asia",
      "jp"
    ])
    expect(update(opened(), Message.HoveredOption({ level: 0, value: "antarctica" }), hover).model.active).toEqual([
      "antarctica"
    ])
    expect(update(opened(), Message.HoveredOption({ level: 0, value: "missing" }), hover).model.active).toEqual([])
  })

  it("moves with the arrow keys, skipping disabled options, and chooses with Enter", () => {
    const down = press(opened(), "ArrowDown").model
    expect(down.active).toEqual(["asia"])
    expect(press(down, "ArrowUp").model.active).toEqual(["asia"])
    expect(press(opened(), "ArrowUp").model.active).toEqual(["moon"])
    const right = press(down, "ArrowRight").model
    expect(right.active).toEqual(["asia", "jp"])
    expect(press(right, "ArrowLeft").model.active).toEqual(["asia"])
    expect(press(down, "ArrowLeft").model.active).toEqual(["asia"])
    expect(press(opened(["europe", "de"]), "ArrowUp").model.active).toEqual(["europe", "de"])
    expect(press(opened(["antarctica"]), "ArrowRight").model.active).toEqual(["antarctica"])
    expect(press(opened(["asia"]), "ArrowLeft", { ...context, dir: "rtl" }).model.active).toEqual(["asia", "jp"])
    expect(press(opened(["asia", "jp"]), "ArrowRight", { ...context, dir: "rtl" }).model.active).toEqual(["asia"])
    expect(press(opened(["antarctica"]), "Enter").outMessages[0]).toEqual(OutMessage.Changed({ value: ["antarctica"] }))
    expect(press(opened(), "Enter").outMessages).toEqual([])
    expect(press(opened(["asia"]), "Tab").model.active).toEqual(["asia"])
    expect(press(opened(["moon"]), "ArrowRight").model.active).toEqual(["moon"])
    expect(press(opened(["missing", "x", "y"]), "ArrowDown").model.active).toEqual(["missing", "x", "y"])
  })

  it("searches, chooses a path, clears and follows the popover", () => {
    expect(update(opened(), Message.Searched({ value: "tok" }), context).outMessages).toEqual([
      OutMessage.SearchChanged({ value: "tok" })
    ])
    const path = update(opened(), Message.ChosePath({ path: ["asia", "jp", "tokyo"] }), context)
    expect(path.outMessages[0]).toEqual(OutMessage.Changed({ value: ["asia", "jp", "tokyo"] }))
    expect(update(opened(["asia"]), Message.Cleared(), context).outMessages).toEqual([
      OutMessage.Changed({ value: null })
    ])
    const model = init({ id: "region" })
    const open = update(model, gotPopover(Popover.Message.ClickedButton()), { ...context, value: ["europe", "de"] })
    expect(open.model.active).toEqual(["europe", "de"])
    expect(open.outMessages).toEqual([OutMessage.Opened()])
    const closed = update({ ...open.model, search: "x" }, gotPopover(Popover.Message.ClickedButton()), context)
    expect(closed.model.search).toBe("")
    expect(update(model, gotPopover(Popover.Message.CompletedFocusButton()), context).outMessages).toEqual([])
    expect(init({ id: "x" }).active).toEqual([])
    expect(update(model, gotPopover(Popover.Message.ClickedButton()), context).model.active).toEqual([])
  })
})

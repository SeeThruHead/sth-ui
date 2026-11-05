import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import { init, Message, OutMessage, setActiveTab, setExpanded, update } from "./model.ts"

const names = (commands: ReadonlyArray<unknown>) => commands.map((command) => Reflect.get(Object(command), "name"))

describe("code highlight state, as Mantine's CodeHighlight", () => {
  it("starts expanded unless told otherwise", () => {
    expect(init({ id: "c" }).expanded).toBe(true)
    expect(init({ id: "c", expanded: false }).expanded).toBe(false)
    expect(setExpanded(init({ id: "c" }), false).expanded).toBe(false)
  })

  it("toggles and shows the code, reporting the change", () => {
    const collapsed = init({ id: "c", expanded: false })
    expect(update(collapsed, Message.ToggledExpanded())).toEqual({
      model: { ...collapsed, expanded: true },
      commands: [],
      outMessages: [OutMessage.ExpandedChanged({ expanded: true })]
    })
    expect(update(collapsed, Message.ShowedCode()).model.expanded).toBe(true)
  })

  it("copies and shows the copied state for a while", () => {
    const model = init({ id: "c" })
    expect(names(update(model, Message.Copied({ target: "code", text: "x", timeout: 2000 })).commands)).toEqual([
      "CodeHighlightCopyText"
    ])
    const done = update(model, Message.CopyDone({ target: "code", timeout: 2000 }))
    expect(done.model.copied).toEqual(Option.some("code"))
    expect(names(done.commands)).toEqual(["CodeHighlightExpireCopy"])
    expect(update(done.model, Message.CopyExpired({ target: "other" })).model.copied).toEqual(Option.some("code"))
    expect(update(done.model, Message.CopyExpired({ target: "code" })).model.copied).toEqual(Option.none())
    expect(update(model, Message.CopyFailed()).model).toBe(model)
  })

  it("switches tabs and reports them", () => {
    const model = init({ id: "c", activeTab: 1 })
    expect(model.activeTab).toBe(1)
    expect(init({ id: "c" }).activeTab).toBe(0)
    expect(update(model, Message.ChoseTab({ index: 2 }))).toEqual({
      model: { ...model, activeTab: 2 },
      commands: [],
      outMessages: [OutMessage.TabChanged({ index: 2 })]
    })
    expect(setActiveTab(model, 0).activeTab).toBe(0)
  })
})

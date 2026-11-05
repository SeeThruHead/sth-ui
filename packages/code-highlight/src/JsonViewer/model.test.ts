import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import { serializePath } from "./jsonValue.ts"
import { allTarget, init, Message, OutMessage, setExpandedPaths, update } from "./model.ts"

const value = { user: { name: "a", tags: ["x"] }, list: [1, 2] }

const names = (commands: ReadonlyArray<unknown>) => commands.map((command) => Reflect.get(Object(command), "name"))

describe("json viewer state, as Mantine's JsonViewer", () => {
  it("expands to the default depth, or takes the given paths", () => {
    expect(init({ id: "j", value }).expanded).toEqual([])
    expect(init({ id: "j", value, defaultExpandDepth: 2 }).expanded).toEqual(["user", "list"])
    expect(
      init({ id: "j", value: { list: [1, 2, 3] }, defaultExpandDepth: 3, groupArraysAfterLength: 2 }).expanded
    ).toEqual(["list", serializePath(["list", "[0...1]"]), serializePath(["list", "[2...2]"])])
    expect(init({ id: "j", value, expandedPaths: ["list"] }).expanded).toEqual(["list"])
  })

  it("toggles paths and reports them, unless everything is expanded", () => {
    const model = init({ id: "j", value })
    const opened = update(model, Message.Toggled({ path: "user" }))
    expect(opened.outMessages).toEqual([OutMessage.ExpandedPathsChanged({ paths: ["user"] })])
    expect(update(opened.model, Message.Toggled({ path: "user" })).model.expanded).toEqual([])
    expect(update(model, Message.Toggled({ path: "user" }), { allExpanded: true }).outMessages).toEqual([])
    expect(update(model, Message.ExpandedAll({ paths: ["user", "list"] })).model.expanded).toEqual(["user", "list"])
    expect(update(opened.model, Message.CollapsedAll()).outMessages).toEqual([
      OutMessage.ExpandedPathsChanged({ paths: [] })
    ])
    expect(setExpandedPaths(model, ["list"]).expanded).toEqual(["list"])
  })

  it("shows more of a long string and reports selections", () => {
    const model = init({ id: "j", value })
    const longer = update(model, Message.ToggledString({ path: "user\u0000name" }))
    expect(longer.model.strings).toEqual(["user\u0000name"])
    expect(update(longer.model, Message.ToggledString({ path: "user\u0000name" })).model.strings).toEqual([])
    expect(update(model, Message.Selected({ path: ["user", "name"] })).outMessages).toEqual([
      OutMessage.ValueSelected({ path: ["user", "name"] })
    ])
  })

  it("copies, shows the copied state for a while, and ignores a failure", () => {
    const model = init({ id: "j", value })
    expect(names(update(model, Message.Copied({ target: allTarget, text: "{}", timeout: 2000 })).commands)).toEqual([
      "CodeHighlightCopyText"
    ])
    const done = update(model, Message.CopyDone({ target: "user", timeout: 1000 }))
    expect(done.model.copied).toEqual(Option.some("user"))
    expect(names(done.commands)).toEqual(["CodeHighlightExpireCopy"])
    expect(update(done.model, Message.CopyExpired({ target: "list" })).model.copied).toEqual(Option.some("user"))
    expect(update(done.model, Message.CopyExpired({ target: "user" })).model.copied).toEqual(Option.none())
    expect(update(model, Message.CopyFailed())).toEqual({ model, commands: [], outMessages: [] })
  })
})

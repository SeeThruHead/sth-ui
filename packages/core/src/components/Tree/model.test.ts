import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import {
  flattenTreeData,
  defaultTreeNodeFilter,
  dropPosition,
  filterTreeData,
  findTreeNode,
  flatValues,
  getAllCheckedNodes,
  getAllChildrenNodes,
  getChildrenNodesValues,
  getTreeExpandedState,
  handledKeys,
  init,
  isDescendant,
  isNodeChecked,
  isNodeIndeterminate,
  mergeAsyncChildren,
  Message,
  moveTreeNode,
  nodeChecked,
  nodeHasChildren,
  nodeIndeterminate,
  nodeLabelText,
  OutMessage,
  update,
  valuesRange
} from "./model.ts"

const data = [
  {
    value: "src",
    children: [
      { value: "src/components", children: [{ value: "src/a.tsx" }, { value: "src/b.tsx" }] },
      { value: "src/index.ts" }
    ]
  },
  { value: "package.json" },
  { value: "lazy", hasChildren: true }
]

const context = { data }

describe("Tree helpers", () => {
  it("walks, finds and flattens nodes", () => {
    expect(flatValues(data)).toEqual([
      "src",
      "src/components",
      "src/a.tsx",
      "src/b.tsx",
      "src/index.ts",
      "package.json",
      "lazy"
    ])
    expect(Option.map(findTreeNode("src/b.tsx", data), (node) => node.value)).toEqual(Option.some("src/b.tsx"))
    expect(findTreeNode("missing", data)).toEqual(Option.none())
    expect(getChildrenNodesValues("src", data)).toEqual(["src/a.tsx", "src/b.tsx", "src/index.ts"])
    expect(getChildrenNodesValues("missing", data)).toEqual([])
    expect(getAllChildrenNodes(data)).toEqual(["src/a.tsx", "src/b.tsx", "src/index.ts", "package.json", "lazy"])
    expect(nodeHasChildren({ value: "lazy", hasChildren: true })).toBe(true)
    expect(nodeHasChildren({ value: "leaf" })).toBe(false)
  })

  it("works out checked and indeterminate parents", () => {
    expect(
      getAllCheckedNodes(data, ["src/a.tsx"]).map((node) => [node.value, node.checked, node.indeterminate])
    ).toEqual([
      ["src/a.tsx", true, false],
      ["src/components", false, true],
      ["src", false, true]
    ])
    expect(getAllCheckedNodes(data, ["package.json"]).map((node) => node.value)).toEqual(["package.json"])
    const all = ["src/a.tsx", "src/b.tsx", "src/index.ts"]
    expect(isNodeChecked("src", data, all)).toBe(true)
    expect(isNodeChecked("src", data, [])).toBe(false)
    expect(isNodeChecked("src/a.tsx", data, all)).toBe(true)
    expect(isNodeChecked("src", data, ["src/a.tsx"])).toBe(false)
    expect(isNodeIndeterminate("src", data, ["src/a.tsx"])).toBe(true)
    expect(isNodeIndeterminate("src", data, [])).toBe(false)
  })

  it("builds expanded states and value ranges", () => {
    expect(getTreeExpandedState(data, ["src"])["src"]).toBe(true)
    expect(getTreeExpandedState(data, ["src"])["package.json"]).toBe(false)
    expect(Object.values(getTreeExpandedState(data, "*")).every(Boolean)).toBe(true)
    expect(valuesRange("src/b.tsx", "src", flatValues(data))).toEqual([
      "src",
      "src/components",
      "src/a.tsx",
      "src/b.tsx"
    ])
    expect(valuesRange(null, "src", flatValues(data))).toEqual([])
    expect(handledKeys.has(" ")).toBe(true)
  })
})

describe("Tree model", () => {
  it("starts from the initial states", () => {
    const model = init({
      id: "tree",
      data,
      initialExpandedState: { src: true },
      initialCheckedState: ["src/components"]
    })
    expect(model.expanded["src"]).toBe(true)
    expect(model.expanded["package.json"]).toBe(false)
    expect(model.checked).toEqual(["src/a.tsx", "src/b.tsx"])
    expect(init({ id: "tree", checkStrictly: true, initialCheckedState: ["src"] }).checked).toEqual(["src"])
    expect(init({ id: "tree" }).expanded).toEqual({})
  })

  it("expands and collapses, reporting real changes only", () => {
    const model = init({ id: "tree", data })
    const opened = update(model, Message.ToggledExpanded({ value: "src" }), context)
    expect(opened.outMessages).toEqual([OutMessage.NodeExpanded({ value: "src" })])
    expect(update(opened.model, Message.Expanded({ value: "src" }), context).outMessages).toEqual([])
    expect(update(opened.model, Message.Collapsed({ value: "src" }), context).outMessages).toEqual([
      OutMessage.NodeCollapsed({ value: "src" })
    ])
    expect(Object.values(update(model, Message.ExpandedAll(), context).model.expanded).every(Boolean)).toBe(true)
    expect(Object.values(update(opened.model, Message.CollapsedAll(), context).model.expanded).some(Boolean)).toBe(
      false
    )
    expect(update(model, Message.SetExpanded({ state: { lazy: true } }), context).model.expanded).toEqual({
      lazy: true
    })
  })

  it("clicks to expand, select and select a range", () => {
    const model = init({ id: "tree", data })
    const clicked = update(model, Message.Clicked({ value: "src", shift: false }), { ...context, selectOnClick: true })
    expect(clicked.model.expanded["src"]).toBe(true)
    expect(clicked.model.selected).toEqual(["src"])
    expect(clicked.focus).toEqual(Option.some("src"))
    const ranged = update(clicked.model, Message.Clicked({ value: "src/a.tsx", shift: true }), context)
    expect(ranged.model.selected).toEqual(["src", "src/components", "src/a.tsx"])
    const plain = update(model, Message.Clicked({ value: "src", shift: true }), { ...context, expandOnClick: false })
    expect(plain.model.expanded["src"]).toBe(false)
    expect(plain.model.selected).toEqual([])
    const noRange = update(clicked.model, Message.Clicked({ value: "package.json", shift: true }), {
      ...context,
      allowRangeSelection: false
    })
    expect(noRange.model.selected).toEqual(["src"])
  })

  it("selects one or many", () => {
    const single = init({ id: "tree", data })
    const picked = update(single, Message.Selected({ value: "src" }), context).model
    expect(update(picked, Message.Selected({ value: "package.json" }), context).model.selected).toEqual([
      "package.json"
    ])
    expect(update(picked, Message.ToggledSelected({ value: "src" }), context).model).toMatchObject({
      selected: [],
      anchor: null
    })
    expect(update(single, Message.ToggledSelected({ value: "src" }), context).model.selected).toEqual(["src"])
    const many = update(init({ id: "tree", multiple: true }), Message.Selected({ value: "src" }), context).model
    const both = update(many, Message.Selected({ value: "lazy" }), context).model
    expect(both.selected).toEqual(["src", "lazy"])
    expect(update(both, Message.Selected({ value: "lazy" }), context).model.selected).toEqual(["src", "lazy"])
    expect(update(both, Message.Deselected({ value: "lazy" }), context).model).toMatchObject({
      selected: ["src"],
      anchor: null
    })
    expect(update(both, Message.Deselected({ value: "src" }), context).model.anchor).toBe("lazy")
    expect(update(both, Message.ClearedSelection(), context).model.selected).toEqual([])
    expect(update(both, Message.SetSelected({ values: ["x"] }), context).model.selected).toEqual(["x"])
    expect(update(both, Message.ClickedOutside(), context).model).toBe(both)
    expect(
      update(both, Message.ClickedOutside(), { ...context, clearSelectionOnOutsideClick: true }).model.selected
    ).toEqual([])
  })

  it("checks with children or strictly", () => {
    const model = init({ id: "tree", data })
    const checked = update(model, Message.Checked({ value: "src/components" }), context).model
    expect(checked.checked).toEqual(["src/a.tsx", "src/b.tsx"])
    expect(nodeChecked(checked, "src/components", data)).toBe(true)
    expect(nodeIndeterminate(checked, "src", data)).toBe(true)
    expect(update(checked, Message.Unchecked({ value: "src" }), context).model.checked).toEqual([])
    expect(update(checked, Message.ToggledChecked({ value: "src/components" }), context).model.checked).toEqual([])
    expect(update(model, Message.ToggledChecked({ value: "package.json" }), context).model.checked).toEqual([
      "package.json"
    ])
    expect(update(model, Message.CheckedAll(), context).model.checked).toEqual(getAllChildrenNodes(data))
    expect(update(checked, Message.UncheckedAll(), context).model.checked).toEqual([])
    expect(update(model, Message.SetChecked({ values: ["lazy"] }), context).model.checked).toEqual(["lazy"])
    const strict = init({ id: "tree", checkStrictly: true })
    const strictChecked = update(strict, Message.Checked({ value: "src" }), context).model
    expect(strictChecked.checked).toEqual(["src"])
    expect(nodeChecked(strictChecked, "src", data)).toBe(true)
    expect(nodeIndeterminate(strictChecked, "src", data)).toBe(false)
    expect(update(strictChecked, Message.Unchecked({ value: "src" }), context).model.checked).toEqual([])
    expect(update(strict, Message.CheckedAll(), context).model.checked).toEqual(flatValues(data))
  })

  it("moves focus and changes nodes from the keyboard", () => {
    const model = init({ id: "tree", data })
    const key = (from: typeof model, value: string, pressedKey: string, shift = false, extra = {}) =>
      update(from, Message.PressedKey({ value, key: pressedKey, shift }), { ...context, ...extra })
    expect(key(model, "src", "ArrowDown").focus).toEqual(Option.some("package.json"))
    expect(key(model, "lazy", "ArrowDown").focus).toEqual(Option.none())
    expect(key(model, "package.json", "ArrowUp").focus).toEqual(Option.some("src"))
    const opened = key(model, "src", "ArrowRight")
    expect(opened.model.expanded["src"]).toBe(true)
    expect(key(opened.model, "src", "ArrowRight").focus).toEqual(Option.some("src/components"))
    expect(key(opened.model, "src", "ArrowDown").focus).toEqual(Option.some("src/components"))
    expect(key(opened.model, "src/index.ts", "ArrowLeft").focus).toEqual(Option.some("src"))
    expect(key(opened.model, "src", "ArrowLeft").model.expanded["src"]).toBe(false)
    expect(key(model, "package.json", "ArrowLeft").focus).toEqual(Option.none())
    const leafOpen = key(model, "package.json", "ArrowRight").model
    expect(key(leafOpen, "package.json", "ArrowRight").focus).toEqual(Option.none())
    const anchored = update(opened.model, Message.Selected({ value: "src" }), context).model
    expect(key(anchored, "src", "ArrowDown", true).model.selected).toEqual(["src", "src/components"])
    expect(key(anchored, "lazy", "ArrowDown", true).model.selected).toEqual(["src"])
    expect(key(model, "src", " ").model.expanded["src"]).toBe(true)
    const spaced = key(model, "package.json", " ", false, { expandOnSpace: false, checkOnSpace: true })
    expect(spaced.model.checked).toEqual(["package.json"])
    expect(key(model, "src", "Enter").model).toBe(model)
  })

  it("tracks focus", () => {
    const model = init({ id: "tree", data })
    const focused = update(model, Message.FocusedNode({ value: "src", visible: true }), context).model
    expect(focused.focus).toEqual({ value: "src", visible: true })
    expect(update(focused, Message.BlurredNode({ value: "lazy" }), context).model).toBe(focused)
    expect(update(focused, Message.BlurredNode({ value: "src" }), context).model.focus).toBeNull()
    expect(update(model, Message.CompletedFocus(), context).model).toBe(model)
  })
})

const values = (moved: ReadonlyArray<{ readonly value: string }>) => moved.map((node) => node.value)

const allowDrop = ({ targetNode }: { readonly targetNode: string }) => targetNode !== "lazy"

describe("Tree hover", () => {
  it("remembers the hovered node", () => {
    const model = init({ id: "tree", data })
    const hovered = update(model, Message.HoveredNode({ value: "src" }), context).model
    expect(hovered.hovered).toBe("src")
    expect(update(hovered, Message.HoveredNode({ value: "src" }), context).model).toBe(hovered)
    expect(update(hovered, Message.HoveredNode({ value: null }), context).model.hovered).toBeNull()
  })
})

describe("Tree drag and drop", () => {
  it("picks before, after or inside like Mantine", () => {
    expect(dropPosition(5, 30, false, false)).toBe("before")
    expect(dropPosition(20, 30, false, false)).toBe("after")
    expect(dropPosition(5, 30, true, false)).toBe("before")
    expect(dropPosition(15, 30, true, false)).toBe("inside")
    expect(dropPosition(25, 30, true, false)).toBe("after")
    expect(dropPosition(10, 30, true, true)).toBe("before")
    expect(dropPosition(20, 30, true, true)).toBe("inside")
    expect(isDescendant(data, "src", "src/a.tsx")).toBe(true)
    expect(isDescendant(data, "package.json", "src")).toBe(false)
    expect(isDescendant(data, "missing", "src")).toBe(false)
  })

  it("moves nodes before, after and inside others", () => {
    expect(values(moveTreeNode(data, { draggedNode: "lazy", targetNode: "src", position: "before" }))).toEqual([
      "lazy",
      "src",
      "package.json"
    ])
    expect(values(moveTreeNode(data, { draggedNode: "src", targetNode: "lazy", position: "after" }))).toEqual([
      "package.json",
      "lazy",
      "src"
    ])
    const inside = moveTreeNode(data, { draggedNode: "package.json", targetNode: "src/components", position: "inside" })
    expect(flatValues(inside)).toContain("package.json")
    expect(values(inside)).toEqual(["src", "lazy"])
    expect(values(inside[0]?.children?.[0]?.children ?? [])).toEqual(["src/a.tsx", "src/b.tsx", "package.json"])
    const intoLeaf = moveTreeNode(data, { draggedNode: "src/a.tsx", targetNode: "package.json", position: "inside" })
    expect(values(intoLeaf[1]?.children ?? [])).toEqual(["src/a.tsx"])
    const deep = moveTreeNode(data, { draggedNode: "package.json", targetNode: "src/b.tsx", position: "before" })
    expect(values(deep[0]?.children?.[0]?.children ?? [])).toEqual(["src/a.tsx", "package.json", "src/b.tsx"])
    expect(moveTreeNode(data, { draggedNode: "src", targetNode: "src", position: "inside" })).toBe(data)
    expect(moveTreeNode(data, { draggedNode: "src", targetNode: "missing", position: "inside" })).toBe(data)
    expect(moveTreeNode(data, { draggedNode: "src", targetNode: "src/a.tsx", position: "inside" })).toBe(data)
    expect(moveTreeNode(data, { draggedNode: "missing", targetNode: "src", position: "inside" })).toBe(data)
  })

  it("tracks a drag and reports allowed drops", () => {
    const model = init({ id: "tree", data })
    const rules = { ...context, allowDrop }
    expect(update(model, Message.DraggedOver({ target: "src", position: "inside" }), rules).model).toBe(model)
    const started = update(model, Message.DragStarted({ value: "package.json" }), rules).model
    expect(started.drag).toEqual({ dragged: "package.json", over: null })
    const over = update(started, Message.DraggedOver({ target: "src", position: "inside" }), rules).model
    expect(over.drag?.over).toEqual({ target: "src", position: "inside" })
    expect(update(over, Message.DraggedOver({ target: "lazy", position: "before" }), rules).model.drag?.over).toBeNull()
    expect(update(over, Message.DragLeft({ target: "lazy" }), rules).model).toBe(over)
    expect(update(over, Message.DragLeft({ target: "src" }), rules).model.drag?.over).toBeNull()
    const result = update(over, Message.Dropped(), rules)
    expect(result.outMessages).toEqual([
      OutMessage.DragDropped({ draggedNode: "package.json", targetNode: "src", position: "inside" })
    ])
    expect(result.model.drag).toBeNull()
    expect(update(over, Message.Dropped(), { ...context, allowDrop: () => false }).outMessages).toEqual([])
    expect(update(started, Message.Dropped(), rules).outMessages).toEqual([])
    expect(update(model, Message.Dropped(), rules).outMessages).toEqual([])
    expect(update(over, Message.DragEnded(), rules).model.drag).toBeNull()
    expect(
      update(started, Message.DraggedOver({ target: "src", position: "after" }), context).model.drag?.over
    ).toEqual({
      target: "src",
      position: "after"
    })
  })
})

type LabelledNode = {
  readonly value: string
  readonly label?: string
  readonly children?: ReadonlyArray<LabelledNode>
}

describe("Tree search", () => {
  const labelled: ReadonlyArray<LabelledNode> = [
    { value: "src", label: "Source", children: [{ value: "src/app.ts", label: "App" }, { value: "src/tree.ts" }] },
    { value: "docs", label: "Docs", children: [] },
    { value: "readme", label: "Readme" }
  ]

  it("keeps matches and the parents leading to them", () => {
    expect(nodeLabelText(labelled[0] ?? { value: "" })).toBe("Source")
    expect(nodeLabelText({ value: "plain" })).toBe("plain")
    expect(defaultTreeNodeFilter(" APP ", { value: "x", label: "App" })).toBe(true)
    expect(filterTreeData(labelled, "  ")).toBe(labelled)
    expect(filterTreeData(labelled, "tree")).toEqual([
      { value: "src", label: "Source", children: [{ value: "src/tree.ts" }] }
    ])
    expect(filterTreeData(labelled, "docs").map((node) => node.value)).toEqual(["docs"])
    expect(filterTreeData(labelled, "source")[0]?.children).toEqual(labelled[0]?.children)
    expect(
      filterTreeData(labelled, "r", (query, node) => node.value.startsWith(query)).map((node) => node.value)
    ).toEqual(["readme"])
  })
})

describe("Tree async children", () => {
  const folders = [
    { value: "documents", hasChildren: true },
    { value: "photos", hasChildren: true },
    { value: "readme" }
  ]
  const loading = { data: folders, loadChildren: true }

  it("asks for children the first time an unloaded node is expanded", () => {
    const model = init({ id: "async", data: folders })
    const expanded = update(model, Message.ToggledExpanded({ value: "documents" }), loading)
    expect(expanded.model.loading).toEqual(["documents"])
    expect(expanded.outMessages).toEqual([
      OutMessage.NodeExpanded({ value: "documents" }),
      OutMessage.LoadChildren({ value: "documents" })
    ])
    const collapsed = update(expanded.model, Message.ToggledExpanded({ value: "documents" }), loading)
    const again = update(collapsed.model, Message.ToggledExpanded({ value: "documents" }), loading)
    expect(again.outMessages).toEqual([OutMessage.NodeExpanded({ value: "documents" })])
    const loaded = update(again.model, Message.ChildrenLoaded({ value: "documents" }), loading)
    expect(loaded.model.loading).toEqual([])
    expect(loaded.model.loaded).toEqual(["documents"])
    const closed = update(loaded.model, Message.Collapsed({ value: "documents" }), loading)
    expect(update(closed.model, Message.Expanded({ value: "documents" }), loading).outMessages).toEqual([
      OutMessage.NodeExpanded({ value: "documents" })
    ])
  })

  it("keeps load errors until the node is loaded again", () => {
    const model = init({ id: "async", data: folders })
    const failed = update(
      update(model, Message.LoadNode({ value: "photos" }), loading).model,
      Message.ChildrenLoadFailed({ value: "photos", error: "Offline" }),
      loading
    )
    expect(failed.model.loadErrors).toEqual({ photos: "Offline" })
    expect(failed.model.loading).toEqual([])
    const retried = update(failed.model, Message.LoadNode({ value: "photos" }), loading)
    expect(retried.model.loadErrors).toEqual({})
    expect(retried.outMessages).toEqual([OutMessage.LoadChildren({ value: "photos" })])
    expect(update(model, Message.LoadNode({ value: "readme" }), loading).outMessages).toEqual([])
    expect(update(model, Message.LoadNode({ value: "photos" }), { data: folders }).outMessages).toEqual([])
  })

  it("merges loaded children under their parent", () => {
    const children = [{ value: "documents/a.txt" }]
    const merged = mergeAsyncChildren(
      [{ value: "root", children: [{ value: "documents", hasChildren: true }] }, { value: "other" }],
      "documents",
      children
    )
    expect(merged).toEqual([
      { value: "root", children: [{ value: "documents", children, hasChildren: false }] },
      { value: "other" }
    ])
  })
})

describe("flattenTreeData, as Mantine's", () => {
  type Node = { readonly value: string; readonly children?: ReadonlyArray<Node>; readonly hasChildren?: boolean }
  const flatData: ReadonlyArray<Node> = [
    { value: "a" },
    {
      value: "b",
      children: [{ value: "b1" }, { value: "b2", children: [{ value: "b2a" }, { value: "b2b" }] }, { value: "b3" }]
    },
    { value: "c" }
  ]
  const linesByValue = (state: Readonly<Record<string, boolean>>) =>
    Object.fromEntries(flattenTreeData(flatData, state).map((row) => [row.node.value, row.linesPath]))

  it("draws continuing, closing and missing lines by sibling position", () => {
    const lines = linesByValue({ a: true, b: true, b2: true, c: true })
    expect(lines["a"]).toEqual([])
    expect(lines["b1"]).toEqual(["continuing"])
    expect(lines["b3"]).toEqual(["closing"])
    expect(lines["b2a"]).toEqual(["continuing", "continuing"])
    expect(lines["b2b"]).toEqual(["continuing", "closing"])
    const lastAncestor: ReadonlyArray<Node> = [
      { value: "root", children: [{ value: "first" }, { value: "last", children: [{ value: "l1" }, { value: "l2" }] }] }
    ]
    const nested = Object.fromEntries(
      flattenTreeData(lastAncestor, { root: true, last: true }).map((row) => [row.node.value, row.linesPath])
    )
    expect(nested["last"]).toEqual(["closing"])
    expect(nested["l1"]).toEqual(["none", "continuing"])
    expect(nested["l2"]).toEqual(["none", "closing"])
  })

  it("leaves collapsed branches out and reports parents and children", () => {
    const flat = flattenTreeData(flatData, { b: false })
    expect(flat.map((row) => row.node.value)).toEqual(["a", "b", "c"])
    const open = flattenTreeData(flatData, { b: true })
    expect(open.find((row) => row.node.value === "b1")?.parent).toBe("b")
    expect(open.find((row) => row.node.value === "b")?.expanded).toBe(true)
    const shapes: ReadonlyArray<Node> = [
      { value: "populated", children: [{ value: "child" }] },
      { value: "empty", children: [] },
      { value: "async", hasChildren: true },
      { value: "leaf" }
    ]
    expect(Object.fromEntries(flattenTreeData(shapes, {}).map((row) => [row.node.value, row.hasChildren]))).toEqual({
      populated: true,
      empty: false,
      async: true,
      leaf: false
    })
  })
})

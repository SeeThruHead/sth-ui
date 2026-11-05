import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import {
  activeSection,
  clampSize,
  currentSizeOf,
  init,
  maxOf,
  Message,
  resetAll,
  resetSize,
  resizeDelta,
  setSize,
  sizeOf,
  update
} from "./model.ts"
import type { Model, OutMessage, Section } from "./model.ts"

const shell = init({
  id: "shell",
  navbar: { min: 150, max: 400, collapseThreshold: 120 },
  aside: {},
  footer: { label: "Footer size" },
  initialSizes: { aside: 250 }
})

const run = (model: Model, ...messages: ReadonlyArray<Message>) =>
  messages.reduce(
    (state, message) => {
      const result = update(state.model, message)

      return { model: result.model, outMessages: [...state.outMessages, ...result.outMessages] }
    },
    { model, outMessages: new Array<OutMessage>() }
  )

const tags = (outMessages: ReadonlyArray<OutMessage>) => outMessages.map((out) => out._tag)

const key = (section: Section, name: string, shift = false) =>
  Message.PressedKey({ section, key: name, shift, currentSize: 200, viewport: 900 })

const sizes = (model: Model) =>
  [model.sizes.navbar, model.sizes.aside, model.sizes.header, model.sizes.footer].map(Option.getOrNull)

const press = Message.PressedHandle({ section: "navbar", x: 300, y: 10, startSize: 300, viewport: 1000 })

describe("AppShell resize, as useAppShellResize", () => {
  it("starts from the initial sizes and measures sections", () => {
    expect(Option.getOrNull(shell.sizes.aside)).toBe(250)
    expect(Option.isNone(shell.sizes.navbar)).toBe(true)
    const measured = update(
      shell,
      Message.MeasuredSection({ section: "navbar", size: 280, width: 1200, height: 800 })
    ).model
    expect(Option.getOrNull(currentSizeOf(measured, "navbar"))).toBe(280)
    expect(maxOf(measured, "navbar")).toBe(400)
    expect(maxOf(measured, "aside")).toBe(1200)
    expect(maxOf(measured, "header")).toBe(800)
  })

  it("resizes by dragging, clamped to the limits and the viewport", () => {
    const dragging = run(shell, press, Message.MovedPointer({ x: 350, y: 40 }))
    expect(Option.getOrNull(sizeOf(dragging.model, "navbar"))).toBe(350)
    expect(Option.getOrNull(activeSection(dragging.model))).toBe("navbar")
    expect(Option.isNone(sizeOf(dragging.model, "aside"))).toBe(false)
    const wide = run(dragging.model, Message.MovedPointer({ x: 900, y: 0 }), Message.ReleasedPointer())
    expect(Option.getOrNull(wide.model.sizes.navbar)).toBe(400)
    expect(tags(wide.outMessages)).toEqual(["Resized", "ResizeEnded"])
    expect(Option.isNone(activeSection(wide.model))).toBe(true)
  })

  it("reports crossing the collapse threshold and puts it back when cancelled", () => {
    const narrow = run(shell, press, Message.MovedPointer({ x: 100, y: 0 }))
    expect(Option.getOrNull(sizeOf(narrow.model, "navbar"))).toBe(150)
    expect(narrow.outMessages).toContainEqual({ _tag: "CollapseChanged", section: "navbar", collapsed: true })
    const again = run(narrow.model, Message.MovedPointer({ x: 110, y: 0 }))
    expect(tags(again.outMessages)).toEqual(["Resized"])
    const cancelled = run(narrow.model, Message.CancelledResize())
    expect(cancelled.outMessages).toEqual([{ _tag: "CollapseChanged", section: "navbar", collapsed: false }])
    expect(Option.isNone(cancelled.model.sizes.navbar)).toBe(true)
  })

  it("ignores a press without a move, and pointer messages while idle", () => {
    const still = run(shell, press, Message.ReleasedPointer())
    expect(still.outMessages).toEqual([])
    expect(Option.isNone(still.model.sizes.navbar)).toBe(true)
    const idle = run(shell, Message.MovedPointer({ x: 1, y: 1 }), Message.ReleasedPointer(), Message.CancelledResize())
    expect(idle.outMessages).toEqual([])
  })

  it("resizes with the keyboard", () => {
    expect(sizes(run(shell, key("navbar", "ArrowRight")).model)[0]).toBe(210)
    expect(sizes(run(shell, key("navbar", "ArrowLeft", true)).model)[0]).toBe(150)
    expect(sizes(run(shell, key("aside", "ArrowLeft")).model)[1]).toBe(210)
    expect(sizes(run(shell, key("header", "ArrowDown")).model)[2]).toBe(210)
    expect(sizes(run(shell, key("footer", "ArrowDown")).model)[3]).toBe(190)
    expect(sizes(run(shell, key("navbar", "Home")).model)[0]).toBe(150)
    expect(sizes(run(shell, key("navbar", "End")).model)[0]).toBe(400)
    expect(sizes(run(shell, key("aside", "Home")).model)[1]).toBe(0)
    expect(sizes(run(shell, key("aside", "End")).model)[1]).toBe(900)
    expect(run(shell, key("navbar", "ArrowUp")).outMessages).toEqual([])
    expect(run(shell, key("navbar", "a")).outMessages).toEqual([])
    const home = run(
      shell,
      Message.PressedKey({ section: "navbar", key: "Home", shift: false, currentSize: 100, viewport: 900 })
    )
    expect(home.outMessages[0]).toEqual({ _tag: "CollapseChanged", section: "navbar", collapsed: false })
  })

  it("resets and sets sizes", () => {
    const reset = run(shell, Message.DoubleClickedHandle({ section: "aside" }))
    expect(Option.isNone(reset.model.sizes.aside)).toBe(true)
    expect(Option.getOrNull(setSize(shell, "header", 70).sizes.header)).toBe(70)
    expect(Option.isNone(resetSize(shell, "aside").sizes.aside)).toBe(true)
    expect(Option.isNone(resetAll(shell).sizes.aside)).toBe(true)
  })

  it("follows the section's side and the direction", () => {
    expect(resizeDelta("navbar", 10, 0, "ltr")).toBe(10)
    expect(resizeDelta("navbar", 10, 0, "rtl")).toBe(-10)
    expect(resizeDelta("aside", 10, 0, "ltr")).toBe(-10)
    expect(resizeDelta("footer", 0, 10, "ltr")).toBe(-10)
    expect(clampSize(50, { min: 500 }, 300)).toBe(300)
    expect(init({ id: "x", dir: "rtl" }).dir).toBe("rtl")
  })
})

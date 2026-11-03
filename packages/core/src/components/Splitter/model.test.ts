import { describe, expect, it } from "@effect/vitest"
import {
  collapse,
  expand,
  init,
  isDragging,
  Message,
  OutMessage,
  reset,
  setSizes,
  toggleCollapse,
  update,
  updateWith
} from "./model.ts"
import type { InitConfig, Model } from "./model.ts"

const wide = { width: 600, height: 200, rootFont: 16 }

const tall = { width: 200, height: 400, rootFont: 16 }

const unmeasured = { width: 0, height: 0, rootFont: 16 }

const halves = (config: Partial<InitConfig> = {}): Model =>
  init({ id: "halves", panels: [{ defaultSize: 50 }, { defaultSize: 50, collapsible: true }], ...config })

const sidebar = (): Model =>
  init({
    id: "sidebar",
    step: "20px",
    panels: [{ defaultSize: "200px", min: "120px", max: "400px" }, { defaultSize: 1 }]
  })

const press = (model: Model, x: number, container = wide): Model =>
  update(model, Message.PressedHandle({ handle: 0, x, y: x, container })).model

describe("Splitter model", () => {
  it("starts from each panel's default size, horizontal and left to right", () => {
    const model = halves()

    expect(model.sizes).toEqual([50, 50])
    expect(model.orientation).toBe("horizontal")
    expect(model.dir).toBe("ltr")
    expect(model.step).toBe(1)
    expect(model.shiftStep).toBe(10)
    expect(model.resetOnDoubleClick).toBe(true)
    expect(isDragging(model)).toBe(false)
  })

  it("takes sizes and steps given at the start", () => {
    const model = halves({ sizes: [30, 70], shiftStep: 5, resetOnDoubleClick: false })

    expect(model.sizes).toEqual([30, 70])
    expect(model.preCollapse).toEqual([30, 70])
    expect(model.shiftStep).toBe(5)
    expect(model.resetOnDoubleClick).toBe(false)
  })

  it("takes the container's size from every measurement", () => {
    const model = update(halves(), Message.MeasuredContainer({ container: wide })).model

    expect([model.width, model.height, model.rootFont]).toEqual([600, 200, 16])
  })

  it("measures on the press, so a drag before the first measurement still works", () => {
    const pressed = update(halves(), Message.PressedHandle({ handle: 0, x: 100, y: 0, container: wide }))

    expect(pressed.outMessages).toEqual([OutMessage.StartedResize({ handle: 0 })])
    expect(pressed.model.width).toBe(600)
    expect(isDragging(pressed.model)).toBe(true)

    const moved = update(pressed.model, Message.MovedPointer({ x: 160, y: 0 }))

    expect(moved.model.sizes).toEqual([60, 40])
    expect(moved.outMessages).toEqual([OutMessage.ChangedSizes({ sizes: [60, 40] })])
  })

  it("moves against the pointer in right to left layouts", () => {
    const moved = update(press(halves({ dir: "rtl" }), 100), Message.MovedPointer({ x: 40, y: 0 }))

    expect(moved.model.sizes).toEqual([60, 40])
  })

  it("follows the pointer's vertical position in a vertical splitter", () => {
    const pressed = update(
      halves({ orientation: "vertical", dir: "rtl" }),
      Message.PressedHandle({ handle: 0, x: 0, y: 100, container: tall })
    ).model
    const moved = update(pressed, Message.MovedPointer({ x: 999, y: 140 }))

    expect(moved.model.sizes).toEqual([60, 40])
  })

  it("ignores pointer moves and releases when nothing is being dragged", () => {
    const idle = halves()

    expect(update(idle, Message.MovedPointer({ x: 10, y: 10 })).model).toBe(idle)
    expect(update(idle, Message.ReleasedPointer({ x: 10, y: 10 })).model).toBe(idle)
    expect(update(idle, Message.ReleasedHandle()).model).toBe(idle)
  })

  it("drags a pixel splitter by pixels", () => {
    const moved = update(press(sidebar(), 300), Message.MovedPointer({ x: 340, y: 0 }))

    expect(moved.model.sizes[0]).toBe("240px")
  })

  it("ignores moves while the container has no size", () => {
    const pressed = press(halves(), 0, unmeasured)

    expect(update(pressed, Message.MovedPointer({ x: 10, y: 10 })).model).toBe(pressed)
  })

  it("ends a drag where the pointer is released", () => {
    const released = update(press(halves(), 100), Message.ReleasedPointer({ x: 130, y: 0 }))

    expect(isDragging(released.model)).toBe(false)
    expect(released.model.sizes).toEqual([55, 45])
    expect(released.outMessages).toEqual([
      OutMessage.ChangedSizes({ sizes: [55, 45] }),
      OutMessage.EndedResize({ handle: 0, sizes: [55, 45] })
    ])
  })

  it("ends a quick press and release on the handle without moving", () => {
    const quick = update(press(halves(), 0), Message.ReleasedHandle())

    expect(isDragging(quick.model)).toBe(false)
    expect(quick.outMessages).toEqual([OutMessage.EndedResize({ handle: 0, sizes: [50, 50] })])
  })

  it("steps by the step, or the shift step with Shift held", () => {
    const step = update(halves(), Message.PressedKey({ handle: 0, move: "increase", shift: false, container: wide }))
    const shifted = update(halves(), Message.PressedKey({ handle: 0, move: "decrease", shift: true, container: wide }))

    expect(step.model.sizes).toEqual([51, 49])
    expect(shifted.model.sizes).toEqual([40, 60])
  })

  it("steps a pixel splitter with the size measured on the key press", () => {
    const stepped = update(
      sidebar(),
      Message.PressedKey({ handle: 0, move: "increase", shift: false, container: wide })
    )

    expect(stepped.model.sizes[0]).toBe("220px")
  })

  it("leaves a pixel splitter alone while its container has no size", () => {
    const model = sidebar()

    expect(
      update(model, Message.PressedKey({ handle: 0, move: "increase", shift: false, container: unmeasured })).model
        .sizes
    ).toEqual(model.sizes)
  })

  it("resets a handle on double click unless turned off", () => {
    const moved = setSizes(halves(), [70, 30])

    expect(update(moved, Message.DoubleClickedHandle({ handle: 0 })).model.sizes).toEqual([50, 50])
    expect(
      update({ ...moved, resetOnDoubleClick: false }, Message.DoubleClickedHandle({ handle: 0 })).model.sizes
    ).toEqual([70, 30])
  })

  it("redistributes with the model's choice or the caller's function", () => {
    const three = init({
      id: "three",
      redistribute: "equal",
      panels: [{ defaultSize: 40, min: 30 }, { defaultSize: 30, min: 25 }, { defaultSize: 30 }]
    })
    const custom = updateWith({ redistribute: ({ sizes }) => sizes.map(() => 100 / sizes.length) })

    expect(
      update(three, Message.PressedKey({ handle: 0, move: "home", shift: false, container: wide })).model.sizes
    ).not.toEqual(three.sizes)
    expect(
      custom(halves(), Message.PressedKey({ handle: 0, move: "increase", shift: false, container: wide })).model.sizes
    ).toEqual([50, 50])
  })

  it("collapses, expands, toggles and resets a panel", () => {
    const collapsed = collapse(halves(), 1)

    expect(collapsed.model.sizes).toEqual([100, 0])
    expect(collapsed.outMessages).toContainEqual(OutMessage.ChangedCollapse({ panel: 1, collapsed: true }))
    expect(expand(collapsed.model, 1).model.sizes).toEqual([50, 50])
    expect(toggleCollapse(halves(), 1).model.sizes).toEqual([100, 0])
    expect(reset(setSizes(halves(), [80, 20]), 0).model.sizes).toEqual([50, 50])
  })

  it("reports no change of sizes when a panel that can't collapse is asked to", () => {
    const result = collapse(halves(), 0)

    expect(result.outMessages).toEqual([])
  })
})

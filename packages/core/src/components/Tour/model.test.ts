import { describe, expect, it } from "@effect/vitest"
import {
  displayStep,
  init,
  isInView,
  Message,
  OutMessage,
  overlayHitPath,
  showsTooltip,
  spotlightRect,
  update
} from "./model.ts"

const guided = { stepsCount: 3 }

const beacon = { stepsCount: 3, mode: "beacon" as const }

const key = (value: string, insideTarget = false) => Message.PressedKey({ key: value, insideTarget })

describe("Tour in guided mode", () => {
  it("starts at the default step and opens it", () => {
    const model = init({ id: "tour", defaultStep: 1 })
    expect(showsTooltip(model, guided)).toBe(false)
    const started = update(model, Message.Started(), guided)
    expect(started.model.active).toBe(true)
    expect(started.outMessages).toEqual([OutMessage.StepOpened({ step: 1 })])
    expect(init({ id: "tour", active: true }).active).toBe(true)
    expect(update(model, Message.StartedAt({ step: 2 }), guided).outMessages).toEqual([
      OutMessage.StepChanged({ step: 2 }),
      OutMessage.StepOpened({ step: 2 })
    ])
  })

  it("moves between steps and closes back to the default step", () => {
    const started = update(init({ id: "tour" }), Message.Started(), guided).model
    const next = update(started, Message.SetStep({ step: 1 }), guided)
    expect(next.outMessages).toEqual([
      OutMessage.StepChanged({ step: 1 }),
      OutMessage.StepClosed({ step: 0 }),
      OutMessage.StepOpened({ step: 1 })
    ])
    expect(update(next.model, Message.SetStep({ step: 1 }), guided).outMessages).toEqual([])
    const closed = update(next.model, Message.Closed(), guided)
    expect(closed.model).toEqual({ ...next.model, active: false, step: 0 })
    expect(closed.outMessages).toEqual([
      OutMessage.StepChanged({ step: 0 }),
      OutMessage.StepClosed({ step: 1 }),
      OutMessage.Closed()
    ])
    expect(update(init({ id: "tour" }), Message.Closed(), guided).outMessages).toEqual([OutMessage.Closed()])
  })

  it("follows the arrow keys and Escape", () => {
    const started = update(init({ id: "tour" }), Message.Started(), guided).model
    expect(update(started, key("ArrowRight"), guided).model.step).toBe(1)
    expect(update(started, key("ArrowLeft"), guided).model).toBe(started)
    expect(update(started, key("ArrowRight", true), guided).model).toBe(started)
    expect(update(started, key("ArrowRight"), { ...guided, withKeyboardNavigation: false }).model).toBe(started)
    expect(update(started, key("Enter"), guided).model).toBe(started)
    const last = update(started, Message.SetStep({ step: 2 }), guided).model
    expect(update(last, key("ArrowLeft"), guided).model.step).toBe(1)
    expect(update(last, key("ArrowRight"), guided).model.active).toBe(false)
    expect(update(started, key("Escape"), guided).model.active).toBe(false)
    expect(update(started, key("Escape"), { ...guided, closeOnEscape: false }).model).toBe(started)
    expect(update(init({ id: "tour" }), key("ArrowRight"), guided).outMessages).toEqual([])
    expect(update(started, Message.CompletedMount(), guided).model).toBe(started)
  })
})

describe("Tour in beacon mode", () => {
  it("shows beacons until one opens its step", () => {
    const started = update(init({ id: "tour" }), Message.Started(), beacon)
    expect(started.outMessages).toEqual([])
    expect(showsTooltip(started.model, beacon)).toBe(false)
    const opened = update(started.model, Message.OpenedBeacon({ step: 2 }), beacon)
    expect(displayStep(opened.model, beacon)).toBe(2)
    expect(opened.outMessages).toEqual([OutMessage.StepChanged({ step: 2 }), OutMessage.StepOpened({ step: 2 })])
    const moved = update(opened.model, Message.SetStep({ step: 1 }), beacon)
    expect(moved.model.beaconStep).toBe(1)
    expect(update(started.model, Message.SetStep({ step: 1 }), beacon).model.beaconStep).toBeNull()
    expect(update(opened.model, key("ArrowRight"), beacon).model).toBe(opened.model)
    const back = update(opened.model, key("Escape"), beacon)
    expect(back.model).toEqual({ ...opened.model, beaconStep: null })
    expect(back.outMessages).toEqual([OutMessage.StepClosed({ step: 2 }), OutMessage.Closed()])
    const ended = update(opened.model, Message.Ended(), beacon)
    expect(ended.model.active).toBe(false)
    expect(ended.outMessages).toContainEqual(OutMessage.Closed())
    expect(update(started.model, key("Escape"), beacon).model).toBe(started.model)
    expect(displayStep(started.model, beacon)).toBe(0)
  })
})

describe("Tour geometry", () => {
  const target = { top: 100, left: 50, width: 80, height: 20 }

  it("pads the spotlight and cuts it out of the hit path", () => {
    expect(spotlightRect(target, 8)).toEqual({ top: 92, left: 42, width: 96, height: 36 })
    expect(overlayHitPath(null, 8, 4)).toBe("M-100000 -100000H100000V100000H-100000Z")
    expect(overlayHitPath(target, 8, 4)).toBe(
      "M-100000 -100000H100000V100000H-100000ZM46 92H134A4 4 0 0 1 138 96V124A4 4 0 0 1 134 128H46A4 4 0 0 1 42 124V96A4 4 0 0 1 46 92Z"
    )
    expect(overlayHitPath(target, 0, 50)).toContain("A10 10")
  })

  it("knows whether the target is in view of the viewport and every scroll container", () => {
    const viewport = { top: 0, left: 0, width: 1000, height: 800 }
    expect(isInView(target, viewport, [])).toBe(true)
    expect(isInView({ ...target, width: 0, height: 0 }, viewport, [])).toBe(false)
    expect(isInView({ ...target, top: 790 }, viewport, [])).toBe(false)
    expect(isInView({ ...target, left: -1 }, viewport, [])).toBe(false)
    expect(isInView({ ...target, left: 990 }, viewport, [])).toBe(false)
    expect(isInView({ ...target, top: -5 }, viewport, [])).toBe(false)
    expect(isInView(target, viewport, [{ top: 0, left: 0, width: 100, height: 800 }])).toBe(false)
    expect(isInView(target, viewport, [viewport])).toBe(true)
    expect(isInView({ ...target, width: 0 }, viewport, [])).toBe(true)
  })
})

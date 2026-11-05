import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import * as Carousel from "../Carousel/model.ts"
import {
  canNext,
  canPrevious,
  carouselContext,
  close,
  completedCommand,
  gotCarousel,
  gotTransition,
  init,
  isOpened,
  Message,
  open,
  OutMessage,
  update
} from "./model.ts"
import type { LightboxContext, Model } from "./model.ts"

const context: LightboxContext = { slideCount: 3, withZoom: true, withThumbnails: true, withFullscreen: true }

const layout = { view: 400, endGap: 0, slides: [0, 1, 2].map((index) => ({ start: index * 400, size: 400 })) }

const empty = init({ id: "lb", withThumbnails: true })

const names = (result: { readonly commands: ReadonlyArray<{ readonly name: string }> }) =>
  result.commands.map((command) => command.name)

const measured = (model: Model, ctx: LightboxContext = context) =>
  update(model, gotCarousel(Carousel.Message.Measured({ layout })), ctx).model

const opened = (index = 0, ctx: LightboxContext = context) => measured(update(empty, open(index), ctx).model, ctx)

const zoomed = (model: Model) =>
  update(
    update(model, Message.MeasuredImage({ size: { width: 400, height: 200 } }), context).model,
    Message.ToggledZoom(),
    context
  ).model

describe("lightbox state, as Mantine's LightboxRoot", () => {
  it("opens at a clamped index and closes, resetting zoom and thumbnails", () => {
    const first = update(empty, open(7), context)
    expect(first.outMessages).toEqual([OutMessage.LightboxOpened()])
    expect(first.model.index).toBe(2)
    expect(isOpened(first.model)).toBe(true)
    expect(measured(first.model).carousel.index).toBe(2)
    const shut = update({ ...zoomed(opened()), thumbnailsVisible: false }, close(), context)
    expect(shut.outMessages).toEqual([OutMessage.LightboxClosed()])
    expect(shut.model).toMatchObject({ zoom: { scale: 1 }, thumbnailsVisible: true })
    expect(init({ id: "x" }).thumbnailsVisible).toBe(false)
    expect(carouselContext({ slideCount: 1, withSlideTransition: true })).toEqual({ loop: false, duration: 300 })
  })

  it("moves between slides and reports the index", () => {
    const start = opened()
    const next = update(start, Message.RequestedNext(), context)
    expect(next.model.index).toBe(1)
    expect(next.outMessages).toEqual([OutMessage.IndexChanged({ index: 1 })])
    expect(update(next.model, Message.RequestedPrevious(), context).model.index).toBe(0)
    expect(update(start, Message.RequestedSlide({ index: 2 }), context).model.index).toBe(2)
    expect(canPrevious(start, context)).toBe(false)
    expect(canNext(start, context)).toBe(true)
    expect(canNext({ ...start, index: 2 }, context)).toBe(false)
    expect(canPrevious(start, { ...context, loop: true })).toBe(true)
    expect(canNext(start, { slideCount: 1, loop: true })).toBe(false)
  })

  it("answers the keyboard like useLightboxKeyboard", () => {
    const start = opened()
    const key = (model: Model, pressed: string, ctx: LightboxContext = context) =>
      update(model, Message.PressedKey({ key: pressed }), ctx)
    expect(key(empty, "Escape").model).toBe(empty)
    expect(key(start, "Escape").outMessages).toEqual([OutMessage.LightboxClosed()])
    expect(key(start, "ArrowRight").model.index).toBe(1)
    expect(key(key(start, "ArrowRight").model, "ArrowLeft").model.index).toBe(0)
    expect(key(start, "ArrowUp").model).toBe(start)
    expect(key(start, "ArrowRight", { ...context, withKeyboardEvents: false }).model).toBe(start)
    expect(key(start, "t").model.thumbnailsVisible).toBe(false)
    expect(key(start, "T", { slideCount: 3 }).model).toBe(start)
    expect(key(start, "z").model.zoom.scale).toBe(2)
    expect(key(start, "z", { slideCount: 3 }).model.zoom.scale).toBe(1)
    expect(names(key(start, "f"))).toEqual(["LightboxEnterFullscreen"])
    expect(key(start, "f", { slideCount: 3 }).commands).toEqual([])
    expect(key(start, "q").model).toBe(start)
  })

  it("pans a zoomed image with arrows, drags and the wheel", () => {
    const big = zoomed(opened())
    const key = (pressed: string) => update(big, Message.PressedKey({ key: pressed }), context).model.zoom
    expect(key("ArrowLeft")).toEqual({ scale: 2, x: 50, y: 0 })
    expect(key("ArrowRight")).toEqual({ scale: 2, x: -50, y: 0 })
    expect(key("ArrowUp")).toEqual({ scale: 2, x: 0, y: 50 })
    expect(key("ArrowDown")).toEqual({ scale: 2, x: 0, y: -50 })
    const started = update(big, Message.PanStarted({ x: 100, y: 100 }), context).model
    const moved = update(started, Message.PanMoved({ x: 130, y: 90 }), context).model
    expect(moved.zoom).toEqual({ scale: 2, x: 30, y: -10 })
    const ended = update(moved, Message.PanEnded(), context).model
    expect(Option.isSome(ended.pan)).toBe(true)
    expect(update(ended, Message.ToggledZoom(), context).model).toMatchObject({
      zoom: { scale: 2 },
      pan: Option.none()
    })
    const tapped = update(
      update(started, Message.PanMoved({ x: 101, y: 100 }), context).model,
      Message.PanEnded(),
      context
    ).model
    expect(tapped.pan).toEqual(Option.none())
    expect(update(opened(), Message.PanStarted({ x: 0, y: 0 }), context).model.pan).toEqual(Option.none())
    expect(update(big, Message.PanMoved({ x: 1, y: 1 }), context).model).toBe(big)
    expect(update(big, Message.Wheeled({ deltaY: 10, offsetX: 0, offsetY: 0 }), context).model.zoom.scale).toBeCloseTo(
      1.8
    )
    expect(update(big, Message.Wheeled({ deltaY: -10, offsetX: 0, offsetY: 0 }), context).model.zoom.scale).toBeCloseTo(
      2.2
    )
    expect(update(big, Message.Wheeled({ deltaY: -10, offsetX: 0, offsetY: 0 }), { slideCount: 3 }).model).toBe(big)
  })

  it("enters and leaves fullscreen, leaving it on close only when it entered it", () => {
    const start = opened()
    const entered = update(start, Message.ToggledFullscreen(), context)
    expect(names(entered)).toEqual(["LightboxEnterFullscreen"])
    const full = update(entered.model, Message.FullscreenChanged({ fullscreen: true }), context).model
    expect(full).toMatchObject({ fullscreen: true, ownsFullscreen: true })
    expect(names(update(full, Message.ToggledFullscreen(), context))).toEqual(["LightboxExitFullscreen"])
    expect(names(update(full, close(), context))).toContain("LightboxExitFullscreen")
    expect(names(update(start, close(), context))).not.toContain("LightboxExitFullscreen")
    expect(update(full, Message.FullscreenChanged({ fullscreen: false }), context).model.ownsFullscreen).toBe(false)
  })

  it("closes on a downward swipe unless zoomed or turned off, and downloads", () => {
    const start = opened()
    expect(update(start, Message.SwipedDown(), context).outMessages).toEqual([OutMessage.LightboxClosed()])
    expect(update(zoomed(start), Message.SwipedDown(), context).outMessages).toEqual([])
    expect(update(start, Message.SwipedDown(), { ...context, closeOnSwipeDown: false }).outMessages).toEqual([])
    expect(names(update(start, Message.RequestedDownload({ src: "/a.png" }), context))).toEqual(["LightboxDownload"])
    expect(update(start, completedCommand(), context).model).toBe(start)
    expect(update(start, Message.ToggledThumbnails(), context).model.thumbnailsVisible).toBe(false)
  })

  it("follows its transition and maps messages", () => {
    const shown = update(empty, open(), context).model
    const message = {
      _tag: "CompletedWaitForPaint" as const,
      generation: Number(Reflect.get(Object(shown.transition), "transitionGeneration"))
    }
    expect(update(shown, gotTransition(message), context).model.transition).not.toBe(shown.transition)
    expect(gotCarousel(Carousel.next())).toEqual(Message.GotCarousel({ message: Carousel.next() }))
  })
})

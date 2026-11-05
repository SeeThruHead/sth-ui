import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import {
  canScrollNext,
  canScrollPrevious,
  focusedIndicator,
  indicatorId,
  init,
  Message,
  next,
  OutMessage,
  previous,
  scrollToSlide,
  settled,
  slideCount,
  update
} from "./model.ts"
import type { CarouselContext, Model } from "./model.ts"

const layout = {
  view: 300,
  endGap: 0,
  slides: Array.from({ length: 4 }, (_, index) => ({ start: index * 300, size: 300 }))
}

const empty = init({ id: "c" })

const measured = (context: CarouselContext = {}) => update(empty, Message.Measured({ layout }), context).model

const names = (commands: ReadonlyArray<{ readonly name: string }>) => commands.map((command) => command.name)

const at = (model: Model, context: CarouselContext = {}) => settledAt(update(model, next(), context).model, context)

const settledAt = (model: Model, context: CarouselContext) =>
  update(model, Message.Settled({ generation: model.generation }), context).model

describe("carousel state, as Mantine's Carousel over embla", () => {
  it("does nothing until measured", () => {
    expect(update(empty, next()).model).toBe(empty)
    expect(update(empty, Message.DragEnded({ velocity: 0, pointer: "mouse" })).model).toBe(empty)
    expect(canScrollNext(empty)).toBe(false)
    expect(canScrollPrevious(empty)).toBe(false)
    expect(slideCount(empty)).toBe(0)
  })

  it("starts at the initial slide and keeps its place when measured again", () => {
    const first = measured({ initialSlide: 2 })
    expect(first).toMatchObject({ index: 2, location: -600, animating: false })
    expect(update({ ...first, index: 3 }, Message.Measured({ layout }), {}).model).toMatchObject({
      index: 3,
      location: -900
    })
    expect(slideCount(first)).toBe(4)
  })

  it("moves to the next and previous slides, reporting changes", () => {
    const start = measured()
    const forward = update(start, next())
    expect(forward.model).toMatchObject({ index: 1, location: -300, animating: true, generation: 1 })
    expect(forward.outMessages).toEqual([OutMessage.SlideChanged({ index: 1 }), OutMessage.NextSlide()])
    expect(names(forward.commands)).toEqual(["CarouselWait"])
    expect(update(start, previous()).outMessages).toEqual([OutMessage.PreviousSlide()])
    expect(update(forward.model, previous()).model.index).toBe(0)
    expect(canScrollPrevious(start)).toBe(false)
    expect(canScrollNext(start)).toBe(true)
    expect(canScrollNext({ ...start, index: 3 })).toBe(false)
    expect(canScrollPrevious({ ...start, index: 3 })).toBe(true)
  })

  it("wraps around when looping and settles back inside the loop", () => {
    const context = { loop: true }
    const start = measured(context)
    const back = update(start, previous(), context)
    expect(back.model).toMatchObject({ index: 3, location: 300 })
    const done = update(back.model, Message.Settled({ generation: back.model.generation }), context).model
    expect(done).toMatchObject({ location: -900, animating: false })
    expect(update(back.model, Message.Settled({ generation: 0 }), context).model).toBe(back.model)
    expect(canScrollNext(start, context)).toBe(true)
    expect(canScrollPrevious(start, context)).toBe(true)
    expect(at(at(at(at(start, context), context), context), context).index).toBe(0)
  })

  it("scrolls to a slide", () => {
    expect(update(measured(), scrollToSlide(3)).model).toMatchObject({ index: 3, location: -900 })
    expect(update(measured(), scrollToSlide(9)).model.index).toBe(3)
  })

  it("follows a drag and settles it on release", () => {
    const start = measured()
    const dragging = update(
      update(start, Message.DragMoved({ delta: -40 })).model,
      Message.DragMoved({ delta: -100 })
    ).model
    expect(dragging).toMatchObject({ location: -100, dragStart: Option.some(0), animating: false })
    const flicked = update(dragging, Message.DragEnded({ velocity: -1, pointer: "mouse" }))
    expect(flicked.model).toMatchObject({ index: 1, location: -300, dragStart: Option.none() })
    const back = update(
      update(start, Message.DragMoved({ delta: 120 })).model,
      Message.DragEnded({ velocity: 0, pointer: "touch" })
    )
    expect(back.model).toMatchObject({ index: 0, location: 0 })
  })

  it("moves by indicator keys and focuses the chosen indicator", () => {
    const start = measured()
    const press = (key: string, index = 0, vertical = false) =>
      update(start, Message.PressedIndicatorKey({ index, key, vertical }))
    expect(press("ArrowRight").model.index).toBe(1)
    expect(names(press("ArrowRight").commands)).toEqual(["CarouselWait", "CarouselFocusIndicator"])
    expect(press("ArrowRight", 3).model.index).toBe(0)
    expect(press("ArrowLeft").model.index).toBe(3)
    expect(press("ArrowLeft", 2).model.index).toBe(1)
    expect(press("ArrowDown", 0, true).model.index).toBe(1)
    expect(press("ArrowUp", 1, true).model.index).toBe(0)
    expect(press("End").model.index).toBe(3)
    expect(press("Home", 2).model.index).toBe(0)
    expect(press("x").model).toBe(start)
    expect(indicatorId(start, 2)).toBe("c-indicator-2")
    expect(focusedIndicator()).toEqual(Message.FocusedIndicator())
    expect(update(start, focusedIndicator()).model).toBe(start)
    expect(settled(4)()).toEqual(Message.Settled({ generation: 4 }))
  })
})

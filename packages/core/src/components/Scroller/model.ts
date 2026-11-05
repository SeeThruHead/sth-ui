import { Schema } from "effect"
import { defineMessageUnion } from "foldkit/message"

const Drag = Schema.Struct({ startX: Schema.Finite, startScroll: Schema.Finite })

export const Model = Schema.Struct({
  id: Schema.String,
  canScrollStart: Schema.Boolean,
  canScrollEnd: Schema.Boolean,
  scrollLeft: Schema.Finite,
  drag: Schema.NullOr(Drag)
})

export type Model = typeof Model.Type

export const init = (config: { readonly id: string }): Model => ({
  id: config.id,
  canScrollStart: false,
  canScrollEnd: false,
  scrollLeft: 0,
  drag: null
})

export const Message = defineMessageUnion({
  Scrolled: { canScrollStart: Schema.Boolean, canScrollEnd: Schema.Boolean, scrollLeft: Schema.Finite },
  PressedStart: {},
  PressedEnd: {},
  Pressed: { x: Schema.Finite },
  Moved: { x: Schema.Finite },
  Released: {},
  CompletedScroll: {}
})

export type Message = typeof Message.Type

export const Action = defineMessageUnion({
  ScrollBy: { amount: Schema.Finite },
  ScrollTo: { left: Schema.Finite }
})

export type Action = typeof Action.Type

export type ScrollerContext = { readonly scrollAmount?: number; readonly draggable?: boolean }

export type Result = { readonly model: Model; readonly actions: ReadonlyArray<Action> }

const still = (model: Model): Result => ({ model, actions: [] })

export type ScrollMetrics = {
  readonly scrollLeft: number
  readonly scrollWidth: number
  readonly clientWidth: number
  readonly rtl: boolean
}

export const scrollState = (metrics: ScrollMetrics) => {
  const end = metrics.scrollWidth - metrics.clientWidth

  return metrics.rtl
    ? { canScrollStart: metrics.scrollLeft < -1, canScrollEnd: metrics.scrollLeft > -end + 1 }
    : { canScrollStart: metrics.scrollLeft > 1, canScrollEnd: metrics.scrollLeft < end - 1 }
}

export const update = (model: Model, message: Message, context: ScrollerContext = {}): Result =>
  Message.match(message, {
    Scrolled: ({ canScrollStart, canScrollEnd, scrollLeft }) =>
      still({ ...model, canScrollStart, canScrollEnd, scrollLeft }),
    PressedStart: () => ({ model, actions: [Action.ScrollBy({ amount: -(context.scrollAmount ?? 200) })] }),
    PressedEnd: () => ({ model, actions: [Action.ScrollBy({ amount: context.scrollAmount ?? 200 })] }),
    Pressed: ({ x }) =>
      context.draggable === false
        ? still(model)
        : still({ ...model, drag: { startX: x, startScroll: model.scrollLeft } }),
    Moved: ({ x }) =>
      model.drag === null
        ? still(model)
        : { model, actions: [Action.ScrollTo({ left: model.drag.startScroll - (x - model.drag.startX) })] },
    Released: () => still(model.drag === null ? model : { ...model, drag: null }),
    CompletedScroll: () => still(model)
  })

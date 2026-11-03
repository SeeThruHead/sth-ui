import * as stylex from "@stylexjs/stylex"
import { Array as Arr, Effect, Option, Queue, Schema, Stream } from "effect"
import type { Html, HtmlBuilder } from "foldkit/html"
import { defineMessageUnion } from "foldkit/message"
import * as Mount from "foldkit/mount"
import { defineTaggedUnion } from "foldkit/schema"
import * as Subscription from "foldkit/subscription"
import type { Child } from "../../content.ts"
import {
  collapse as collapsePane,
  expand as expandPane,
  isPixelMode,
  keyboard,
  magnitude,
  PaneSize,
  Panel,
  reset as resetHandle,
  resizeFrom,
  resolvePanel,
  toggleCollapse as togglePane,
  working
} from "../../hooks/splitter.ts"
import type { Change, Frame, KeyMove, RedistributeFn, Splitting } from "../../hooks/splitter.ts"
import { setDefinedVars, setStyle, stylesApi, sx, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps, Sx } from "../../styles/StylesApi.ts"
import { colorValue, isAccentName } from "../../theme/accent.ts"
import { filledColors } from "../../theme/accents.ts"
import { palette } from "../../theme/palette.stylex.ts"
import { accent, colors } from "../../theme/tokens.stylex.ts"
import { rem } from "../../theme/units.ts"
import { splitterVars } from "./Splitter.stylex.ts"

export type { PaneSize, Panel, RedistributeFn, RedistributeInput, ResolvedPanel } from "../../hooks/splitter.ts"

export const Orientation = Schema.Literals(["horizontal", "vertical"])
export type Orientation = typeof Orientation.Type

const Drag = defineTaggedUnion({
  Idle: {},
  Dragging: {
    handle: Schema.Finite,
    start: Schema.Finite,
    working: Schema.Array(Schema.Finite),
    raw: Schema.Array(PaneSize)
  }
})

export const Model = Schema.Struct({
  id: Schema.String,
  orientation: Orientation,
  dir: Schema.Literals(["ltr", "rtl"]),
  panels: Schema.Array(Panel),
  sizes: Schema.Array(PaneSize),
  preCollapse: Schema.Array(PaneSize),
  step: PaneSize,
  shiftStep: PaneSize,
  redistribute: Schema.Literals(["adjacent", "nearest", "equal"]),
  resetOnDoubleClick: Schema.Boolean,
  width: Schema.Finite,
  height: Schema.Finite,
  rootFont: Schema.Finite,
  drag: Drag
})
export type Model = typeof Model.Type

const Move = Schema.Literals(["decrease", "increase", "home", "end", "toggle"])

export const Message = defineMessageUnion({
  MeasuredContainer: { width: Schema.Finite, height: Schema.Finite, rootFont: Schema.Finite },
  PressedHandle: { handle: Schema.Finite, x: Schema.Finite, y: Schema.Finite },
  MovedPointer: { x: Schema.Finite, y: Schema.Finite },
  ReleasedPointer: { x: Schema.Finite, y: Schema.Finite },
  ReleasedHandle: {},
  PressedKey: { handle: Schema.Finite, move: Move, shift: Schema.Boolean },
  DoubleClickedHandle: { handle: Schema.Finite }
})
export type Message = typeof Message.Type

export const OutMessage = defineMessageUnion({
  ChangedSizes: { sizes: Schema.Array(PaneSize) },
  StartedResize: { handle: Schema.Finite },
  EndedResize: { handle: Schema.Finite, sizes: Schema.Array(PaneSize) },
  ChangedCollapse: { panel: Schema.Finite, collapsed: Schema.Boolean }
})
export type OutMessage = typeof OutMessage.Type

export type InitConfig = {
  readonly id: string
  readonly panels: ReadonlyArray<Panel>
  readonly sizes?: ReadonlyArray<PaneSize>
  readonly orientation?: Orientation
  readonly dir?: "ltr" | "rtl"
  readonly step?: PaneSize
  readonly shiftStep?: PaneSize
  readonly redistribute?: "nearest" | "equal"
  readonly resetOnDoubleClick?: boolean
}

export const init = (config: InitConfig): Model => {
  const sizes = config.sizes ?? config.panels.map((panel) => panel.defaultSize)

  return {
    id: config.id,
    orientation: config.orientation ?? "horizontal",
    dir: config.dir ?? "ltr",
    panels: config.panels,
    sizes,
    preCollapse: sizes,
    step: config.step ?? 1,
    shiftStep: config.shiftStep ?? 10,
    redistribute: config.redistribute ?? "adjacent",
    resetOnDoubleClick: config.resetOnDoubleClick ?? true,
    width: 0,
    height: 0,
    rootFont: 16,
    drag: Drag.Idle()
  }
}

export type Result = { readonly model: Model; readonly outMessages: ReadonlyArray<OutMessage> }

export type UpdateOptions = { readonly redistribute?: RedistributeFn }

const horizontal = (model: Model): boolean => model.orientation === "horizontal"

export const frameOf = (model: Model): Frame => ({
  pixel: isPixelMode(model.panels, model.sizes, [model.step, model.shiftStep]),
  container: horizontal(model) ? model.width : model.height,
  rootFont: model.rootFont
})

const splittingOf = (model: Model, options: UpdateOptions): Splitting => ({
  panels: model.panels,
  sizes: model.sizes,
  preCollapse: model.preCollapse,
  redistribute: options.redistribute ?? (model.redistribute === "adjacent" ? undefined : model.redistribute)
})

const waiting = (model: Model): boolean => frameOf(model).pixel && unmeasured(model)

const changed = (model: Model, change: Change): Result => ({
  model: { ...model, sizes: change.sizes, preCollapse: change.preCollapse },
  outMessages: [
    ...(change.sizes === model.sizes ? [] : [OutMessage.ChangedSizes({ sizes: change.sizes })]),
    ...change.collapses.map((collapsed) => OutMessage.ChangedCollapse(collapsed))
  ]
})

const applied = (model: Model, change: Change): Result =>
  waiting(model) ? { model, outMessages: [] } : changed(model, change)

const pointerOf = (model: Model, x: number, y: number): number => (horizontal(model) ? x : y)

const unmeasured = (model: Model): boolean => frameOf(model).container === 0

const dragged = (model: Model, x: number, y: number, options: UpdateOptions): Result => {
  if (model.drag._tag === "Idle") return { model, outMessages: [] }
  if (unmeasured(model)) return { model, outMessages: [] }
  const frame = frameOf(model)
  const direction = model.dir === "rtl" && horizontal(model) ? -1 : 1
  const moved = direction * (pointerOf(model, x, y) - model.drag.start)
  const delta = frame.pixel ? moved : (moved / frame.container) * 100

  return applied(model, resizeFrom(splittingOf(model, options), model.drag, frame, model.drag.handle, delta))
}

const ended = (model: Model): Result => {
  if (model.drag._tag === "Idle") return { model, outMessages: [] }

  return {
    model: { ...model, drag: Drag.Idle() },
    outMessages: [OutMessage.EndedResize({ handle: model.drag.handle, sizes: model.sizes })]
  }
}

const released = (model: Model, x: number, y: number, options: UpdateOptions): Result => {
  if (model.drag._tag === "Idle") return { model, outMessages: [] }
  const handle = model.drag.handle
  const result = dragged(model, x, y, options)

  return {
    model: { ...result.model, drag: Drag.Idle() },
    outMessages: [...result.outMessages, OutMessage.EndedResize({ handle, sizes: result.model.sizes })]
  }
}

export const updateWith =
  (options: UpdateOptions) =>
  (model: Model, message: Message): Result =>
    Message.match(message, {
      MeasuredContainer: ({ width, height, rootFont }) => ({
        model: { ...model, width, height, rootFont },
        outMessages: []
      }),
      PressedHandle: ({ handle, x, y }) => ({
        model: {
          ...model,
          drag: Drag.Dragging({
            handle,
            start: pointerOf(model, x, y),
            working: working(model.sizes, frameOf(model)),
            raw: model.sizes
          })
        },
        outMessages: [OutMessage.StartedResize({ handle })]
      }),
      MovedPointer: ({ x, y }) => dragged(model, x, y, options),
      ReleasedPointer: ({ x, y }) => released(model, x, y, options),
      ReleasedHandle: () => ended(model),
      PressedKey: ({ handle, move, shift }) =>
        applied(
          model,
          keyboard(splittingOf(model, options), frameOf(model), handle, move, shift ? model.shiftStep : model.step)
        ),
      DoubleClickedHandle: ({ handle }) =>
        model.resetOnDoubleClick
          ? applied(model, resetHandle(splittingOf(model, options), frameOf(model), handle))
          : { model, outMessages: [] }
    })

export const update = updateWith({})

export const setSizes = (model: Model, sizes: ReadonlyArray<PaneSize>): Model => ({ ...model, sizes })

export const collapse = (model: Model, panel: number): Result =>
  applied(model, collapsePane(splittingOf(model, {}), frameOf(model), panel))

export const expand = (model: Model, panel: number): Result =>
  applied(model, expandPane(splittingOf(model, {}), frameOf(model), panel))

export const toggleCollapse = (model: Model, panel: number): Result =>
  applied(model, togglePane(splittingOf(model, {}), frameOf(model), panel))

export const reset = (model: Model, handle: number): Result =>
  applied(model, resetHandle(splittingOf(model, {}), frameOf(model), handle))

export const isDragging = (model: Model): boolean => model.drag._tag === "Dragging"

const dragStyles = (orientation: Orientation): Stream.Stream<Message> =>
  Stream.callback<Message>(() =>
    Effect.acquireRelease(
      Effect.sync(() => {
        const sheet = document.createElement("style")
        sheet.append(
          `:root { user-select: none !important; -webkit-user-select: none !important; cursor: ${orientation === "horizontal" ? "col-resize" : "row-resize"} !important; }`
        )
        document.head.append(sheet)

        return sheet
      }),
      (sheet) => Effect.sync(() => sheet.remove())
    ).pipe(Effect.flatMap(() => Effect.never))
  )

const pointerStream = (orientation: Orientation): Stream.Stream<Message> =>
  Stream.merge(
    Stream.merge(
      Stream.fromEventListener<PointerEvent>(document, "pointermove").pipe(
        Stream.map((event) => Message.MovedPointer({ x: event.clientX, y: event.clientY }))
      ),
      Stream.fromEventListener<PointerEvent>(document, "pointerup").pipe(
        Stream.map((event) => Message.ReleasedPointer({ x: event.clientX, y: event.clientY }))
      )
    ),
    dragStyles(orientation)
  )

export const subscriptions = Subscription.make<Model, Message>()((entry) => ({
  dragPointer: entry(
    { dragging: Schema.Boolean, orientation: Orientation },
    {
      modelToDependencies: (model) => ({ dragging: isDragging(model), orientation: model.orientation }),
      dependenciesToStream: ({ dragging, orientation }) =>
        Stream.when(
          pointerStream(orientation),
          Effect.sync(() => dragging)
        )
    }
  )
}))

const rootFontSize = (): number => Number.parseFloat(getComputedStyle(document.documentElement).fontSize)

const MeasureSplitter = Mount.defineStream("MeasureSplitter", {
  messages: [Message.MeasuredContainer],
  execute: ({ element }) =>
    Stream.callback<typeof Message.MeasuredContainer.Type>((queue) =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const observer = new ResizeObserver(() => {
            const box = element.getBoundingClientRect()
            Queue.offerUnsafe(
              queue,
              Message.MeasuredContainer({ width: box.width, height: box.height, rootFont: rootFontSize() })
            )
          })
          observer.observe(element)

          return observer
        }),
        (observer) => Effect.sync(() => observer.disconnect())
      ).pipe(Effect.flatMap(() => Effect.never))
    )
})

export type SplitterPart = "root" | "pane" | "handle" | "thumb"

export type SplitterOptions = {
  readonly lineSize?: number | string
  readonly handleColor?: string
  readonly withHandle?: boolean
}

export type SplitterProps<M> = SplitterOptions &
  StylesApiProps<SplitterPart> & {
    readonly model: Model
    readonly toParentMessage: (message: Message) => M
    readonly handleIcon?: Child
    readonly children: ReadonlyArray<Child>
  }

export type SplitterConfig = ComponentConfig<SplitterOptions, SplitterPart>

const styles = stylex.create({
  root: {
    [splitterVars.lineSize]: "0.125rem",
    [splitterVars.handleColor]: colors.body,
    display: "flex",
    flexDirection: "row"
  },
  vertical: { flexDirection: "column" },
  pane: { flexGrow: 0, flexShrink: 1, overflow: "auto" },
  handle: {
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: splitterVars.lineSize,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    touchAction: "none",
    outline: "none",
    backgroundColor: splitterVars.handleColor,
    cursor: "col-resize"
  },
  handleVertical: { cursor: "row-resize" },
  thumb: {
    position: "absolute",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "1000px",
    color: colors.dimmed,
    transition: "color 100ms ease",
    backgroundColor: `light-dark(${palette.white}, ${palette.dark6})`,
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: `light-dark(${palette.gray3}, ${palette.dark4})`,
    width: "0.75rem",
    height: "3.75rem",
    boxShadow: { default: null, [stylex.when.ancestor(":focus-visible")]: `0 0 0 2px ${accent.filled}` }
  },
  thumbVertical: { width: "3.75rem", height: "0.75rem" },
  icon: { width: "100%", height: "100%" }
})

const grips: { readonly [Name in Orientation]: ReadonlyArray<string> } = {
  horizontal: ["M8 5", "M8 12", "M8 19", "M14 5", "M14 12", "M14 19"],
  vertical: ["M5 8", "M12 8", "M19 8", "M5 14", "M12 14", "M19 14"]
}

const grip = <M>(h: HtmlBuilder<M>, orientation: Orientation): Html =>
  h.svg(
    [
      ...sx(h, styles.icon),
      h.Attribute("viewBox", "0 0 24 24"),
      h.Attribute("fill", "none"),
      h.Attribute("stroke", "currentColor"),
      h.Attribute("stroke-width", "2"),
      h.Attribute("stroke-linecap", "round"),
      h.Attribute("stroke-linejoin", "round"),
      h.AriaHidden(true)
    ],
    grips[orientation].map((start) => h.path([h.Attribute("d", `${start}a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`)], []))
  )

const paneStyle = (size: PaneSize, frame: Frame): Sx => {
  if (!frame.pixel) return setStyle(["flexBasis", `${magnitude(size)}%`])
  if (typeof size === "string" && !size.endsWith("%"))
    return setStyle(["flexGrow", "0"], ["flexShrink", "1"], ["flexBasis", size])

  return setStyle(["flexGrow", String(magnitude(size))], ["flexShrink", "1"], ["flexBasis", "0"])
}

const keyMoves: { readonly [Name in Orientation]: { readonly [key: string]: KeyMove } } = {
  horizontal: { ArrowLeft: "decrease", ArrowRight: "increase", Home: "home", End: "end", Enter: "toggle" },
  vertical: { ArrowUp: "decrease", ArrowDown: "increase", Home: "home", End: "end", Enter: "toggle" }
}

const flipped: { readonly [Name in KeyMove]: KeyMove } = {
  decrease: "increase",
  increase: "decrease",
  home: "home",
  end: "end",
  toggle: "toggle"
}

const keyMove = (model: Model, key: string): Option.Option<KeyMove> =>
  Option.map(Option.fromNullishOr(keyMoves[model.orientation][key]), (move) =>
    model.dir === "rtl" && key.startsWith("Arrow") ? flipped[move] : move
  )

const handleColorOf = (color: string): string => (isAccentName(color) ? filledColors[color] : colorValue(color))

const lineSizeOf = (size: number | string): string => (typeof size === "number" ? rem(size) : size)

export const Splitter =
  (config: { readonly Splitter?: SplitterConfig }) =>
  <M>(h: HtmlBuilder<M>, input: SplitterProps<M>): Html => {
    const props = withDefaults(config.Splitter, input)
    const getStyles = stylesApi<M, SplitterPart>(h, props, config.Splitter, "root")
    const { model, toParentMessage } = props
    const vertical = model.orientation === "vertical"
    const frame = frameOf(model)
    const values = working(model.sizes, frame)
    const panels = model.panels.map((panel) => resolvePanel(panel, frame))
    const activeHandle = model.drag._tag === "Dragging" ? model.drag.handle : -1
    const handle = (index: number): Html =>
      h.div(
        [
          ...getStyles("handle", styles.handle, vertical && styles.handleVertical, stylex.defaultMarker()),
          h.Role("separator"),
          h.AriaOrientation(model.orientation),
          h.AriaValuenow(Math.round(Arr.getUnsafe(values, index))),
          h.AriaValuemin(Math.round(Arr.getUnsafe(panels, index).min)),
          h.AriaValuemax(Math.round(Arr.getUnsafe(panels, index).max)),
          h.Tabindex(0),
          h.DataAttribute("orientation", model.orientation),
          ...(activeHandle === index ? [h.DataAttribute("active", "")] : []),
          h.OnPointerDown((_type, button, _screenX, _screenY, _time, x, y) =>
            button === 0 ? Option.some(toParentMessage(Message.PressedHandle({ handle: index, x, y }))) : Option.none()
          ),
          h.OnPointerUp(() => Option.some(toParentMessage(Message.ReleasedHandle()))),
          h.OnKeyDownPreventDefault((key, modifiers) =>
            Option.map(keyMove(model, key), (move) =>
              toParentMessage(Message.PressedKey({ handle: index, move, shift: modifiers.shiftKey }))
            )
          ),
          h.OnDoubleClick(toParentMessage(Message.DoubleClickedHandle({ handle: index })))
        ],
        props.withHandle === false
          ? []
          : [
              h.div(
                [
                  ...getStyles("thumb", styles.thumb, vertical && styles.thumbVertical),
                  h.DataAttribute("orientation", model.orientation),
                  ...(activeHandle === index ? [h.DataAttribute("active", "")] : [])
                ],
                [props.handleIcon ?? grip(h, vertical ? "vertical" : "horizontal")]
              )
            ]
      )
    const pane = (child: Child, index: number): ReadonlyArray<Html> => {
      const size = Arr.getUnsafe(model.sizes, index)
      const paneView = h.div(
        [
          ...getStyles("pane", styles.pane, paneStyle(size, frame)),
          ...(magnitude(size) === 0 ? [h.DataAttribute("collapsed", "")] : [])
        ],
        [child]
      )

      return index === 0 ? [paneView] : [handle(index - 1), paneView]
    }

    return h.div(
      [
        ...getStyles(
          "root",
          styles.root,
          vertical && styles.vertical,
          setDefinedVars(
            [splitterVars.lineSize, props.lineSize === undefined ? undefined : lineSizeOf(props.lineSize)],
            [splitterVars.handleColor, props.handleColor === undefined ? undefined : handleColorOf(props.handleColor)]
          )
        ),
        h.Id(model.id),
        h.DataAttribute("orientation", model.orientation),
        h.OnMount(Mount.mapMessage(MeasureSplitter(), toParentMessage))
      ],
      props.children.flatMap(pane)
    )
  }

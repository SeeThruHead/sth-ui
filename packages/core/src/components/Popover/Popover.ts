import * as stylex from "@stylexjs/stylex"
import * as FoldkitPopover from "@foldkit/ui/popover"
import type { ChildAttribute, Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "../../content.ts"
import { radiusValue, shadowValue } from "../../styles/styleProps.ts"
import type { StyleValue } from "../../styles/styleProps.ts"
import { mapDefined, setDefinedStyle, setVars, stylesApi, sx, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "../../styles/StylesApi.ts"
import { palette } from "../../theme/palette.stylex.ts"
import { radius, space } from "../../theme/tokens.stylex.ts"
import { rem } from "../../theme/units.ts"
import { popoverVars } from "./Popover.stylex.ts"

export const { Message, OutMessage, update, open, close, buttonId } = FoldkitPopover

export const Model = FoldkitPopover.Model

export type Model = FoldkitPopover.Model

export type Message = FoldkitPopover.Message

export type OutMessage = FoldkitPopover.OutMessage

export const init = (config: FoldkitPopover.InitConfig): Model => FoldkitPopover.init({ isAnimated: true, ...config })

export type PopoverPart = "dropdown" | "arrow"

export type FloatingPosition = NonNullable<FoldkitPopover.ViewInputs["anchor"]["placement"]>

export type PopoverOptions = {
  readonly position?: FloatingPosition
  readonly offset?: number
  readonly width?: "target" | "max-content" | number | (string & {})
  readonly withArrow?: boolean
  readonly arrowSize?: number
  readonly arrowOffset?: number
  readonly arrowRadius?: number
  readonly arrowPosition?: "side" | "center"
  readonly withinPortal?: boolean
  readonly zIndex?: number | string
  readonly radius?: StyleValue
  readonly shadow?: string
}

export type PopoverProps<M> = PopoverOptions &
  StylesApiProps<PopoverPart> & {
    readonly model: Model
    readonly toParentMessage: (message: Message) => M
    readonly target: (bind: ReadonlyArray<ChildAttribute>) => Html
    readonly disabled?: boolean
    readonly focusSelector?: string
    readonly children: ReadonlyArray<Child>
  }

export type PopoverConfig = ComponentConfig<PopoverOptions, PopoverPart>

const side = (name: "top" | "right" | "bottom" | "left") => stylex.when.ancestor(`:is([data-placement="${name}"])`)

const half = `calc(${popoverVars.arrowSize} / -2)`

const styles = stylex.create({
  frame: { display: "contents" },
  dropdown: {
    position: "absolute",
    zIndex: popoverVars.zIndex,
    width: popoverVars.width,
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: `light-dark(${palette.gray2}, ${palette.dark4})`,
    backgroundColor: `light-dark(${palette.white}, ${palette.dark6})`,
    paddingBlock: space.sm,
    paddingInline: space.md,
    borderRadius: radius.default,
    outline: { default: null, ":focus": "none" },
    opacity: { default: 1, ":is([data-closed])": 0 },
    transitionProperty: "opacity",
    transitionDuration: "150ms",
    transitionTimingFunction: "ease"
  },
  arrow: {
    position: "absolute",
    zIndex: 1,
    width: popoverVars.arrowSize,
    height: popoverVars.arrowSize,
    transform: "rotate(45deg)",
    backgroundColor: "inherit",
    borderWidth: "1px",
    borderStyle: "solid",
    borderTopColor: {
      default: "inherit",
      [side("top")]: "transparent",
      [side("right")]: "transparent"
    },
    borderRightColor: {
      default: "inherit",
      [side("bottom")]: "transparent"
    },
    borderBottomColor: {
      default: "inherit",
      [side("bottom")]: "transparent",
      [side("left")]: "transparent"
    },
    borderLeftColor: {
      default: "inherit",
      [side("top")]: "transparent",
      [side("left")]: "transparent"
    },
    top: {
      default: null,
      [side("bottom")]: half,
      [side("left")]: popoverVars.alongY,
      [side("right")]: popoverVars.alongY
    },
    bottom: { default: null, [side("top")]: half },
    left: {
      default: null,
      [side("right")]: half,
      [side("top")]: popoverVars.alongX,
      [side("bottom")]: popoverVars.alongX
    },
    right: { default: null, [side("left")]: half },
    clipPath: {
      default: null,
      [side("bottom")]: "polygon(0 100%, 0 0, 100% 0)",
      [side("top")]: "polygon(0 100%, 100% 100%, 100% 0)",
      [side("left")]: "polygon(100% 0, 0 0, 100% 100%)",
      [side("right")]: "polygon(0 100%, 0 0, 100% 100%)"
    }
  }
})

const along = (options: PopoverOptions, axis: "--arrow-x" | "--arrow-y"): string => {
  const placement = (options.position ?? "bottom").split("-")[1]
  const offset = `${options.arrowOffset ?? 5}px`
  if (options.arrowPosition === "center" || placement === undefined) return `var(${axis}, 0px)`
  if (placement === "start") return offset

  return `calc(100% - ${offset} - ${popoverVars.arrowSize})`
}

const widthOf = (width: PopoverOptions["width"]): string => {
  if (width === undefined) return "max-content"
  if (width === "target") return "var(--button-width)"

  return typeof width === "number" ? rem(width) : width
}

export const Popover =
  (config: { readonly Popover?: PopoverConfig }) =>
  <M>(h: HtmlBuilder<M>, input: PopoverProps<M>): Html => {
    const props = withDefaults(config.Popover, input)
    const getStyles = stylesApi<M, PopoverPart>(h, props, config.Popover, "dropdown")
    const withArrow = props.withArrow === true
    const arrowSize = props.arrowSize ?? 7
    const dropdown = (render: FoldkitPopover.RenderInfo): Html =>
      h.div(
        [
          ...render.panel,
          ...getStyles(
            "dropdown",
            styles.dropdown,
            stylex.defaultMarker(),
            setVars(
              [popoverVars.zIndex, String(props.zIndex ?? 300)],
              [popoverVars.width, widthOf(props.width)],
              [popoverVars.arrowSize, `${arrowSize}px`],
              [popoverVars.alongX, along(props, "--arrow-x")],
              [popoverVars.alongY, along(props, "--arrow-y")]
            ),
            setDefinedStyle(
              ["borderRadius", mapDefined(props.radius, radiusValue)],
              ["boxShadow", mapDefined(props.shadow, shadowValue)]
            )
          )
        ],
        [
          ...props.children,
          ...(withArrow
            ? [
                h.div(
                  [
                    ...render.arrow,
                    ...getStyles(
                      "arrow",
                      styles.arrow,
                      setDefinedStyle(["borderRadius", mapDefined(props.arrowRadius, (value) => `${value}px`)])
                    )
                  ],
                  []
                )
              ]
            : [])
        ]
      )

    return h.submodel({
      slotId: props.model.id,
      model: props.model,
      view: FoldkitPopover.view,
      toParentMessage: props.toParentMessage,
      viewInputs: {
        anchor: {
          placement: props.position ?? "bottom",
          gap: (props.offset ?? 8) + (withArrow ? arrowSize / 2 : 0),
          portal: props.withinPortal ?? true
        },
        isDisabled: props.disabled === true,
        arrowPadding: props.arrowOffset ?? 5,
        ...(props.focusSelector === undefined ? {} : { focusSelector: props.focusSelector }),
        toView: (render) =>
          h.div(sx(h, styles.frame), [props.target(render.button), ...(render.isVisible ? [dropdown(render)] : [])])
      }
    })
  }

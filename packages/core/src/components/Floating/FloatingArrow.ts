import * as stylex from "@stylexjs/stylex"
import { setVars } from "../../styles/StylesApi.ts"
import { floatingVars } from "./Floating.stylex.ts"

export type FloatingPlacement =
  | "top"
  | "right"
  | "bottom"
  | "left"
  | "top-start"
  | "top-end"
  | "right-start"
  | "right-end"
  | "bottom-start"
  | "bottom-end"
  | "left-start"
  | "left-end"

export type ArrowOptions = {
  readonly position: FloatingPlacement
  readonly arrowSize: number
  readonly arrowOffset: number
  readonly arrowRadius: number
  readonly arrowPosition: "side" | "center"
  readonly centre: "anchor" | "self"
}

const side = (name: "top" | "right" | "bottom" | "left") => stylex.when.ancestor(`:is([data-placement="${name}"])`)

const half = `calc(${floatingVars.arrowSize} / -2)`

export const arrowStyles = stylex.create({
  arrow: {
    position: "absolute",
    zIndex: 1,
    width: floatingVars.arrowSize,
    height: floatingVars.arrowSize,
    transform: "rotate(45deg)",
    backgroundColor: "inherit",
    top: {
      default: null,
      [side("bottom")]: half,
      [side("left")]: floatingVars.alongY,
      [side("right")]: floatingVars.alongY
    },
    bottom: { default: null, [side("top")]: half },
    left: {
      default: null,
      [side("right")]: half,
      [side("top")]: floatingVars.alongX,
      [side("bottom")]: floatingVars.alongX
    },
    right: { default: null, [side("left")]: half },
    borderTopLeftRadius: { default: 0, [side("bottom")]: floatingVars.arrowRadius },
    borderTopRightRadius: { default: 0, [side("left")]: floatingVars.arrowRadius },
    borderBottomLeftRadius: { default: 0, [side("right")]: floatingVars.arrowRadius },
    borderBottomRightRadius: { default: 0, [side("top")]: floatingVars.arrowRadius }
  },
  bordered: {
    borderWidth: "1px",
    borderStyle: "solid",
    borderTopColor: { default: "inherit", [side("top")]: "transparent", [side("right")]: "transparent" },
    borderRightColor: { default: "inherit", [side("bottom")]: "transparent" },
    borderBottomColor: { default: "inherit", [side("bottom")]: "transparent", [side("left")]: "transparent" },
    borderLeftColor: { default: "inherit", [side("top")]: "transparent", [side("left")]: "transparent" },
    clipPath: {
      default: null,
      [side("bottom")]: "polygon(0 100%, 0 0, 100% 0)",
      [side("top")]: "polygon(0 100%, 100% 100%, 100% 0)",
      [side("left")]: "polygon(100% 0, 0 0, 100% 100%)",
      [side("right")]: "polygon(0 100%, 0 0, 100% 100%)"
    }
  },
  borderless: { borderWidth: 0 }
})

const along = (options: ArrowOptions, axis: "x" | "y"): string => {
  const placement = options.position.split("-")[1]
  const offset = `${options.arrowOffset}px`
  const centre = options.centre === "anchor" ? `var(--arrow-${axis}, 0px)` : `calc(50% - ${floatingVars.arrowSize} / 2)`
  if (options.arrowPosition === "center" || placement === undefined) return centre
  if (placement === "start") return offset

  return `calc(100% - ${offset} - ${floatingVars.arrowSize})`
}

export const arrowVars = (options: ArrowOptions) =>
  setVars(
    [floatingVars.arrowSize, `${options.arrowSize}px`],
    [floatingVars.alongX, along(options, "x")],
    [floatingVars.alongY, along(options, "y")],
    [floatingVars.arrowRadius, `${options.arrowRadius}px`]
  )

import * as stylex from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "../../content.ts"
import { stylesApi, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "../../styles/StylesApi.ts"
import { accentStyle } from "../../theme/accent.ts"
import { accent } from "../../theme/tokens.stylex.ts"
import { rem } from "../../theme/units.ts"
import { loaderVars } from "./Loader.stylex.ts"

export type LoaderPart = "root"

export type LoaderType = "oval" | "bars" | "dots"

export type LoaderSize = "xs" | "sm" | "md" | "lg" | "xl"

export type LoaderOptions = {
  readonly size?: LoaderSize | number | (string & {})
  readonly color?: string
  readonly type?: LoaderType
}

export type LoaderProps = LoaderOptions &
  StylesApiProps<LoaderPart> & {
    readonly label?: string
    readonly children?: ReadonlyArray<Child>
  }

export type LoaderConfig = ComponentConfig<LoaderOptions, LoaderPart>

const ovalSpin = stylex.keyframes({ "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } })

const barsPulse = stylex.keyframes({
  "0%": { transform: "scale(0.6)", opacity: 0 },
  "50%, 100%": { transform: "scale(1)" }
})

const dotsPulse = stylex.keyframes({
  "0%, 100%": { transform: "scale(1)", opacity: 1 },
  "50%": { transform: "scale(0.6)", opacity: 0.5 }
})

const sizes = stylex.create({
  xs: { [loaderVars.size]: "18px" },
  sm: { [loaderVars.size]: "22px" },
  md: { [loaderVars.size]: "36px" },
  lg: { [loaderVars.size]: "44px" },
  xl: { [loaderVars.size]: "58px" },
  custom: (size: string) => ({ [loaderVars.size]: size }),
  color: (color: string) => ({ [loaderVars.color]: color })
})

const styles = stylex.create({
  base: { [loaderVars.color]: accent.filled },
  oval: {
    display: "inline-block",
    boxSizing: "border-box",
    width: loaderVars.size,
    height: loaderVars.size,
    borderRadius: "10000px",
    borderWidth: `calc(${loaderVars.size} / 8)`,
    borderStyle: "solid",
    borderTopColor: loaderVars.color,
    borderRightColor: loaderVars.color,
    borderBottomColor: loaderVars.color,
    borderLeftColor: "transparent",
    animationName: ovalSpin,
    animationDuration: "1.2s",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite"
  },
  bars: {
    position: "relative",
    width: loaderVars.size,
    height: loaderVars.size,
    display: "flex",
    gap: `calc(${loaderVars.size} / 5)`
  },
  bar: {
    flex: 1,
    backgroundColor: loaderVars.color,
    animationName: barsPulse,
    animationDuration: "1.2s",
    animationTimingFunction: "cubic-bezier(0, 0.5, 0.5, 1)",
    animationIterationCount: "infinite",
    borderRadius: "2px"
  },
  dots: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: `calc(${loaderVars.size} / 10)`,
    position: "relative",
    width: loaderVars.size,
    height: loaderVars.size
  },
  dot: {
    width: `calc(${loaderVars.size} / 3 - ${loaderVars.size} / 15)`,
    height: `calc(${loaderVars.size} / 3 - ${loaderVars.size} / 15)`,
    borderRadius: "50%",
    backgroundColor: loaderVars.color,
    animationName: dotsPulse,
    animationDuration: "0.8s",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite"
  },
  barDelay0: { animationDelay: "-240ms" },
  barDelay1: { animationDelay: "-120ms" },
  barDelay2: { animationDelay: "0ms" },
  dotDelay: { animationDelay: "0.4s" }
})

const pieceStyles = (type: LoaderType) =>
  type === "bars"
    ? [
        [styles.bar, styles.barDelay0],
        [styles.bar, styles.barDelay1],
        [styles.bar, styles.barDelay2]
      ]
    : [[styles.dot], [styles.dot, styles.dotDelay], [styles.dot]]

const isLoaderSize = (size: string): size is LoaderSize => ["xs", "sm", "md", "lg", "xl"].includes(size)

const sizeStyle = (size: LoaderOptions["size"]) => {
  if (size === undefined) return null
  if (typeof size === "number") return sizes.custom(rem(size))
  if (isLoaderSize(size)) return sizes[size]

  return sizes.custom(size)
}

export const Loader =
  (config: { readonly Loader?: LoaderConfig }) =>
  <M>(h: HtmlBuilder<M>, input: LoaderProps): Html => {
    const props = withDefaults(config.Loader, input)
    const getStyles = stylesApi(h, props, config.Loader, "root")
    const type = props.type ?? "oval"
    const color = accentStyle(props.color, (value) => sizes.color(value))
    const root = (shape: stylex.StyleXStyles) => getStyles("root", styles.base, ...color, sizeStyle(props.size), shape)
    const status = [h.Role("status"), h.AriaLabel(props.label ?? "Loading")]
    if (props.children !== undefined) return h.span([...root(null), ...status], props.children)
    if (type === "oval") return h.span([...root(styles.oval), ...status], [])

    return h.span(
      [...root(type === "bars" ? styles.bars : styles.dots), ...status],
      pieceStyles(type).map((piece) => h.span([h.Class(stylex.props(...piece).className ?? "")], []))
    )
  }

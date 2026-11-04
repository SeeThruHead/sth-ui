import * as stylex from "@stylexjs/stylex"
import { Predicate } from "effect"
import type { Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "../../content.ts"
import { setStyle, setVars, stylesApi, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, ElementAttribute, StylesApiProps, Sx } from "../../styles/StylesApi.ts"
import { styleProps } from "../../styles/styleProps.ts"
import type { Responsive, StyleProps, StyleValue } from "../../styles/styleProps.ts"
import { palette } from "../../theme/palette.stylex.ts"
import { colors, zIndex } from "../../theme/tokens.stylex.ts"
import type { BoxElement } from "../Box/Box.ts"
import { shellVars } from "./AppShell.stylex.ts"
import { shellPointVars } from "./layout.ts"
import type { EdgeConfiguration, ShellLayout, ShellMode, SideConfiguration } from "./layout.ts"
import { shellRules } from "./rules.ts"

export type { EdgeConfiguration, ShellLayout, ShellMode, ShellSize, SideConfiguration } from "./layout.ts"

export type AppShellPart = "root" | "navbar" | "header" | "main" | "aside" | "footer" | "section"

export type AppShellSlotName = "header" | "navbar" | "aside" | "footer" | "main"

export type AppShellSection = StyleProps & {
  readonly _tag: "AppShellSection"
  readonly grow?: boolean
  readonly component?: BoxElement
  readonly children: ReadonlyArray<Child>
}

export type AppShellSlot = StyleProps & {
  readonly _tag: "AppShellSlot"
  readonly part: AppShellSlotName
  readonly withBorder?: boolean
  readonly zIndex?: StyleValue
  readonly children: ReadonlyArray<Child | AppShellSection>
}

type SlotInput = Omit<AppShellSlot, "_tag" | "part">

export const appShellSection = (section: Omit<AppShellSection, "_tag">): AppShellSection => ({
  _tag: "AppShellSection",
  ...section
})

const slot =
  (part: AppShellSlotName) =>
  (input: SlotInput): AppShellSlot => ({ _tag: "AppShellSlot", part, ...input })

export const appShellHeader = slot("header")

export const appShellNavbar = slot("navbar")

export const appShellAside = slot("aside")

export const appShellFooter = slot("footer")

export const appShellMain = slot("main")

export type AppShellOptions = {
  readonly withBorder?: boolean
  readonly padding?: Responsive<StyleValue>
  readonly navbar?: SideConfiguration
  readonly aside?: SideConfiguration
  readonly header?: EdgeConfiguration
  readonly footer?: EdgeConfiguration
  readonly transitionDuration?: number
  readonly transitionTimingFunction?: string
  readonly zIndex?: StyleValue
  readonly layout?: ShellLayout
  readonly disabled?: boolean
  readonly mode?: ShellMode
}

export type AppShellProps = AppShellOptions &
  StylesApiProps<AppShellPart> & { readonly children: ReadonlyArray<AppShellSlot> }

export type AppShellConfig = ComponentConfig<AppShellOptions, AppShellPart>

const border = `light-dark(${palette.gray3}, ${palette.dark4})`

const styles = stylex.create({
  rootStatic: {
    display: "grid",
    gridTemplateColumns: shellVars.columns,
    gridTemplateRows: "auto 1fr auto",
    position: "relative",
    height: "100%",
    overflow: "auto"
  },
  side: {
    position: "fixed",
    display: "flex",
    flexDirection: "column",
    top: shellVars.headerOffset,
    height: `calc(100dvh - ${shellVars.headerOffset} - ${shellVars.footerOffset})`,
    backgroundColor: colors.body,
    transitionProperty: "transform, top, height",
    transitionDuration: shellVars.duration,
    transitionTimingFunction: shellVars.timing
  },
  sideAlt: { top: 0, height: "100dvh" },
  navbar: { insetInlineStart: 0, width: shellVars.navbarWidth, transform: shellVars.navbarTransform },
  navbarStatic: {
    position: shellVars.navbarPosition,
    gridRow: shellVars.navbarRow,
    gridColumn: shellVars.navbarColumn,
    display: shellVars.navbarDisplay,
    height: "100%"
  },
  navbarBorder: { borderInlineEndWidth: "1px", borderInlineEndStyle: "solid", borderInlineEndColor: border },
  aside: { insetInlineEnd: 0, width: shellVars.asideWidth, transform: shellVars.asideTransform },
  asideStatic: {
    position: shellVars.asidePosition,
    gridRow: shellVars.asideRow,
    gridColumn: shellVars.asideColumn,
    display: shellVars.asideDisplay,
    height: "100%"
  },
  asideBorder: { borderInlineStartWidth: "1px", borderInlineStartStyle: "solid", borderInlineStartColor: border },
  main: {
    paddingInlineStart: `calc(${shellVars.navbarOffset} + ${shellVars.padding})`,
    paddingInlineEnd: `calc(${shellVars.asideOffset} + ${shellVars.padding})`,
    paddingTop: `calc(${shellVars.headerOffset} + ${shellVars.padding})`,
    paddingBottom: `calc(${shellVars.footerOffset} + ${shellVars.padding})`,
    minHeight: "100dvh",
    transitionProperty: "padding",
    transitionDuration: shellVars.duration,
    transitionTimingFunction: shellVars.timing
  },
  mainStatic: {
    paddingInlineStart: shellVars.padding,
    paddingInlineEnd: shellVars.padding,
    paddingTop: shellVars.padding,
    paddingBottom: shellVars.padding,
    minHeight: "auto",
    gridColumn: `${shellVars.mainStart} / ${shellVars.mainEnd}`,
    gridRow: "2"
  },
  edge: {
    position: "fixed",
    insetInline: 0,
    backgroundColor: colors.body,
    transitionProperty: "transform, margin-inline-start, margin-inline-end",
    transitionDuration: shellVars.duration,
    transitionTimingFunction: shellVars.timing
  },
  edgeAlt: { marginInlineStart: shellVars.navbarOffset, marginInlineEnd: shellVars.asideOffset },
  edgeStaticAlt: {
    gridColumn: `${shellVars.mainStart} / ${shellVars.mainEnd}`,
    marginInlineStart: 0,
    marginInlineEnd: 0
  },
  header: { top: 0, height: shellVars.headerHeight },
  headerStatic: { position: "sticky", gridColumn: "1 / -1", gridRow: "1" },
  headerCollapsed: { transform: `translateY(calc(${shellVars.headerHeight} * -1))` },
  headerBorder: { borderBottomWidth: "1px", borderBottomStyle: "solid", borderBottomColor: border },
  footer: {
    bottom: 0,
    height: `calc(${shellVars.footerHeight} + env(safe-area-inset-bottom))`,
    paddingBottom: "env(safe-area-inset-bottom)"
  },
  footerStatic: { position: "sticky", gridColumn: "1 / -1", gridRow: "3" },
  footerCollapsed: { transform: `translateY(${shellVars.footerHeight})` },
  footerBorder: { borderTopWidth: "1px", borderTopStyle: "solid", borderTopColor: border },
  section: { flexGrow: 0 },
  sectionGrow: { flexGrow: 1 }
})

const isSection = (item: Child | AppShellSection): item is AppShellSection =>
  Predicate.isTagged(item, "AppShellSection")

type Frame = {
  readonly fixed: boolean
  readonly alt: boolean
  readonly staticAlt: boolean
}

const partStyles = (
  part: AppShellSlotName,
  frame: Frame,
  config: { readonly header?: EdgeConfiguration | undefined; readonly footer?: EdgeConfiguration | undefined },
  bordered: boolean
): ReadonlyArray<Sx> => {
  if (part === "main") return [styles.main, !frame.fixed && styles.mainStatic]
  if (part === "navbar")
    return [
      styles.side,
      frame.alt && styles.sideAlt,
      styles.navbar,
      !frame.fixed && styles.navbarStatic,
      bordered && styles.navbarBorder
    ]
  if (part === "aside")
    return [
      styles.side,
      frame.alt && styles.sideAlt,
      styles.aside,
      !frame.fixed && styles.asideStatic,
      bordered && styles.asideBorder
    ]
  if (part === "header")
    return [
      styles.edge,
      frame.alt && styles.edgeAlt,
      styles.header,
      !frame.fixed && styles.headerStatic,
      frame.staticAlt && styles.edgeStaticAlt,
      config.header?.collapsed === true && styles.headerCollapsed,
      bordered && styles.headerBorder
    ]

  return [
    styles.edge,
    frame.alt && styles.edgeAlt,
    styles.footer,
    !frame.fixed && styles.footerStatic,
    frame.staticAlt && styles.edgeStaticAlt,
    config.footer?.collapsed === true && styles.footerCollapsed,
    bordered && styles.footerBorder
  ]
}

const layer = (part: AppShellSlotName, value: string): Sx => {
  if (part === "navbar" || part === "aside") return setStyle(["zIndex", `calc(${value} + 1)`])

  return part === "main" ? null : setStyle(["zIndex", value])
}

export const AppShell =
  (config: { readonly AppShell?: AppShellConfig }) =>
  <M>(h: HtmlBuilder<M>, input: AppShellProps): Html => {
    const props = withDefaults(config.AppShell, input)
    const getStyles = stylesApi<M, AppShellPart>(h, props, config.AppShell, "root")
    const mode = props.mode ?? "fixed"
    const disabled = props.disabled === true
    const fixed = mode === "fixed"
    const alt = props.layout === "alt"
    const frame: Frame = { fixed, alt, staticAlt: alt && !fixed }
    const elements = { header: h.header, navbar: h.nav, aside: h.aside, footer: h.footer, main: h.main }
    const content = (children: AppShellSlot["children"]): ReadonlyArray<Child> =>
      children.map((item) =>
        isSection(item)
          ? h[item.component ?? "div"](
              [
                ...getStyles("section", styles.section, item.grow === true && styles.sectionGrow, ...styleProps(item)),
                ...(item.grow === true ? [h.DataAttribute("grow", "")] : [])
              ],
              item.children
            )
          : item
      )
    const view = (shellSlot: AppShellSlot): ReadonlyArray<Html> => {
      if (disabled && shellSlot.part !== "main") return []
      const bordered = shellSlot.part !== "main" && (shellSlot.withBorder ?? props.withBorder ?? true)
      const attributes: ReadonlyArray<ElementAttribute<M>> = [
        ...getStyles(
          shellSlot.part,
          ...partStyles(shellSlot.part, frame, props, bordered),
          layer(shellSlot.part, String(shellSlot.zIndex ?? props.zIndex ?? zIndex.app)),
          ...styleProps(shellSlot)
        ),
        ...(bordered ? [h.DataAttribute("with-border", "")] : [])
      ]

      return [elements[shellSlot.part](attributes, content(shellSlot.children))]
    }

    return h.div(
      [
        ...getStyles(
          "root",
          shellRules.points,
          setVars(
            ...shellPointVars({ ...props, mode, layout: props.layout ?? "default", disabled }),
            [shellVars.duration, `${props.transitionDuration ?? 200}ms`],
            [shellVars.timing, props.transitionTimingFunction ?? "ease"]
          ),
          !fixed && styles.rootStatic
        ),
        h.DataAttribute("mode", mode),
        ...(props.layout === undefined ? [] : [h.DataAttribute("layout", props.layout)]),
        ...(disabled ? [h.DataAttribute("disabled", "")] : [])
      ],
      props.children.flatMap(view)
    )
  }

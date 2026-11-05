import * as stylex from "@stylexjs/stylex"
import * as FoldkitMenu from "@foldkit/ui/menu"
import { Array as Arr, Option } from "effect"
import { childAttributes } from "foldkit/html"
import type { Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "../../content.ts"
import { radiusValue, shadowValue } from "../../styles/styleProps.ts"
import type { StyleValue } from "../../styles/styleProps.ts"
import { mapDefined, setDefinedStyle, setVars, stylesApi, sx, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "../../styles/StylesApi.ts"
import { themeColor } from "../../theme/accent.ts"
import { palette } from "../../theme/palette.stylex.ts"
import { colors, fontSize, fontWeight, radius, space } from "../../theme/tokens.stylex.ts"
import type { FloatingPlacement } from "../Floating/FloatingArrow.ts"
import type { RenderRoot } from "../Button/Button.ts"
import { dropdownStyles, dropdownWidth } from "../Popover/Popover.ts"
import { popoverVars } from "../Popover/Popover.stylex.ts"
import { menuVars } from "./Menu.stylex.ts"

const bundle = FoldkitMenu.create()

export const { Message, OutMessage, buttonId } = FoldkitMenu

export const { update, open, close, selectItem } = bundle

export const Model = FoldkitMenu.Model

export type Model = FoldkitMenu.Model

export type Message = FoldkitMenu.Message

export type OutMessage = FoldkitMenu.OutMessage

export const init = (config: FoldkitMenu.InitConfig): Model =>
  FoldkitMenu.init({ isAnimated: true, isModal: false, ...config })

export type MenuPart = "dropdown" | "item" | "itemLabel" | "itemSection" | "label" | "divider"

export type MenuItem = {
  readonly value: string
  readonly label: Child
  readonly leftSection?: Child
  readonly rightSection?: Child
  readonly color?: string
  readonly disabled?: boolean
  readonly group?: string
  readonly searchText?: string
}

export type MenuOptions = {
  readonly position?: FloatingPlacement
  readonly offset?: number
  readonly width?: "target" | number | (string & {})
  readonly withinPortal?: boolean
  readonly zIndex?: number | string
  readonly radius?: StyleValue
  readonly shadow?: string
}

export type MenuProps<M> = MenuOptions &
  StylesApiProps<MenuPart> & {
    readonly model: Model
    readonly toParentMessage: (message: Message) => M
    readonly target: (renderRoot: RenderRoot) => Html
    readonly items: ReadonlyArray<MenuItem>
    readonly labels?: { readonly [group: string]: Child }
    readonly disabled?: boolean
    readonly ariaLabel?: string
  }

export type MenuConfig = ComponentConfig<MenuOptions, MenuPart>

const styles = stylex.create({
  contents: { display: "contents" },
  dropdown: { paddingBlock: "4px", paddingInline: "4px" },
  item: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    fontSize: fontSize.sm,
    paddingBlock: `calc(${space.xs} / 1.5)`,
    paddingInline: space.sm,
    borderRadius: radius.default,
    color: menuVars.itemColor,
    userSelect: "none",
    cursor: "default",
    backgroundColor: {
      default: "transparent",
      ":is([data-menu-active])": menuVars.itemHover
    }
  },
  itemRoot: {
    [menuVars.itemColor]: colors.text,
    [menuVars.itemHover]: `light-dark(${palette.gray1}, ${palette.dark4})`
  },
  disabled: { color: colors.disabledColor, opacity: 0.6, cursor: "not-allowed" },
  itemLabel: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
  itemSection: { display: "flex", justifyContent: "center", alignItems: "center" },
  sectionLeft: { marginInlineEnd: space.xs },
  sectionRight: { marginInlineStart: space.xs },
  label: {
    color: colors.dimmed,
    fontWeight: fontWeight.medium,
    fontSize: fontSize.xs,
    paddingBlock: `calc(${space.xs} / 2)`,
    paddingInline: space.sm,
    cursor: "default"
  },
  divider: {
    marginBlock: "4px",
    borderTopWidth: "1px",
    borderTopStyle: "solid",
    borderTopColor: `light-dark(${palette.gray2}, ${palette.dark4})`
  }
})

const sideStyles = { left: styles.sectionLeft, right: styles.sectionRight }

const itemColor = (color: string) =>
  setVars(
    [menuVars.itemColor, themeColor(color)],
    [menuVars.itemHover, `color-mix(in srgb, ${themeColor(color)} 12%, transparent)`]
  )

export const Menu =
  (config: { readonly Menu?: MenuConfig }) =>
  <M>(h: HtmlBuilder<M>, input: MenuProps<M>): Html => {
    const props = withDefaults(config.Menu, input)
    const getStyles = stylesApi<M, MenuPart>(h, props, config.Menu, "dropdown")
    const position = props.position ?? "bottom"
    const items = props.items
    const itemAt = (index: number): MenuItem => Option.getOrThrow(Arr.get(items, index))
    const itemOf = (value: string): MenuItem => Option.getOrThrow(Arr.findFirst(items, (item) => item.value === value))
    const section = (side: "left" | "right", content: Child | undefined): ReadonlyArray<Html> =>
      content === undefined
        ? []
        : [
            h.span(
              [...getStyles("itemSection", styles.itemSection, sideStyles[side]), h.DataAttribute("position", side)],
              [content]
            )
          ]
    const itemView = (item: MenuItem, active: boolean): Html =>
      h.div(
        [
          ...getStyles(
            "item",
            styles.itemRoot,
            item.color === undefined ? null : itemColor(item.color),
            styles.item,
            item.disabled === true && styles.disabled
          ),
          ...(active ? [h.DataAttribute("menu-active", "")] : []),
          ...(item.disabled === true ? [h.DataAttribute("disabled", "")] : [])
        ],
        [
          ...section("left", item.leftSection),
          h.div(getStyles("itemLabel", styles.itemLabel), [item.label]),
          ...section("right", item.rightSection)
        ]
      )
    const labels = props.labels ?? {}
    const grouped = items.some((item) => item.group !== undefined)
    const dropdownAttributes = childAttributes([
      ...getStyles(
        "dropdown",
        dropdownStyles.dropdown,
        styles.dropdown,
        stylex.defaultMarker(),
        setVars([popoverVars.zIndex, String(props.zIndex ?? 300)], [popoverVars.width, dropdownWidth(props.width)]),
        setDefinedStyle(
          ["borderRadius", mapDefined(props.radius, radiusValue)],
          ["boxShadow", mapDefined(props.shadow, shadowValue)]
        )
      )
    ])
    const values = items.map((item) => item.value)
    const renderRoot: RenderRoot = (attributes, children) =>
      h.submodel({
        slotId: props.model.id,
        model: props.model,
        view: bundle.view,
        toParentMessage: props.toParentMessage,
        viewInputs: {
          items: values,
          itemToConfig: (value, context) => ({ content: itemView(itemOf(value), context.isActive) }),
          isItemDisabled: (_value, index) => itemAt(index).disabled === true,
          itemToSearchText: (value, index) => itemAt(index).searchText ?? value,
          isButtonDisabled: props.disabled === true,
          buttonContent: h.span(sx(h, styles.contents), children),
          buttonAttributes: attributes,
          attributes: childAttributes(sx(h, styles.contents)),
          itemsAttributes: dropdownAttributes,
          ...(grouped
            ? {
                itemGroupKey: (_value: string, index: number) => itemAt(index).group ?? "",
                groupToHeading: (key: string) =>
                  labels[key] === undefined
                    ? undefined
                    : { content: h.div(getStyles("label", styles.label), [labels[key]]) },
                separatorAttributes: childAttributes(getStyles("divider", styles.divider))
              }
            : {}),
          anchor: {
            placement: position,
            gap: props.offset ?? 8,
            portal: props.withinPortal ?? true
          },
          ...(props.ariaLabel === undefined ? {} : { ariaLabel: props.ariaLabel })
        }
      })

    return props.target(renderRoot)
  }

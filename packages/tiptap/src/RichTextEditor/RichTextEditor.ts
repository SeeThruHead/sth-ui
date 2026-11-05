import * as stylex from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import * as Mount from "foldkit/mount"
import type { Child } from "@sth-ui/core/content.ts"
import { setStyle, stylesApi, withDefaults } from "@sth-ui/core/styles/StylesApi.ts"
import type { ComponentConfig, GetStyles, StylesApiProps } from "@sth-ui/core/styles/StylesApi.ts"
import { sizeValue } from "@sth-ui/core/styles/styleProps.ts"
import type { StyleValue } from "@sth-ui/core/styles/styleProps.ts"
import { palette } from "@sth-ui/core/theme/palette.stylex.ts"
import { accent, colors, radius, space } from "@sth-ui/core/theme/tokens.stylex.ts"
import { controls } from "../controls.ts"
import type { ControlName } from "../controls.ts"
import { richTextEditorLabels } from "../labels.ts"
import type { RichTextEditorLabels } from "../labels.ts"
import { contentId, Message } from "./model.ts"
import type { EditorBundle, Model } from "./model.ts"

export type RichTextEditorPart = "root" | "toolbar" | "content" | "control" | "controlIcon" | "controlsGroup"

export type RichTextEditorVariant = "default" | "subtle"

export type RichTextEditorControlItem<M> =
  | { readonly _tag: "RichTextEditorNamedControl"; readonly name: ControlName }
  | {
      readonly _tag: "RichTextEditorControl"
      readonly label: string
      readonly children: ReadonlyArray<Child>
      readonly active?: boolean
      readonly interactive?: boolean
      readonly disabled?: boolean
      readonly onClick?: M
    }

export type RichTextEditorControlsGroup<M> = {
  readonly _tag: "RichTextEditorControlsGroup"
  readonly children: ReadonlyArray<RichTextEditorControlItem<M>>
}

export type RichTextEditorToolbar<M> = {
  readonly _tag: "RichTextEditorToolbar"
  readonly sticky?: boolean
  readonly stickyOffset?: StyleValue
  readonly children: ReadonlyArray<RichTextEditorControlsGroup<M> | RichTextEditorControlItem<M>>
}

export type RichTextEditorContent = { readonly _tag: "RichTextEditorContent" }

export type RichTextEditorSlot<M> = RichTextEditorToolbar<M> | RichTextEditorContent

export const richTextEditorControl = <M>(name: ControlName): RichTextEditorControlItem<M> => ({
  _tag: "RichTextEditorNamedControl",
  name
})

export const richTextEditorCustomControl = <M>(
  control: Omit<Extract<RichTextEditorControlItem<M>, { readonly _tag: "RichTextEditorControl" }>, "_tag">
): RichTextEditorControlItem<M> => ({ _tag: "RichTextEditorControl", ...control })

export const richTextEditorControlsGroup = <M>(
  children: ReadonlyArray<RichTextEditorControlItem<M>>
): RichTextEditorControlsGroup<M> => ({ _tag: "RichTextEditorControlsGroup", children })

export const richTextEditorToolbar = <M>(
  toolbar: Omit<RichTextEditorToolbar<M>, "_tag">
): RichTextEditorToolbar<M> => ({ _tag: "RichTextEditorToolbar", ...toolbar })

export const richTextEditorContent: RichTextEditorContent = { _tag: "RichTextEditorContent" }

export type RichTextEditorOptions = {
  readonly variant?: RichTextEditorVariant
  readonly labels?: Partial<RichTextEditorLabels>
}

export type RichTextEditorProps<M> = RichTextEditorOptions &
  StylesApiProps<RichTextEditorPart> & {
    readonly editor: EditorBundle
    readonly model: Model
    readonly toParentMessage: (message: Message) => M
    readonly children: ReadonlyArray<RichTextEditorSlot<M>>
  }

export type RichTextEditorConfig = ComponentConfig<RichTextEditorOptions, RichTextEditorPart>

const border = `light-dark(${palette.gray4}, ${palette.dark4})`

const styles = stylex.create({
  root: {
    position: "relative",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: border,
    borderRadius: radius.default
  },
  clipped: { overflow: "clip" },
  toolbar: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: space.sm,
    backgroundColor: colors.body,
    zIndex: 1,
    borderStartStartRadius: radius.default,
    borderStartEndRadius: radius.default,
    borderBottomWidth: "1px",
    borderBottomStyle: "solid",
    borderBottomColor: border
  },
  toolbarDefault: { paddingBlock: space.xs, paddingInline: space.md },
  toolbarSubtle: { padding: "4px", rowGap: 0 },
  sticky: { position: "sticky" },
  content: { backgroundColor: colors.body, borderRadius: radius.default },
  group: { display: "flex", backgroundColor: colors.body },
  control: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 0,
    borderRadius: radius.default,
    cursor: "default",
    borderWidth: 0,
    color: `light-dark(${palette.gray7}, ${palette.dark1})`,
    outlineOffset: "2px"
  },
  controlDefault: {
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: border,
    minWidth: "26px",
    height: "26px",
    backgroundColor: `light-dark(${palette.white}, ${palette.dark6})`
  },
  controlSubtle: {
    minWidth: "32px",
    height: "32px",
    backgroundColor: `light-dark(${palette.white}, ${palette.dark7})`
  },
  disabled: { cursor: "not-allowed", opacity: 0.5 },
  interactiveDefault: {
    cursor: "pointer",
    color: { default: null, ":hover": colors.bright },
    backgroundColor: {
      default: `light-dark(${palette.white}, ${palette.dark6})`,
      ":hover": `light-dark(${palette.gray0}, ${palette.dark5})`
    }
  },
  interactiveSubtle: {
    cursor: "pointer",
    color: { default: null, ":hover": colors.bright },
    backgroundColor: {
      default: `light-dark(${palette.white}, ${palette.dark7})`,
      ":hover": `light-dark(${palette.gray1}, ${palette.dark5})`
    }
  },
  active: {
    backgroundColor: { default: accent.light, ":hover": accent.lightHover },
    color: { default: accent.lightColor, ":hover": accent.lightColor }
  },
  inGroup: { borderRadius: 0 },
  notLast: { borderInlineEndWidth: 0 },
  first: { borderStartStartRadius: radius.default, borderEndStartRadius: radius.default },
  last: { borderStartEndRadius: radius.default, borderEndEndRadius: radius.default },
  icon: { width: "16px", height: "16px", display: "flex" },
  iconSubtle: { width: "20px", height: "20px" }
})

type Position = { readonly first: boolean; readonly last: boolean } | undefined

type Context<M> = {
  readonly h: HtmlBuilder<M>
  readonly props: RichTextEditorProps<M>
  readonly getStyles: GetStyles<M, RichTextEditorPart>
  readonly labels: RichTextEditorLabels
  readonly variant: RichTextEditorVariant
}

const positionStyles = (position: Position) =>
  position === undefined
    ? []
    : [styles.inGroup, !position.last && styles.notLast, position.first && styles.first, position.last && styles.last]

type Described<M> = {
  readonly label: string
  readonly content: ReadonlyArray<Child>
  readonly active: boolean
  readonly disabled: boolean
  readonly interactive: boolean
  readonly onClick: M | undefined
}

const describe = <M>(context: Context<M>, item: RichTextEditorControlItem<M>): Described<M> => {
  const { h, props, getStyles, labels, variant } = context
  if (item._tag === "RichTextEditorControl") {
    return {
      label: item.label,
      content: item.children,
      active: item.active === true,
      disabled: item.disabled === true,
      interactive: item.interactive !== false,
      onClick: item.onClick
    }
  }
  const spec = controls[item.name]
  const subtle = variant === "subtle"

  return {
    label: labels[spec.label],
    content: [
      h.span(getStyles("controlIcon", styles.icon, subtle && styles.iconSubtle), [
        spec.icon(h, { size: subtle ? 20 : 16 })
      ])
    ],
    active: props.model.snapshot.active.includes(item.name),
    disabled: props.model.snapshot.disabled.includes(item.name),
    interactive: true,
    onClick: props.toParentMessage(Message.PressedControl({ control: item.name }))
  }
}

const controlNode = <M>(context: Context<M>, item: RichTextEditorControlItem<M>, position: Position): Html => {
  const { h, getStyles, variant } = context
  const subtle = variant === "subtle"
  const { label, content, active, disabled, interactive, onClick } = describe(context, item)

  return h.button(
    [
      ...getStyles(
        "control",
        styles.control,
        subtle ? styles.controlSubtle : styles.controlDefault,
        interactive && !disabled && (subtle ? styles.interactiveSubtle : styles.interactiveDefault),
        active && styles.active,
        disabled && styles.disabled,
        ...positionStyles(position)
      ),
      h.Type("button"),
      h.AriaLabel(label),
      h.Title(label),
      ...(active && interactive ? [h.AriaPressed("true")] : []),
      h.DataAttribute("rich-text-editor-control", ""),
      h.DataAttribute("variant", variant),
      ...(active ? [h.DataAttribute("active", "")] : []),
      ...(interactive ? [h.DataAttribute("interactive", "")] : []),
      ...(disabled ? [h.DataAttribute("disabled", ""), h.Disabled(true)] : []),
      ...(onClick === undefined || disabled ? [] : [h.OnClick(onClick)])
    ],
    content
  )
}

const groupNode = <M>(context: Context<M>, group: RichTextEditorControlsGroup<M>): Html =>
  context.h.div(
    [...context.getStyles("controlsGroup", styles.group), context.h.DataAttribute("variant", context.variant)],
    group.children.map((item, index) =>
      controlNode(context, item, { first: index === 0, last: index === group.children.length - 1 })
    )
  )

const toolbarNode = <M>(context: Context<M>, toolbar: RichTextEditorToolbar<M>): Html =>
  context.h.div(
    [
      ...context.getStyles(
        "toolbar",
        styles.toolbar,
        context.variant === "subtle" ? styles.toolbarSubtle : styles.toolbarDefault,
        toolbar.sticky === true && styles.sticky,
        setStyle(["top", sizeValue(toolbar.stickyOffset ?? 0)])
      ),
      context.h.Role("toolbar"),
      context.h.DataAttribute("variant", context.variant),
      ...(toolbar.sticky === true ? [context.h.DataAttribute("sticky", "")] : [])
    ],
    toolbar.children.map((item) =>
      item._tag === "RichTextEditorControlsGroup" ? groupNode(context, item) : controlNode(context, item, undefined)
    )
  )

const contentNode = <M>(context: Context<M>): Html =>
  context.h.div(
    [
      ...context.getStyles("content", styles.content),
      context.h.Id(contentId(context.props.model.id)),
      context.h.OnMount(
        Mount.mapMessage(
          context.props.editor.Mount({ content: context.props.model.content }),
          context.props.toParentMessage
        )
      )
    ],
    []
  )

const hasStickyToolbar = <M>(slot: RichTextEditorSlot<M>): boolean =>
  slot._tag === "RichTextEditorToolbar" && slot.sticky === true

export const RichTextEditor =
  (config: { readonly RichTextEditor?: RichTextEditorConfig }) =>
  <M>(h: HtmlBuilder<M>, input: RichTextEditorProps<M>): Html => {
    const props = withDefaults(config.RichTextEditor, input)
    const getStyles = stylesApi<M, RichTextEditorPart>(h, props, config.RichTextEditor, "root")
    const variant = props.variant ?? "default"
    const context: Context<M> = { h, props, getStyles, labels: richTextEditorLabels(props.labels), variant }

    return h.div(
      [
        ...getStyles("root", styles.root, props.children.some(hasStickyToolbar) && styles.clipped),
        h.DataAttribute("variant", variant)
      ],
      props.children.map((slot) =>
        slot._tag === "RichTextEditorToolbar" ? toolbarNode(context, slot) : contentNode(context)
      )
    )
  }

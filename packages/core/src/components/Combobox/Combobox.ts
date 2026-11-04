import * as stylex from "@stylexjs/stylex"
import * as FoldkitCombobox from "@foldkit/ui/combobox"
import { Array as Arr, Option, Predicate, Struct } from "effect"
import { childAttributes } from "foldkit/html"
import type { Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "../../content.ts"
import { radiusValue, stylePropNames } from "../../styles/styleProps.ts"
import type { StyleValue } from "../../styles/styleProps.ts"
import { mapDefined, setDefinedVars, setVars, stylesApi, sx, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "../../styles/StylesApi.ts"
import { palette } from "../../theme/palette.stylex.ts"
import { accent, colors, fontSize, fontWeight, radius } from "../../theme/tokens.stylex.ts"
import { inputVars } from "../Input/Input.stylex.ts"
import { inputLook, isShown } from "../Input/Input.ts"
import type { InputSize, InputVariant } from "../Input/Input.ts"
import { InputWrapper } from "../Input/InputWrapper.ts"
import type { InputWrapperConfig, InputWrapperOptions } from "../Input/InputWrapper.ts"
import { dropdownStyles } from "../Popover/Popover.ts"
import { popoverVars } from "../Popover/Popover.stylex.ts"

const bundle = FoldkitCombobox.create()

export const { Message, OutMessage } = FoldkitCombobox

export const { update, open, close, selectItem } = bundle

export const Model = FoldkitCombobox.Model

export type Model = FoldkitCombobox.Model

export type Message = FoldkitCombobox.Message

export type OutMessage = FoldkitCombobox.OutMessage

export const init = (config: FoldkitCombobox.InitConfig & { readonly inputValue?: string }): Model => ({
  ...FoldkitCombobox.init({ isAnimated: true, ...config }),
  inputValue: config.inputValue ?? ""
})

export type ComboboxItem = {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
  readonly group?: string
}

export type ComboboxData = ReadonlyArray<string | ComboboxItem>

export type ComboboxPart = "wrapper" | "input" | "section" | "dropdown" | "option" | "empty" | "groupLabel"

export type ComboboxOptions = InputWrapperOptions & {
  readonly size?: InputSize
  readonly radius?: StyleValue
  readonly variant?: InputVariant
  readonly withCheckIcon?: boolean
  readonly maxDropdownHeight?: number
  readonly withinPortal?: boolean
}

export type ComboboxProps<M> = ComboboxOptions &
  StylesApiProps<ComboboxPart> & {
    readonly model: Model
    readonly toParentMessage: (message: Message) => M
    readonly data: ComboboxData
    readonly value?: string | null
    readonly label?: Child
    readonly description?: Child
    readonly error?: boolean | Child
    readonly required?: boolean
    readonly withAsterisk?: boolean
    readonly placeholder?: string
    readonly disabled?: boolean
    readonly readOnly?: boolean
    readonly name?: string
    readonly nothingFoundMessage?: Child
    readonly filter?: (query: string, item: ComboboxItem) => boolean
    readonly limit?: number
    readonly withChevron?: boolean
    readonly ariaLabel?: string
  }

export type ComboboxConfig = ComponentConfig<ComboboxOptions, ComboboxPart>

const optionPadding = stylex.create({
  xs: { paddingBlock: "4px", paddingInline: "8px" },
  sm: { paddingBlock: "6px", paddingInline: "10px" },
  md: { paddingBlock: "8px", paddingInline: "12px" },
  lg: { paddingBlock: "10px", paddingInline: "16px" },
  xl: { paddingBlock: "14px", paddingInline: "20px" }
})

const styles = stylex.create({
  root: { display: "block" },
  dropdown: { paddingBlock: "4px", paddingInline: "4px", [popoverVars.width]: "var(--button-width)" },
  scroll: { overflowY: "auto" },
  option: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: inputVars.fz,
    borderRadius: radius.default,
    backgroundColor: { default: "transparent", ":hover": `light-dark(${palette.gray0}, ${palette.dark7})` },
    color: "inherit",
    cursor: "pointer",
    overflowWrap: "break-word"
  },
  active: {
    backgroundColor: { default: accent.filled, ":hover": accent.filled },
    color: palette.white
  },
  disabled: { cursor: "not-allowed", opacity: 0.35 },
  check: { width: "0.8em", height: "0.8em", flexShrink: 0, opacity: 0.4 },
  checkActive: { opacity: 1 },
  empty: { fontSize: inputVars.fz, textAlign: "center", color: colors.dimmed, cursor: "default" },
  groupLabel: {
    color: colors.dimmed,
    fontSize: `calc(${fontSize.sm} * 0.85)`,
    fontWeight: fontWeight.medium,
    display: "flex",
    alignItems: "center"
  },
  chevron: {
    position: "absolute",
    zIndex: 1,
    top: "1px",
    bottom: "1px",
    insetInlineEnd: "1px",
    width: inputVars.rightSize,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
    borderWidth: 0,
    backgroundColor: "transparent",
    color: inputVars.section,
    cursor: "pointer"
  },
  chevronIcon: { width: "15px", height: "15px" },
  withRight: { paddingInlineEnd: inputVars.rightSize }
})

const empty = "\u0000empty"

const nothing: ComboboxItem = { value: empty, label: "", disabled: true }

const chevronPath =
  "M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.26618 11.9026 7.38064 11.95 7.49999 11.95C7.61933 11.95 7.73379 11.9026 7.81819 11.8182L10.0682 9.56819Z"

const checkPath =
  "M4 4.586L1.707 2.293A1 1 0 1 0 .293 3.707l3 3a.997.997 0 0 0 1.414 0l5-5A1 1 0 1 0 8.293.293L4 4.586z"

export const toItem = (item: string | ComboboxItem): ComboboxItem =>
  Predicate.isString(item) ? { value: item, label: item } : item

const contains = (query: string, item: ComboboxItem) => item.label.toLowerCase().includes(query.trim().toLowerCase())

export const Combobox = (config: {
  readonly Combobox?: ComboboxConfig
  readonly InputWrapper?: InputWrapperConfig
}) => {
  const wrapper = InputWrapper(config)

  return <M>(h: HtmlBuilder<M>, input: ComboboxProps<M>): Html => {
    const props = withDefaults(config.Combobox, input)
    const getStyles = stylesApi<M, ComboboxPart>(h, props, config.Combobox, "wrapper")
    const size = props.size ?? "sm"
    const variant = props.variant ?? "default"
    const items = props.data.map(toItem)
    const selected = Arr.findFirst(items, (item) => item.value === props.value)
    const resting = Option.match(selected, { onNone: () => "", onSome: (item) => item.label })
    const query = props.model.inputValue
    const filter = props.filter ?? contains
    const matching = query === resting ? items : items.filter((item) => filter(query, item))
    const shown = props.limit === undefined ? matching : matching.slice(0, props.limit)
    const listed = shown.length === 0 ? [nothing] : shown
    const values = listed.map((item) => item.value)
    const itemOf = (value: string) => Option.getOrThrow(Arr.findFirst(listed, (item) => item.value === value))
    const error = isShown(props.error)
    const withChevron = props.withChevron !== false
    const check = (active: boolean) =>
      h.svg(
        [
          ...sx(h, styles.check, active && styles.checkActive),
          h.Attribute("viewBox", "0 0 10 7"),
          h.Attribute("fill", "none"),
          h.AriaHidden(true)
        ],
        [h.path([h.Attribute("d", checkPath), h.Attribute("fill", "currentColor")], [])]
      )
    const optionView = (value: string, context: { readonly isActive: boolean; readonly isSelected: boolean }) =>
      value === empty
        ? h.div(getStyles("empty", styles.empty, optionPadding[size]), [props.nothingFoundMessage ?? "Nothing found"])
        : optionOf(itemOf(value), context)
    const optionOf = (item: ComboboxItem, context: { readonly isActive: boolean }) =>
      h.div(
        [
          ...getStyles(
            "option",
            styles.option,
            optionPadding[size],
            context.isActive && styles.active,
            item.disabled === true && styles.disabled
          ),
          ...(context.isActive ? [h.DataAttribute("combobox-selected", "")] : []),
          ...(item.value === props.value ? [h.DataAttribute("checked", "")] : [])
        ],
        [
          ...(props.withCheckIcon !== false && item.value === props.value ? [check(context.isActive)] : []),
          h.span([], [item.label])
        ]
      )
    const grouped = shown.some((item) => item.group !== undefined)

    return wrapper(h, {
      ...Struct.pick(props, stylePropNames),
      id: FoldkitCombobox.inputId(props.model.id),
      size,
      ...(props.label === undefined ? {} : { label: props.label }),
      ...(props.description === undefined ? {} : { description: props.description }),
      ...(props.error === undefined ? {} : { error: props.error }),
      ...(props.required === undefined ? {} : { required: props.required }),
      ...(props.withAsterisk === undefined ? {} : { withAsterisk: props.withAsterisk }),
      ...(props.inputWrapperOrder === undefined ? {} : { inputWrapperOrder: props.inputWrapperOrder }),
      input: (wiring) =>
        h.submodel({
          slotId: props.model.id,
          model: props.model,
          view: bundle.view,
          toParentMessage: props.toParentMessage,
          viewInputs: {
            items: values,
            maybeSelectedValue: Option.map(selected, (item) => item.value),
            restingInputValue: resting,
            itemToConfig: (value, context) => ({ content: optionView(value, context) }),
            itemToValue: (value) => value,
            itemToDisplayText: (value) => itemOf(value).label,
            isItemDisabled: (value) => itemOf(value).disabled === true,
            ...(props.placeholder === undefined ? {} : { inputPlaceholder: props.placeholder }),
            inputWrapperAttributes: childAttributes(
              getStyles(
                "wrapper",
                inputLook.styles.wrapper,
                inputLook.sizes[size],
                inputLook.variants[variant],
                wiring.offsetTop === true && inputLook.styles.offsetTop,
                wiring.offsetBottom === true && inputLook.styles.offsetBottom,
                error && inputLook.styles.error,
                error && inputLook.styles.errorBorder,
                setDefinedVars([inputVars.radius, mapDefined(props.radius, radiusValue)])
              )
            ),
            inputAttributes: childAttributes([
              ...getStyles(
                "input",
                inputLook.styles.input,
                withChevron && styles.withRight,
                props.disabled === true && inputLook.styles.disabled
              ),
              ...(wiring.describedBy === undefined ? [] : [h.AriaDescribedBy(wiring.describedBy)]),
              ...(props.disabled === true ? [h.Disabled(true)] : []),
              h.DataAttribute("variant", variant)
            ]),
            ...(withChevron
              ? {
                  buttonContent: h.svg(
                    [...sx(h, styles.chevronIcon), h.Attribute("viewBox", "0 0 15 15"), h.Attribute("fill", "none")],
                    [h.path([h.Attribute("d", chevronPath), h.Attribute("fill", "currentColor")], [])]
                  ),
                  buttonAttributes: childAttributes([
                    ...getStyles("section", styles.chevron),
                    h.AriaLabel("Toggle options")
                  ])
                }
              : {}),
            itemsAttributes: childAttributes(
              getStyles("dropdown", dropdownStyles.dropdown, styles.dropdown, setVars([popoverVars.zIndex, "300"]))
            ),
            ...(props.maxDropdownHeight === undefined
              ? {}
              : {
                  itemsScrollAttributes: childAttributes([
                    ...sx(h, styles.scroll),
                    h.Style({ maxHeight: `${props.maxDropdownHeight}px` })
                  ])
                }),
            ...(grouped
              ? {
                  itemGroupKey: (value: string) => itemOf(value).group ?? "",
                  groupToHeading: (key: string) =>
                    key === ""
                      ? undefined
                      : { content: h.div(getStyles("groupLabel", styles.groupLabel, optionPadding[size]), [key]) }
                }
              : {}),
            ...(props.name === undefined ? {} : { formName: props.name }),
            isDisabled: props.disabled === true,
            isReadOnly: props.readOnly === true,
            isInvalid: error,
            anchor: { placement: "bottom", gap: 8, portal: props.withinPortal ?? true },
            ...(props.ariaLabel === undefined ? {} : { ariaLabel: props.ariaLabel })
          }
        })
    })
  }
}

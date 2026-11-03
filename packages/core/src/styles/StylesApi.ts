import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { Option } from "effect"
import type { Attribute, HtmlBuilder } from "foldkit/html"
import { isCompiled, isInline } from "./inline.ts"
import type { Sx } from "./inline.ts"
import { styleProps } from "./styleProps.ts"
import type { StyleProps } from "./styleProps.ts"

export type { Inline, Sx } from "./inline.ts"

export { setDefinedStyle, setDefinedVars, setStyle, setVars } from "./inline.ts"

export type PartStyles<Part extends string> = { readonly [Name in Part]?: StyleXStyles }

export type Mod = { readonly [name: string]: string | number | boolean | undefined }

export type StylesApiProps<Part extends string> = StyleProps & {
  readonly mod?: Mod
  readonly styles?: PartStyles<Part>
  readonly unstyled?: boolean
  readonly attributes?: { readonly [Name in Part]?: { readonly [attribute: string]: string } }
  readonly id?: string
}

export type ComponentConfig<Options, Part extends string> = {
  readonly defaultProps?: Partial<Options>
  readonly styles?: PartStyles<Part>
}

export type GetStyles<M, Part extends string> = (
  part: Part,
  ...styles: ReadonlyArray<Sx>
) => ReadonlyArray<Attribute<M>>

const dataName = (name: string): string => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)

const modAttributes = <M>(h: HtmlBuilder<M>, mod: Mod | undefined): ReadonlyArray<Attribute<M>> =>
  Object.entries(mod ?? {}).flatMap(([name, value]) => {
    if (value === undefined || value === false) return []

    return [h.DataAttribute(dataName(name), value === true ? "" : String(value))]
  })

export const withDefaults = <Options, Props extends Options>(
  config: ComponentConfig<Options, string> | undefined,
  props: Props
): Props => (config === undefined ? props : { ...config.defaultProps, ...props })

export const sx = <M>(h: HtmlBuilder<M>, ...styles: ReadonlyArray<Sx>): ReadonlyArray<Attribute<M>> => {
  const values = styles.filter(isInline).flatMap((style) => style.values)
  const { className } = stylex.props(...styles.filter(isCompiled))

  const classes = Option.match(Option.fromNullishOr(className), { onNone: () => [], onSome: (name) => [h.Class(name)] })
  if (values.length === 0) return classes

  return [...classes, h.Style(Object.fromEntries(values))]
}

export const stylesApi =
  <M, Part extends string>(
    h: HtmlBuilder<M>,
    props: StylesApiProps<Part>,
    config: { readonly styles?: PartStyles<Part> } | undefined,
    root: Part
  ): GetStyles<M, Part> =>
  (part, ...styles) => {
    const own = props.unstyled === true ? styles.filter(isInline) : styles
    const extra = Object.entries(props.attributes?.[part] ?? {}).map(([name, value]) => h.Attribute(name, value))

    return [
      ...sx(h, ...own, config?.styles?.[part], props.styles?.[part], ...(part === root ? styleProps(props) : [])),
      ...(part === root && props.id !== undefined ? [h.Id(props.id)] : []),
      ...(part === root ? modAttributes(h, props.mod) : []),
      ...extra
    ]
  }

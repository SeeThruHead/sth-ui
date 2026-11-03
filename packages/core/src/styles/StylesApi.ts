import * as stylex from "@stylexjs/stylex"
import type { CompiledStyles, StyleXStyles } from "@stylexjs/stylex"
import { Option, Predicate } from "effect"
import type { Attribute, HtmlBuilder } from "foldkit/html"

export type VarValues = { readonly _tag: "VarValues"; readonly values: ReadonlyArray<readonly [string, string]> }

export type Sx = CompiledStyles | StyleXStyles | VarValues | null | undefined

export type PartStyles<Part extends string> = { readonly [Name in Part]?: StyleXStyles }

export type StylesApiProps<Part extends string> = {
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

const varName = (token: string): string => token.replace(/^var\(/, "").replace(/\)$/, "")

export const setVars = (...values: ReadonlyArray<readonly [token: string, value: string]>): VarValues => ({
  _tag: "VarValues",
  values: values.map(([token, value]) => [varName(token), value])
})

const isVarValues = (style: Sx): style is VarValues => Predicate.isTagged(style, "VarValues")

const isCompiled = (style: Sx): style is Exclude<Sx, VarValues> => !isVarValues(style)

export const withDefaults = <Options, Props extends Options>(
  config: ComponentConfig<Options, string> | undefined,
  props: Props
): Props => (config === undefined ? props : { ...config.defaultProps, ...props })

export const sx = <M>(h: HtmlBuilder<M>, ...styles: ReadonlyArray<Sx>): ReadonlyArray<Attribute<M>> => {
  const values = styles.filter(isVarValues).flatMap((style) => style.values)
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
    const own = props.unstyled === true ? styles.filter(isVarValues) : styles
    const extra = Object.entries(props.attributes?.[part] ?? {}).map(([name, value]) => h.Attribute(name, value))

    return [
      ...sx(h, ...own, config?.styles?.[part], props.styles?.[part]),
      ...(part === root && props.id !== undefined ? [h.Id(props.id)] : []),
      ...extra
    ]
  }

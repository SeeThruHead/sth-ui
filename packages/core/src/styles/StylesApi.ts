import * as stylex from "@stylexjs/stylex"
import type { CompiledStyles, StyleXStyles } from "@stylexjs/stylex"
import type { Attribute, HtmlBuilder } from "foldkit/html"

export type Sx = CompiledStyles | StyleXStyles | null | undefined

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

export const withDefaults = <Options, Props extends Options>(
  config: ComponentConfig<Options, string> | undefined,
  props: Props
): Props => ({ ...config?.defaultProps, ...props })

export const stylesApi =
  <M, Part extends string>(
    h: HtmlBuilder<M>,
    props: StylesApiProps<Part>,
    config: { readonly styles?: PartStyles<Part> } | undefined,
    root: Part
  ): GetStyles<M, Part> =>
  (part, ...styles) => {
    const { className, style } = stylex.props(
      ...(props.unstyled === true ? [] : styles),
      config?.styles?.[part],
      props.styles?.[part]
    )
    const extra = Object.entries(props.attributes?.[part] ?? {}).map(([name, value]) => h.Attribute(name, value))

    return [
      ...(className === undefined ? [] : [h.Class(className)]),
      ...(style === undefined
        ? []
        : [h.Style(Object.fromEntries(Object.entries(style).map(([key, value]) => [key, String(value)])))]),
      ...(part === root && props.id !== undefined ? [h.Id(props.id)] : []),
      ...extra
    ]
  }

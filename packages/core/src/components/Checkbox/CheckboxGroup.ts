import * as stylex from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "../../content.ts"
import { withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig } from "../../styles/StylesApi.ts"
import { sx } from "../../styles/StylesApi.ts"
import { space } from "../../theme/tokens.stylex.ts"
import type { InlineInputSize } from "../InlineInput/InlineInput.ts"
import { InputWrapper } from "../Input/InputWrapper.ts"
import type { InputWrapperConfig, InputWrapperOptions, InputWrapperProps } from "../Input/InputWrapper.ts"
import { Checkbox } from "./Checkbox.ts"
import type { CheckboxConfig, CheckboxProps } from "./Checkbox.ts"

export type GroupCheckboxProps<M> = Omit<CheckboxProps<M>, "id" | "checked" | "onChange" | "value" | "size">

export type GroupCheckbox<M> = (value: string, props: GroupCheckboxProps<M>) => Html

export type CheckboxGroupProps<M> = Omit<InputWrapperProps, "input" | "labelElement" | "size"> & {
  readonly size?: InlineInputSize
  readonly value: ReadonlyArray<string>
  readonly onChange: (value: ReadonlyArray<string>) => M
  readonly maxSelectedValues?: number
  readonly disabled?: boolean
  readonly readOnly?: boolean
  readonly name?: string
  readonly children: (checkbox: GroupCheckbox<M>) => ReadonlyArray<Child>
}

export type CheckboxGroupConfig = ComponentConfig<InputWrapperOptions, never>

const styles = stylex.create({
  group: { borderWidth: 0, padding: 0, margin: 0, minWidth: 0 },
  offsetTop: { paddingTop: `calc(${space.xs} / 2)` },
  offsetBottom: { paddingBottom: `calc(${space.xs} / 2)` }
})

const toggled = (value: ReadonlyArray<string>, item: string, checked: boolean): ReadonlyArray<string> =>
  checked ? [...value, item] : value.filter((existing) => existing !== item)

export const CheckboxGroup = (config: {
  readonly CheckboxGroup?: CheckboxGroupConfig
  readonly InputWrapper?: InputWrapperConfig
  readonly Checkbox?: CheckboxConfig
}) => {
  const wrapper = InputWrapper(config)
  const checkbox = Checkbox(config)

  return <M>(h: HtmlBuilder<M>, input: CheckboxGroupProps<M>): Html => {
    const props = withDefaults(config.CheckboxGroup, input)
    const full = props.maxSelectedValues !== undefined && props.value.length >= props.maxSelectedValues
    const groupCheckbox: GroupCheckbox<M> = (value, item) => {
      const checked = props.value.includes(value)

      return checkbox(h, {
        ...item,
        id: `${props.id}-${value}`,
        value,
        checked,
        ...(props.size === undefined ? {} : { size: props.size }),
        disabled: item.disabled === true || props.disabled === true || (full && !checked),
        readOnly: item.readOnly === true || props.readOnly === true,
        ...(props.name === undefined ? {} : { name: props.name }),
        onChange: (next) => props.onChange(toggled(props.value, value, next))
      })
    }
    const { children: _children, ...wrapperProps } = props

    return wrapper(h, {
      ...wrapperProps,
      labelElement: "div",
      input: (wiring) =>
        h.div(
          [
            ...sx(
              h,
              styles.group,
              wiring.offsetTop === true && styles.offsetTop,
              wiring.offsetBottom === true && styles.offsetBottom
            ),
            h.Role("group"),
            h.Id(props.id),
            ...(props.label === undefined ? [] : [h.AriaLabelledBy(`${props.id}-label`)]),
            ...(wiring.describedBy === undefined ? [] : [h.AriaDescribedBy(wiring.describedBy)])
          ],
          props.children(groupCheckbox)
        )
    })
  }
}

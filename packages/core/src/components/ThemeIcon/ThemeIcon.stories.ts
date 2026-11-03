import type { Meta, StoryObj } from "@storybook/html-vite"
import * as stylex from "@stylexjs/stylex"
import { expect, within } from "storybook/test"
import { FingerprintIcon } from "@sth-ui/icons/icons/FingerprintIcon.ts"
import { HeartIcon } from "@sth-ui/icons/icons/HeartIcon.ts"
import { ImageIcon } from "@sth-ui/icons/icons/ImageIcon.ts"
import { present } from "../../stories/dom.ts"
import { story } from "../../stories/harness.ts"
import type { ThemeIconSize, ThemeIconVariant } from "./ThemeIcon.ts"

const meta: Meta = { title: "Data display/ThemeIcon" }

export default meta

const variants: ReadonlyArray<ThemeIconVariant> = [
  "filled",
  "light",
  "outline",
  "transparent",
  "white",
  "default",
  "gradient"
]

const sizes: ReadonlyArray<ThemeIconSize> = ["xs", "sm", "md", "lg", "xl"]

const custom = stylex.create({ root: { borderWidth: "2px", borderColor: "rgb(250, 82, 82)" } })

const box = (element: Element | null) => present(element).getBoundingClientRect()

const css = (element: Element | null) => getComputedStyle(present(element))

const named = (label: string) => ({ attributes: { root: { role: "img", "aria-label": label } } })

export const Usage: StoryObj = {
  render: story(({ h, ui }) => ui.ThemeIcon(h, { ...named("Photos"), children: [ImageIcon(h, { size: "70%" })] }), {
    centered: true
  }),
  play: async ({ canvasElement }) => {
    const icon = await within(canvasElement).findByRole("img", { name: "Photos" })
    await expect(box(icon).width).toBe(28)
    await expect(css(icon).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(css(icon).color).toBe("rgb(255, 255, 255)")
    await expect(css(icon).borderTopLeftRadius).toBe("8px")
    await expect(box(icon.querySelector("svg")).width).toBeCloseTo(18.2, 0)
    await expect(icon).toHaveAttribute("data-variant", "filled")
  }
}

export const Variants: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: variants.map((variant) =>
          ui.ThemeIcon(h, { variant, size: "lg", ...named(variant), children: [ImageIcon(h, { size: "70%" })] })
        )
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByRole("img", { name: "filled" })
    await expect(css(canvas.getByRole("img", { name: "outline" })).borderTopColor).toBe("rgb(34, 139, 230)")
    await expect(css(canvas.getByRole("img", { name: "white" })).color).toBe("rgb(34, 139, 230)")
    await expect(css(canvas.getByRole("img", { name: "transparent" })).backgroundColor).toBe("rgba(0, 0, 0, 0)")
    await expect(css(canvas.getByRole("img", { name: "gradient" })).backgroundImage).toContain("linear-gradient")
  }
}

export const Sizes: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: [
          ...sizes.map((size) => ui.ThemeIcon(h, { size, ...named(size), children: [HeartIcon(h, { size: "70%" })] })),
          ui.ThemeIcon(h, { size: 60, radius: "xl", ...named("60 pixels"), children: [HeartIcon(h, { size: "70%" })] }),
          ui.ThemeIcon(h, { size: "4rem", radius: 32, ...named("4rem"), children: [HeartIcon(h, { size: "70%" })] })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByRole("img", { name: "xs" })
    await expect(sizes.map((size) => box(canvas.getByRole("img", { name: size })).width)).toEqual([18, 22, 28, 34, 44])
    await expect(box(canvas.getByRole("img", { name: "60 pixels" })).height).toBe(60)
    await expect(css(canvas.getByRole("img", { name: "60 pixels" })).borderTopLeftRadius).toBe("32px")
    await expect(box(canvas.getByRole("img", { name: "4rem" })).width).toBe(64)
  }
}

export const Gradient: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.ThemeIcon(h, {
        variant: "gradient",
        size: "xl",
        gradient: { from: "blue", to: "cyan", deg: 90 },
        ...named("Gradient action icon"),
        children: [HeartIcon(h)]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const icon = await within(canvasElement).findByRole("img", { name: "Gradient action icon" })
    await expect(css(icon).backgroundImage).toBe("linear-gradient(90deg, rgb(34, 139, 230) 0%, rgb(21, 170, 191) 100%)")
    await expect(box(icon).width).toBe(44)
  }
}

export const AutoContrast: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: [
          ui.ThemeIcon(h, {
            size: "lg",
            color: "lime",
            ...named("Default"),
            children: [FingerprintIcon(h, { size: 20 })]
          }),
          ui.ThemeIcon(h, {
            size: "lg",
            color: "lime",
            autoContrast: true,
            ...named("Auto contrast"),
            children: [FingerprintIcon(h, { size: 20 })]
          })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(css(await canvas.findByRole("img", { name: "Default" })).color).toBe("rgb(255, 255, 255)")
    await expect(css(canvas.getByRole("img", { name: "Auto contrast" })).color).toBe("rgb(0, 0, 0)")
  }
}

export const ColorsAndStyles: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: [
          ui.ThemeIcon(h, { color: "teal", variant: "light", ...named("Teal"), children: [HeartIcon(h)] }),
          ui.ThemeIcon(h, { color: "#7048e8", ...named("Custom"), children: [HeartIcon(h)] }),
          ui.ThemeIcon(h, { styles: { root: custom.root }, ...named("Styled"), children: [HeartIcon(h)] })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(css(await canvas.findByRole("img", { name: "Custom" })).backgroundColor).toBe("rgb(112, 72, 232)")
    await expect(css(canvas.getByRole("img", { name: "Teal" })).color).toBe("rgb(8, 127, 91)")
    await expect(css(canvas.getByRole("img", { name: "Styled" })).borderTopWidth).toBe("2px")
  }
}

export const Dark: StoryObj = {
  globals: { scheme: "dark" },
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: (["default", "light"] as const).map((variant) =>
          ui.ThemeIcon(h, { variant, ...named(variant), children: [HeartIcon(h)] })
        )
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const icon = await within(canvasElement).findByRole("img", { name: "default" })
    await expect(css(icon).backgroundColor).toBe("rgb(46, 46, 46)")
  }
}

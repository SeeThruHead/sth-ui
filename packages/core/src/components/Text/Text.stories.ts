import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"
import type { TextSize } from "./Text.ts"

const meta: Meta = { title: "Typography/Text" }

export default meta

const sizes: ReadonlyArray<TextSize> = ["xs", "sm", "md", "lg", "xl"]

const long =
  "Foldkit keeps the whole state in one model and updates it with messages, so every screen is a function of data."

const style = (element: HTMLElement) => getComputedStyle(element)

export const Sizes: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, { children: sizes.map((size) => ui.Text(h, { size, children: [`Text size ${size}`] })) })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(style(await canvas.findByText("Text size xs")).fontSize).toBe("12px")
    await expect(style(canvas.getByText("Text size xl")).fontSize).toBe("20px")
    await expect(style(canvas.getByText("Text size md")).lineHeight).toBe(`${16 * 1.55}px`)
    await expect(canvas.getByText("Text size md").tagName).toBe("P")
  }
}

export const Weights: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      children: [
        ui.Text(h, { fw: 500, children: ["Semibold"] }),
        ui.Text(h, { fs: "italic", children: ["Italic"] }),
        ui.Text(h, { td: "underline", children: ["Underlined"] }),
        ui.Text(h, { c: "dimmed", children: ["Dimmed"] }),
        ui.Text(h, { tt: "uppercase", children: ["Uppercase"] }),
        ui.Text(h, { ta: "center", children: ["Centred"] }),
        ui.Text(h, { size: 26, children: ["Twenty-six pixels"] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(style(await canvas.findByText("Semibold")).fontWeight).toBe("500")
    await expect(style(canvas.getByText("Dimmed")).color).toBe("rgb(134, 142, 150)")
    await expect(style(canvas.getByText("Centred")).textAlign).toBe("center")
    await expect(style(canvas.getByText("Twenty-six pixels")).fontSize).toBe("26px")
  }
}

export const Gradient: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      children: [
        ui.Text(h, { variant: "gradient", size: "xl", fw: 900, children: ["Default gradient"] }),
        ui.Text(h, {
          variant: "gradient",
          gradient: { from: "grape", to: "orange", deg: 90 },
          size: "xl",
          fw: 900,
          children: ["Grape to orange"]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(style(await canvas.findByText("Default gradient")).backgroundImage).toBe(
      "linear-gradient(45deg, rgb(34, 139, 230) 0%, rgb(21, 170, 191) 100%)"
    )
    await expect(style(canvas.getByText("Grape to orange")).backgroundImage).toBe(
      "linear-gradient(90deg, rgb(190, 75, 219) 0%, rgb(253, 126, 20) 100%)"
    )
    await expect(style(canvas.getByText("Grape to orange")).webkitTextFillColor).toBe("rgba(0, 0, 0, 0)")
  }
}

export const TruncateAndClamp: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      w: 280,
      children: [
        ui.Text(h, { truncate: true, children: [long] }),
        ui.Text(h, { truncate: "start", mt: "sm", children: [`Start: ${long}`] }),
        ui.Text(h, { lineClamp: 2, mt: "sm", children: [`Clamped: ${long}`] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const end = await canvas.findByText(long)
    await expect(style(end).textOverflow).toBe("ellipsis")
    await expect(end.scrollWidth).toBeGreaterThan(end.clientWidth)
    await expect(style(canvas.getByText(`Start: ${long}`)).direction).toBe("rtl")
    const clamped = canvas.getByText(`Clamped: ${long}`)
    await expect(style(clamped).webkitLineClamp).toBe("2")
    await expect(clamped.getBoundingClientRect().height).toBeCloseTo(16 * 1.55 * 2, 0)
  }
}

export const InheritAndInline: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      fz: 24,
      fw: 700,
      children: [
        ui.Text(h, { inherit: true, children: ["Inherits 24px bold"] }),
        ui.Text(h, { span: true, inline: true, children: ["Inline span"] }),
        ui.Text(h, { component: "label", textWrap: "balance", children: ["A label, balanced"] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const inherited = await canvas.findByText("Inherits 24px bold")
    await expect(style(inherited).fontSize).toBe("24px")
    await expect(style(inherited).fontWeight).toBe("700")
    const inline = canvas.getByText("Inline span")
    await expect(inline.tagName).toBe("SPAN")
    await expect(style(inline).lineHeight).toBe("16px")
    const label = canvas.getByText("A label, balanced")
    await expect(label.tagName).toBe("LABEL")
    await expect(style(label).textWrap).toBe("balance")
  }
}

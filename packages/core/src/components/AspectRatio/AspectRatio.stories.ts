import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"

const meta: Meta = { title: "Layout/AspectRatio", globals: { viewport: { value: "wide", isRotated: false } } }

export default meta

const box = (element: HTMLElement | null | undefined) => present(element?.getBoundingClientRect())

export const Usage: StoryObj = {
  render: story(({ h, ui }) =>
    ui.AspectRatio(h, {
      ratio: 16 / 9,
      maw: 480,
      children: [ui.Paper(h, { bg: "blue.1", p: "md", children: ["16 by 9"] })]
    })
  ),
  play: async ({ canvasElement }) => {
    const paper = await within(canvasElement).findByText("16 by 9")
    await expect(box(paper).width).toBe(480)
    await expect(box(paper).height).toBeCloseTo(270, 0)
  }
}

export const SquareByDefault: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Group(h, {
      align: "flex-start",
      children: [
        ui.AspectRatio(h, { w: 160, children: [ui.Paper(h, { withBorder: true, children: ["Square"] })] }),
        ui.AspectRatio(h, {
          ratio: 1 / 2,
          w: 120,
          children: [ui.Paper(h, { withBorder: true, children: ["Tall, 1 by 2"] })]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const square = await canvas.findByText("Square")
    await expect(box(square).height).toBe(box(square).width)
    const tall = canvas.getByText("Tall, 1 by 2")
    await expect(box(tall).height).toBe(240)
  }
}

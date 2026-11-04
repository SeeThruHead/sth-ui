import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, waitFor, within } from "storybook/test"
import { story } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"

const meta: Meta = { title: "Layout/AspectRatio", globals: { viewport: { value: "wide", isRotated: false } } }

export default meta

const box = (element: HTMLElement | null | undefined) => present(element?.getBoundingClientRect())

export const Usage: StoryObj = {
  render: story(({ h, ui }) =>
    ui.AspectRatio(h, {
      ratio: 1080 / 720,
      maw: 300,
      mx: "auto",
      w: "100%",
      children: [ui.Image(h, { src: "images/mountains.svg", alt: "Mountains at dawn", h: "100%" })]
    })
  ),
  play: async ({ canvasElement }) => {
    const image = await within(canvasElement).findByRole("img", { name: "Mountains at dawn" })
    await waitFor(() => expect(image).toHaveAttribute("src", "images/mountains.svg"))
    await expect(box(image).width).toBe(300)
    await expect(box(image).height).toBe(200)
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

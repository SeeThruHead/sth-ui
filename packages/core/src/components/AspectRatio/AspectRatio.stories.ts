import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, waitFor, within } from "storybook/test"
import { demo } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"
import * as UsageDemo from "./demos/usage.ts"
import * as SquareByDefaultDemo from "./demos/square-by-default.ts"

const meta: Meta = { title: "Layout/AspectRatio", globals: { viewport: { value: "wide", isRotated: false } } }

export default meta

const box = (element: HTMLElement | null | undefined) => present(element?.getBoundingClientRect())

export const Usage: StoryObj = {
  render: demo(UsageDemo.view),
  play: async ({ canvasElement }) => {
    const image = await within(canvasElement).findByRole("img", { name: "Mountains at dawn" })
    await waitFor(() => expect(image).toHaveAttribute("src", "images/mountains.svg"))
    await expect(box(image).width).toBe(300)
    await expect(box(image).height).toBe(200)
  }
}

export const SquareByDefault: StoryObj = {
  render: demo(SquareByDefaultDemo.view),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const square = await canvas.findByText("Square")
    await expect(box(square).height).toBe(box(square).width)
    const tall = canvas.getByText("Tall, 1 by 2")
    await expect(box(tall).height).toBe(240)
  }
}

import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"

import { blueLight, grayLight } from "../../stories/demo.ts"
const meta: Meta = { title: "Layout/Center" }

export default meta

export const Usage: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Center(h, {
      maw: 400,
      h: 100,
      bg: grayLight,
      children: [ui.Box(h, { bg: blueLight, children: ["All elements inside Center are centered"] })]
    })
  ),
  play: async ({ canvasElement }) => {
    const text = await within(canvasElement).findByText("All elements inside Center are centered")
    const box = present(text.parentElement).getBoundingClientRect()
    const inner = text.getBoundingClientRect()
    await expect(inner.left - box.left).toBeCloseTo(box.right - inner.right, 0)
    await expect(inner.top - box.top).toBeCloseTo(box.bottom - inner.bottom, 0)
  }
}

export const Inline: StoryObj = {
  render: story(({ h, ui }) =>
    ui.UnstyledButton(h, {
      component: "a",
      href: "#back",
      children: [
        ui.Center(h, {
          inline: true,
          component: "span",
          children: [
            ui.Box(h, { component: "span", mr: 5, children: ["←"] }),
            ui.Box(h, { component: "span", children: ["Back to Mantine website"] })
          ]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const link = await within(canvasElement).findByRole("link", { name: "← Back to Mantine website" })
    const center = present(link.firstElementChild)
    await expect(getComputedStyle(center).display).toBe("inline-flex")
    await expect(center.tagName).toBe("SPAN")
  }
}

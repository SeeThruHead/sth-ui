import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"

const meta: Meta = { title: "Layout/Space" }

export default meta

const gapBetween = (before: HTMLElement, after: HTMLElement): number =>
  after.getBoundingClientRect().left - before.getBoundingClientRect().right

export const Usage: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      children: [
        ui.Text(h, { children: ["First line"] }),
        ui.Space(h, { h: "md" }),
        ui.Text(h, { children: ["Second line, 16px further down"] }),
        ui.Space(h, { h: 40, mih: 12 }),
        ui.Text(h, { children: ["Third line, 40px further down"] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = await canvas.findByText("First line")
    const second = canvas.getByText("Second line, 16px further down")
    const third = canvas.getByText("Third line, 40px further down")
    await expect(second.getBoundingClientRect().top - first.getBoundingClientRect().bottom).toBe(16)
    await expect(third.getBoundingClientRect().top - second.getBoundingClientRect().bottom).toBe(40)
  }
}

export const InACrampedRow: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Group(h, {
      gap: 0,
      wrap: "nowrap",
      w: 220,
      children: [
        ui.Text(h, { span: true, children: ["A long left label"] }),
        ui.Space(h, { w: "xl" }),
        ui.Text(h, { span: true, children: ["A long right label"] }),
        ui.Space(h, { w: 24, miw: 8 }),
        ui.Text(h, { span: true, children: ["End"] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const left = await canvas.findByText("A long left label")
    const right = canvas.getByText("A long right label")
    await expect(gapBetween(left, right)).toBe(32)
    await expect(gapBetween(right, canvas.getByText("End"))).toBeLessThan(24)
  }
}

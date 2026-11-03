import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"
import type { TitleOrder } from "./Title.ts"

const meta: Meta = { title: "Typography/Title" }

export default meta

const orders: ReadonlyArray<TitleOrder> = [1, 2, 3, 4, 5, 6]

const style = (element: HTMLElement) => getComputedStyle(element)

export const Orders: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, { children: orders.map((order) => ui.Title(h, { order, children: [`This is h${order} title`] })) })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const h1 = await canvas.findByRole("heading", { level: 1, name: "This is h1 title" })
    await expect(style(h1).fontSize).toBe("34px")
    await expect(style(h1).fontWeight).toBe("700")
    await expect(style(canvas.getByRole("heading", { level: 6 })).fontSize).toBe("14px")
    await expect(style(canvas.getByRole("heading", { level: 3 })).lineHeight).toBe("30.8px")
  }
}

export const Sizes: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      children: [
        ui.Title(h, { children: ["No order is h1"] }),
        ui.Title(h, { order: 3, size: "h1", children: ["h3 the size of h1"] }),
        ui.Title(h, { order: 1, size: "xs", children: ["h1 at size xs"] }),
        ui.Title(h, { order: 2, size: 40, c: "grape", children: ["h2 at 40 pixels"] }),
        ui.Title(h, { order: 4, size: "1.5rem", children: ["h4 at 1.5rem"] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(style(await canvas.findByRole("heading", { level: 3 })).fontSize).toBe("34px")
    await expect(canvas.getByRole("heading", { name: "No order is h1" }).tagName).toBe("H1")
    await expect(style(canvas.getByRole("heading", { name: "h1 at size xs" })).fontSize).toBe("12px")
    await expect(style(canvas.getByRole("heading", { level: 2 })).fontSize).toBe("40px")
    await expect(style(canvas.getByRole("heading", { level: 2 })).color).toBe("rgb(190, 75, 219)")
    await expect(style(canvas.getByRole("heading", { name: "h4 at 1.5rem" })).fontSize).toBe("24px")
  }
}

export const ClampAndWrap: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      maw: 320,
      children: [
        ui.Title(h, {
          order: 3,
          lineClamp: 1,
          children: ["A long heading that does not fit on one line of a narrow card"]
        }),
        ui.Title(h, { order: 4, textWrap: "balance", mt: "md", children: ["A heading balanced over its lines"] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const clamped = await canvas.findByRole("heading", { level: 3 })
    await expect(style(clamped).webkitLineClamp).toBe("1")
    await expect(clamped.getBoundingClientRect().height).toBeCloseTo(22 * 1.4, 0)
    await expect(style(canvas.getByRole("heading", { level: 4 })).textWrap).toBe("balance")
  }
}

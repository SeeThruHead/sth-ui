import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"

const meta: Meta = { title: "Feedback/Loader" }

export default meta

export const Types: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Style({ display: "flex", gap: "24px", alignItems: "center" })],
      [
        ui.Loader(h, { label: "Oval" }),
        ui.Loader(h, { type: "bars", label: "Bars" }),
        ui.Loader(h, { type: "dots", label: "Dots" })
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByRole("status", { name: "Oval" })).toBeVisible()
    await expect(canvas.getByRole("status", { name: "Bars" }).children).toHaveLength(3)
    await expect(canvas.getByRole("status", { name: "Dots" }).children).toHaveLength(3)
  }
}

export const SizesAndColors: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Style({ display: "flex", gap: "24px", alignItems: "center" })],
      [
        ui.Loader(h, { size: "xs", label: "Extra small" }),
        ui.Loader(h, { size: "xl", color: "red", label: "Extra large red" }),
        ui.Loader(h, { size: 50, color: "#12b886", type: "dots", label: "Fifty pixels" })
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect((await canvas.findByRole("status", { name: "Extra small" })).getBoundingClientRect().width).toBe(18)
    await expect(canvas.getByRole("status", { name: "Extra large red" }).getBoundingClientRect().width).toBe(58)
    await expect(canvas.getByRole("status", { name: "Fifty pixels" }).getBoundingClientRect().width).toBe(50)
    await expect(getComputedStyle(canvas.getByRole("status", { name: "Extra large red" })).borderTopColor).toBe(
      "rgb(250, 82, 82)"
    )
    await expect(
      getComputedStyle(canvas.getByRole("status", { name: "Fifty pixels" }).children[0] ?? document.body)
        .backgroundColor
    ).toBe("rgb(18, 184, 134)")
  }
}

export const CustomContent: StoryObj = {
  render: story(({ h, ui }) => ui.Loader(h, { children: [h.span([h.Role("img"), h.AriaLabel("Hourglass")], ["⏳"])] })),
  play: async ({ canvasElement }) => {
    await expect(await within(canvasElement).findByRole("img", { name: "Hourglass" })).toBeVisible()
  }
}

export const DefaultLabel: StoryObj = {
  render: story(({ h, ui }) => ui.Loader(h, {})),
  play: async ({ canvasElement }) => {
    await expect(await within(canvasElement).findByRole("status", { name: "Loading" })).toBeVisible()
  }
}

export const DefaultsFromUi: StoryObj = {
  render: story(({ h, ui }) => ui.Loader(h, { label: "Configured" }), {
    config: { components: { Loader: { defaultProps: { type: "dots", size: "xs" } } } }
  }),
  play: async ({ canvasElement }) => {
    const loader = await within(canvasElement).findByRole("status", { name: "Configured" })
    await expect(loader.children).toHaveLength(3)
    await expect(loader.getBoundingClientRect().width).toBe(18)
  }
}

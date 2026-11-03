import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"

const meta: Meta = { title: "Miscellaneous/VisuallyHidden" }

export default meta

export const Usage: StoryObj = {
  render: story(({ h, ui }) =>
    ui.UnstyledButton(h, {
      p: "xs",
      fz: "xl",
      children: [h.span([h.AriaHidden(true)], ["♥"]), ui.VisuallyHidden(h, { children: ["Like post"] })]
    })
  ),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Like post" })
    const hidden = within(button).getByText("Like post")
    await expect(hidden.getBoundingClientRect().width).toBe(1)
    await expect(getComputedStyle(hidden).position).toBe("absolute")
    await expect(getComputedStyle(hidden).overflow).toBe("hidden")
  }
}

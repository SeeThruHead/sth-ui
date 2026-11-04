import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { HeartIcon } from "@sth-ui/icons/icons/HeartIcon.ts"
import { story } from "../../stories/harness.ts"

const meta: Meta = { title: "Miscellaneous/VisuallyHidden" }

export default meta

export const Usage: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.ActionIcon(h, {
        children: [HeartIcon(h, { size: "70%" }), ui.VisuallyHidden(h, { children: ["Like post"] })]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Like post" })
    const hidden = within(button).getByText("Like post")
    await expect(hidden.getBoundingClientRect().width).toBe(1)
    await expect(getComputedStyle(hidden).position).toBe("absolute")
    await expect(getComputedStyle(hidden).overflow).toBe("hidden")
  }
}

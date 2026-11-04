import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import type { Kit } from "../../stories/harness.ts"
import { story } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"

const meta: Meta = { title: "Layout/Stack" }

export default meta

const buttons = ({ h, ui }: Kit, labels: ReadonlyArray<string>) =>
  labels.map((label) => ui.Button(h, { variant: "default", children: [label] }))

const parentStyle = (element: HTMLElement) => getComputedStyle(present(element.parentElement))

export const Usage: StoryObj = {
  render: story((kit) =>
    kit.ui.Stack(kit.h, {
      h: 300,
      w: "100%",
      maw: 540,
      align: "stretch",
      justify: "center",
      gap: "md",
      children: buttons(kit, ["1", "2", "3"])
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = await canvas.findByRole("button", { name: "1" })
    await expect(parentStyle(first).justifyContent).toBe("center")
    await expect(parentStyle(first).flexDirection).toBe("column")
    await expect(parentStyle(first).rowGap).toBe("16px")
    const second = canvas.getByRole("button", { name: "2" })
    await expect(second.getBoundingClientRect().top - first.getBoundingClientRect().bottom).toBe(16)
    await expect(first.getBoundingClientRect().width).toBe(present(first.parentElement).getBoundingClientRect().width)
  }
}

export const AlignAndJustify: StoryObj = {
  render: story((kit) =>
    kit.ui.Stack(kit.h, {
      h: 260,
      bg: "gray.1",
      p: "md",
      gap: "xs",
      align: "center",
      justify: "flex-end",
      children: buttons(kit, ["Top", "Bottom"])
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const top = await canvas.findByRole("button", { name: "Top" })
    await expect(parentStyle(top).alignItems).toBe("center")
    await expect(parentStyle(top).justifyContent).toBe("flex-end")
    await expect(parentStyle(top).rowGap).toBe("10px")
  }
}

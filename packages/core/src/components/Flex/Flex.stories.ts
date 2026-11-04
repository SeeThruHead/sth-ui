import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import type { Kit } from "../../stories/harness.ts"
import { story } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"

const meta: Meta = { title: "Layout/Flex" }

export default meta

const buttons = ({ h, ui }: Kit, labels: ReadonlyArray<string>) =>
  labels.map((label) => ui.Button(h, { variant: "default", children: [label] }))

const parent = (element: HTMLElement) => getComputedStyle(present(element.parentElement))

export const Usage: StoryObj = {
  render: story((kit) =>
    kit.ui.Flex(kit.h, {
      mih: 50,
      bg: "rgba(0, 0, 0, .3)",
      gap: "md",
      justify: "flex-start",
      align: "flex-start",
      direction: "row",
      wrap: "wrap",
      children: ["Button 1", "Button 2", "Button 3"].map((label) => kit.ui.Button(kit.h, { children: [label] }))
    })
  ),
  play: async ({ canvasElement }) => {
    const first = await within(canvasElement).findByRole("button", { name: "Button 1" })
    await expect(getComputedStyle(first).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(parent(first).display).toBe("flex")
    await expect(parent(first).columnGap).toBe("16px")
    await expect(parent(first).alignItems).toBe("flex-start")
  }
}

const responsive = story((kit) =>
  kit.ui.Flex(kit.h, {
    component: "section",
    direction: { base: "column", sm: "row" },
    gap: { base: "sm", sm: "lg" },
    rowGap: 4,
    columnGap: { base: 2, md: 40 },
    justify: { sm: "center" },
    children: buttons(kit, ["One", "Two"])
  })
)

export const ResponsiveOnPhone: StoryObj = {
  globals: { viewport: { value: "phone", isRotated: false } },
  render: responsive,
  play: async ({ canvasElement }) => {
    const one = await within(canvasElement).findByRole("button", { name: "One" })
    await expect(parent(one).flexDirection).toBe("column")
    await expect(parent(one).rowGap).toBe("4px")
    await expect(present(one.parentElement).tagName).toBe("SECTION")
  }
}

export const ResponsiveOnDesktop: StoryObj = {
  globals: { viewport: { value: "wide", isRotated: false } },
  render: responsive,
  play: async ({ canvasElement }) => {
    const one = await within(canvasElement).findByRole("button", { name: "One" })
    await expect(parent(one).flexDirection).toBe("row")
    await expect(parent(one).justifyContent).toBe("center")
    await expect(parent(one).columnGap).toBe("40px")
  }
}

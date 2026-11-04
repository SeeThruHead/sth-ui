import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import type { Kit } from "../../stories/harness.ts"
import { story } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"

import { demoTile } from "../../stories/demo.ts"
const meta: Meta = { title: "Layout/SimpleGrid" }

export default meta

const cells = ({ h, ui }: Kit, count: number) =>
  Array.from({ length: count }, (_, index) =>
    ui.Paper(h, { withBorder: true, p: "xs", children: [`Cell ${index + 1}`] })
  )

const columnsOf = (cell: HTMLElement): number =>
  getComputedStyle(present(cell.parentElement)).gridTemplateColumns.split(" ").length

const responsive = story((kit) =>
  kit.ui.SimpleGrid(kit.h, {
    cols: { base: 1, sm: 2, lg: 5 },
    spacing: { base: 10, sm: "xl" },
    children: cells(kit, 5)
  })
)

export const Usage: StoryObj = {
  globals: { viewport: { value: "wide", isRotated: false } },
  render: story((kit) =>
    kit.ui.SimpleGrid(kit.h, {
      cols: 3,
      spacing: "lg",
      verticalSpacing: "xs",
      children: ["1", "2", "3", "4", "5"].map((label) => demoTile(kit, label))
    })
  ),
  play: async ({ canvasElement }) => {
    const first = await within(canvasElement).findByText("1")
    await expect(columnsOf(first)).toBe(3)
    await expect(getComputedStyle(present(first.parentElement)).columnGap).toBe("20px")
    await expect(getComputedStyle(present(first.parentElement)).rowGap).toBe("10px")
  }
}

export const ResponsiveOnPhone: StoryObj = {
  globals: { viewport: { value: "phone", isRotated: false } },
  render: responsive,
  play: async ({ canvasElement }) => {
    const first = await within(canvasElement).findByText("Cell 1")
    await expect(columnsOf(first)).toBe(1)
    await expect(getComputedStyle(present(first.parentElement)).columnGap).toBe("10px")
  }
}

export const ResponsiveOnDesktop: StoryObj = {
  globals: { viewport: { value: "wide", isRotated: false } },
  render: responsive,
  play: async ({ canvasElement }) => {
    const first = await within(canvasElement).findByText("Cell 1")
    await expect(columnsOf(first)).toBe(5)
    await expect(getComputedStyle(present(first.parentElement)).columnGap).toBe("32px")
  }
}

export const ContainerQueries: StoryObj = {
  globals: { viewport: { value: "wide", isRotated: false } },
  render: story((kit) =>
    kit.ui.Box(kit.h, {
      w: 700,
      children: [
        kit.ui.SimpleGrid(kit.h, { type: "container", cols: { base: 1, xs: 2, md: 4 }, children: cells(kit, 4) })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const first = await within(canvasElement).findByText("Cell 1")
    await expect(window.innerWidth).toBeGreaterThan(1200)
    await expect(columnsOf(first)).toBe(2)
    await expect(getComputedStyle(present(first.parentElement?.parentElement)).containerType).toBe("inline-size")
  }
}

export const MinColumnWidth: StoryObj = {
  globals: { viewport: { value: "wide", isRotated: false } },
  render: story((kit) =>
    kit.ui.Box(kit.h, {
      w: 640,
      children: [
        kit.ui.SimpleGrid(kit.h, { minColWidth: 200, children: cells(kit, 2) }),
        kit.ui.SimpleGrid(kit.h, {
          minColWidth: "200px",
          autoFlow: "auto-fit",
          autoRows: "60px",
          mt: "md",
          children: cells(kit, 2)
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [fill, fit] = await canvas.findAllByText("Cell 1")
    await expect(columnsOf(present(fill))).toBe(3)
    await expect(fit?.getBoundingClientRect().width).toBeGreaterThan(300)
    await expect(fit?.getBoundingClientRect().height).toBe(60)
  }
}

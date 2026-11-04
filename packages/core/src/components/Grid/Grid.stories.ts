import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import type { Kit } from "../../stories/harness.ts"
import { story } from "../../stories/harness.ts"
import { gridCol } from "./Grid.ts"
import type { GridCol } from "./Grid.ts"
import { present } from "../../stories/dom.ts"

import { demoTile } from "../../stories/demo.ts"
const meta: Meta = { title: "Layout/Grid", globals: { viewport: { value: "wide", isRotated: false } } }

export default meta

const cell = ({ h, ui }: Kit, label: string) => ui.Paper(h, { withBorder: true, p: "xs", children: [label] })

const col = (kit: Kit, label: string, options: Omit<GridCol, "_tag" | "children"> = {}) =>
  gridCol({ ...options, children: [cell(kit, label)] })

const width = (element: HTMLElement | null | undefined) => element?.getBoundingClientRect().width ?? 0

const left = (element: HTMLElement | null | undefined) => element?.getBoundingClientRect().left ?? 0

const colOf = async (canvasElement: HTMLElement, label: string) =>
  (await within(canvasElement).findByText(label)).parentElement

export const Usage: StoryObj = {
  render: story((kit) =>
    kit.ui.Box(kit.h, {
      maw: 900,
      children: [
        kit.ui.Grid(kit.h, {
          children: ["1", "2", "3"].map((label) => gridCol({ span: 4, children: [demoTile(kit, label)] }))
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const first = await colOf(canvasElement, "1")
    await expect(width(first)).toBeCloseTo((900 - 2 * 16) / 3, 0)
    await expect(left(await colOf(canvasElement, "2")) - left(first)).toBeCloseTo((900 - 32) / 3 + 16, 0)
  }
}

export const OffsetAutoAndContent: StoryObj = {
  render: story((kit) =>
    kit.ui.Box(kit.h, {
      maw: 900,
      children: [
        kit.ui.Grid(kit.h, {
          gutter: 0,
          children: [col(kit, "Offset 3, span 3", { span: 3, offset: 3 }), col(kit, "Span 6", { span: 6 })]
        }),
        kit.ui.Grid(kit.h, {
          mt: "md",
          gutter: "xs",
          children: [
            col(kit, "Content", { span: "content" }),
            col(kit, "Auto fills the rest", { span: "auto" }),
            col(kit, "Span 2", { span: 2 })
          ]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const offset = await colOf(canvasElement, "Offset 3, span 3")
    await expect(left(offset) - left(offset?.parentElement)).toBeCloseTo(225, 0)
    await expect(width(offset)).toBeCloseTo(225, 0)
    const content = await colOf(canvasElement, "Content")
    const auto = await colOf(canvasElement, "Auto fills the rest")
    const two = await colOf(canvasElement, "Span 2")
    await expect(width(content) + width(auto) + width(two) + 20).toBeCloseTo(900, 0)
    await expect(width(content)).toBeLessThan(120)
  }
}

export const GrowAndColumns: StoryObj = {
  render: story((kit) =>
    kit.ui.Box(kit.h, {
      maw: 900,
      children: [
        kit.ui.Grid(kit.h, {
          grow: true,
          gutter: 0,
          children: [
            col(kit, "A", { span: 4 }),
            col(kit, "B", { span: 4 }),
            col(kit, "C", { span: 4 }),
            col(kit, "Grown", { span: 4 })
          ]
        }),
        kit.ui.Grid(kit.h, { columns: 24, gutter: 0, mt: "md", children: [col(kit, "Span 6 of 24", { span: 6 })] }),
        kit.ui.Grid(kit.h, { gutter: 0, mt: "md", children: [col(kit, "Full width by default", { offset: 0 })] }),
        kit.ui.Grid(kit.h, {
          justify: "center",
          align: "flex-end",
          overflow: "hidden",
          mt: "md",
          children: [col(kit, "Centred", { span: 3 })]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    await expect(width(await colOf(canvasElement, "Grown"))).toBeCloseTo(900, 0)
    await expect(width(await colOf(canvasElement, "Span 6 of 24"))).toBeCloseTo(225, 0)
    await expect(width(await colOf(canvasElement, "Full width by default"))).toBeCloseTo(900, 0)
    const centred = await colOf(canvasElement, "Centred")
    const inner = centred?.parentElement
    await expect(getComputedStyle(present(inner)).justifyContent).toBe("center")
    await expect(getComputedStyle(present(inner?.parentElement)).overflow).toBe("hidden")
  }
}

const responsive = story((kit) =>
  kit.ui.Grid(kit.h, {
    gutter: { base: 5, md: "xl" },
    children: [
      col(kit, "First", { span: { base: 12, md: 6 }, order: { base: 2, md: 1 } }),
      col(kit, "Second", {
        span: { base: 12, md: 6 },
        order: { base: 1, md: 2 },
        align: { base: "stretch", md: "center" }
      })
    ]
  })
)

export const ResponsiveOnPhone: StoryObj = {
  globals: { viewport: { value: "phone", isRotated: false } },
  render: responsive,
  play: async ({ canvasElement }) => {
    const first = await colOf(canvasElement, "First")
    const second = await colOf(canvasElement, "Second")
    await expect(width(first)).toBeCloseTo(width(first?.parentElement), 0)
    await expect((second?.getBoundingClientRect().top ?? 0) < (first?.getBoundingClientRect().top ?? 0)).toBe(true)
    await expect(getComputedStyle(present(first?.parentElement)).rowGap).toBe("5px")
  }
}

export const ResponsiveOnDesktop: StoryObj = {
  render: responsive,
  play: async ({ canvasElement }) => {
    const first = await colOf(canvasElement, "First")
    const second = await colOf(canvasElement, "Second")
    await expect(left(first) < left(second)).toBe(true)
    await expect(getComputedStyle(present(first?.parentElement)).columnGap).toBe("32px")
    await expect(getComputedStyle(present(second)).alignSelf).toBe("center")
  }
}

export const ContainerQueries: StoryObj = {
  render: story((kit) =>
    kit.ui.Box(kit.h, {
      w: 700,
      children: [
        kit.ui.Grid(kit.h, {
          type: "container",
          children: [
            col(kit, "Half from xs", { span: { base: 12, xs: 6, md: 3 } }),
            col(kit, "Other half", { span: { base: 12, xs: 6, md: 3 } })
          ]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const half = await colOf(canvasElement, "Half from xs")
    await expect(width(half)).toBeCloseTo((700 - 16) / 2, 0)
  }
}

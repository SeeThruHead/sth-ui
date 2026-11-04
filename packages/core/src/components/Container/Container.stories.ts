import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"
import * as stylex from "@stylexjs/stylex"
import { palette } from "../../theme/palette.stylex.ts"
import { breakout } from "./Container.ts"
import { present } from "../../stories/dom.ts"

const band = stylex.create({ row: { backgroundColor: palette.indigo3 } })

import { blueLight } from "../../stories/demo.ts"
const meta: Meta = { title: "Layout/Container", globals: { viewport: { value: "wide", isRotated: false } } }

export default meta

const width = (element: HTMLElement) => element.getBoundingClientRect().width

export const Usage: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      w: "100%",
      children: [
        ui.Container(h, { bg: blueLight, h: 50, mt: "md", children: ["Default Container"] }),
        ui.Container(h, { size: "xs", bg: blueLight, h: 50, mt: "md", children: ["xs Container"] }),
        ui.Container(h, {
          px: 0,
          size: 480,
          bg: blueLight,
          h: 50,
          mt: "md",
          children: ["480px Container without padding"]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = await canvas.findByText("Default Container")
    await expect(width(container)).toBeLessThanOrEqual(960)
    await expect(getComputedStyle(container).paddingLeft).toBe("16px")
    await expect(width(canvas.getByText("xs Container"))).toBe(540)
    const bare = canvas.getByText("480px Container without padding")
    await expect(width(bare)).toBe(480)
    await expect(getComputedStyle(bare).paddingLeft).toBe("0px")
  }
}

export const SizesAndFluid: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      children: [
        ui.Container(h, { size: "xs", bg: "grape.1", children: ["Size xs"] }),
        ui.Container(h, { size: 400, bg: "teal.1", children: ["Size 400"] }),
        ui.Container(h, { size: "30rem", bg: "orange.1", children: ["Size 30rem"] }),
        ui.Container(h, { fluid: true, size: "xs", bg: "gray.1", children: ["Fluid ignores size"] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(width(await canvas.findByText("Size xs"))).toBe(540)
    await expect(width(canvas.getByText("Size 400"))).toBe(400)
    await expect(width(canvas.getByText("Size 30rem"))).toBe(480)
    const fluid = canvas.getByText("Fluid ignores size")
    await expect(width(fluid)).toBe(width(present(fluid.parentElement)))
  }
}

export const GridWithBreakout: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Container(h, {
      strategy: "grid",
      size: 500,
      children: [
        ui.Box(h, { bg: "indigo.1", p: "xs", children: ["Main content, 500px wide"] }),
        breakout([ui.Box(h, { p: "xs", children: ["Breakout row, full width; its content lines up"] })], {
          row: band.row
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const main = await canvas.findByText("Main content, 500px wide")
    await expect(width(main)).toBe(500)
    const row = canvas.getByText("Breakout row, full width; its content lines up")
    await expect(width(row)).toBe(500)
    const fullRow = present(row.parentElement?.parentElement)
    await expect(width(fullRow)).toBe(width(present(fullRow.parentElement)))
    await expect(getComputedStyle(fullRow).backgroundColor).toBe("rgb(145, 167, 255)")
  }
}

export const BlockKeepsBreakoutContent: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Container(h, {
      size: "sm",
      children: [breakout([ui.Text(h, { children: ["In block, a breakout is ordinary content"] })])]
    })
  ),
  play: async ({ canvasElement }) => {
    const text = await within(canvasElement).findByText("In block, a breakout is ordinary content")
    await expect(width(present(text.parentElement))).toBe(720)
  }
}

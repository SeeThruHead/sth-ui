import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { story } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"

const meta: Meta = { title: "Miscellaneous/Paper" }

export default meta

const style = (element: HTMLElement) => getComputedStyle(element)

export const Usage: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Paper(h, {
      shadow: "xs",
      p: "xl",
      maw: 420,
      children: [
        ui.Text(h, { fw: 700, children: ["Paper is the most basic ui component"] }),
        ui.Text(h, {
          c: "dimmed",
          children: [
            "Use it to create cards, dropdowns, modals and other components that need a background and shadow."
          ]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const paper = (await within(canvasElement).findByText("Paper is the most basic ui component")).parentElement
    await expect(paper).not.toBeNull()
    await expect(style(present(paper)).boxShadow).toContain("rgba(0, 0, 0, 0.05)")
    await expect(style(present(paper)).borderTopLeftRadius).toBe("8px")
    await expect(style(present(paper)).backgroundColor).toBe("rgb(255, 255, 255)")
  }
}

export const RadiusShadowBorder: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Group(h, {
      align: "stretch",
      children: [
        ui.Paper(h, { withBorder: true, p: "md", children: ["With border"] }),
        ui.Paper(h, { radius: "xl", shadow: "md", p: "md", children: ["Radius xl, shadow md"] }),
        ui.Paper(h, { radius: 0, shadow: "0 0 0 3px rgb(255, 0, 0)", p: "md", children: ["Square, custom shadow"] }),
        ui.Paper(h, { component: "section", radius: "4px", p: "md", children: ["A section"] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const border = await canvas.findByText("With border")
    await expect(style(border).borderTopStyle).toBe("solid")
    await expect(style(border).borderTopColor).toBe("rgb(222, 226, 230)")
    await expect(style(canvas.getByText("Radius xl, shadow md")).borderTopLeftRadius).toBe("32px")
    const square = canvas.getByText("Square, custom shadow")
    await expect(style(square).borderTopLeftRadius).toBe("0px")
    await expect(style(square).boxShadow).toBe("rgb(255, 0, 0) 0px 0px 0px 3px")
    await expect(canvas.getByText("A section").tagName).toBe("SECTION")
  }
}

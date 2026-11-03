import type { Meta, StoryObj } from "@storybook/html-vite"
import * as stylex from "@stylexjs/stylex"
import { expect, within } from "storybook/test"
import { story } from "../stories/harness.ts"
import { accent, fontWeight } from "../theme/tokens.stylex.ts"
import { present } from "../stories/dom.ts"

const meta: Meta = { title: "Theming/Styles API" }

export default meta

const parts = stylex.create({
  root: { borderStyle: "dashed", borderColor: accent.filled, borderWidth: "2px" },
  label: { fontWeight: fontWeight.regular, letterSpacing: "0.08em" },
  section: { color: "rgb(250, 82, 82)" },
  inner: { gap: "4px" }
})

const brand = stylex.create({
  root: { textTransform: "uppercase" },
  label: { fontStyle: "italic" }
})

export const EveryPart: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Button(h, {
      variant: "default",
      leftSection: "★",
      styles: { root: parts.root, inner: parts.inner, label: parts.label, section: parts.section },
      attributes: {
        root: { "data-part": "root" },
        label: { "data-part": "label" },
        section: { "data-part": "section" }
      },
      children: ["Every part"]
    })
  ),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "★ Every part" })
    await expect(getComputedStyle(button).borderTopStyle).toBe("dashed")
    await expect(getComputedStyle(button).borderTopWidth).toBe("2px")
    await expect(button).toHaveAttribute("data-part", "root")
    const label = within(button).getByText("Every part")
    await expect(label).toHaveAttribute("data-part", "label")
    await expect(getComputedStyle(label).fontWeight).toBe("400")
    await expect(getComputedStyle(within(button).getByText("★")).color).toBe("rgb(250, 82, 82)")
    await expect(getComputedStyle(present(label.parentElement)).columnGap).toBe("4px")
  }
}

export const ThemeThenProps: StoryObj = {
  render: story(
    ({ h, ui }) =>
      h.div(
        [],
        [
          ui.Button(h, { children: ["From the theme"] }),
          ui.Button(h, { styles: { label: parts.label }, variant: "light", children: ["Props win"] })
        ]
      ),
    {
      config: {
        components: {
          Button: {
            defaultProps: { variant: "outline", order: ["rightSection", "label", "leftSection"] },
            styles: brand
          }
        }
      }
    }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const themed = await canvas.findByRole("button", { name: "From the theme" })
    await expect(getComputedStyle(themed).textTransform).toBe("uppercase")
    await expect(getComputedStyle(themed).backgroundColor).toBe("rgba(0, 0, 0, 0)")
    await expect(getComputedStyle(within(themed).getByText("From the theme")).fontStyle).toBe("italic")
    const props = canvas.getByRole("button", { name: "Props win" })
    await expect(getComputedStyle(props).backgroundColor).toBe("rgb(208, 235, 255)")
    await expect(getComputedStyle(within(props).getByText("Props win")).letterSpacing).toBe("1.12px")
  }
}

export const Unstyled: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Button(h, { unstyled: true, styles: { root: parts.root }, children: ["Only my styles"] })
  ),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Only my styles" })
    await expect(getComputedStyle(button).borderTopStyle).toBe("dashed")
    await expect(getComputedStyle(button).backgroundColor).toBe("rgb(239, 239, 239)")
  }
}

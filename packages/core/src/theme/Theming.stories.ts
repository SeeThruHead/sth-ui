import type { Meta, StoryObj } from "@storybook/html-vite"
import * as stylex from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import { expect, within } from "storybook/test"
import type { Message } from "../stories/harness.ts"
import { story } from "../stories/harness.ts"
import { accents } from "./accents.ts"
import type { AccentName } from "./accents.ts"
import { colors, font, radius } from "./tokens.stylex.ts"

const meta: Meta = { title: "Theming/Theme" }

export default meta

const roundTheme = stylex.createTheme(radius, { default: "2rem" })

const serifTheme = stylex.createTheme(font, { body: "Georgia, serif" })

const brandText = stylex.createTheme(colors, { text: "rgb(10, 20, 30)" })

const surface = stylex.create({
  panel: { padding: "16px", color: colors.text, backgroundColor: colors.body, borderRadius: radius.default },
  row: { display: "flex", gap: "8px", flexWrap: "wrap" }
})

const accentNames = Object.keys(accents).filter((name): name is AccentName => name in accents)

const panel = (h: HtmlBuilder<Message>, label: string, children: ReadonlyArray<Html | string>): Html =>
  h.section([h.AriaLabel(label), h.Class(stylex.props(surface.panel).className ?? "")], children)

export const ColorSchemes: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Class(stylex.props(surface.row).className ?? "")],
      (["light", "dark", "auto"] as const).map((scheme) =>
        ui.ThemeProvider(h, { colorScheme: scheme, children: [panel(h, scheme, [`${scheme} scheme`])] })
      )
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(getComputedStyle(await canvas.findByRole("region", { name: "light" })).backgroundColor).toBe(
      "rgb(255, 255, 255)"
    )
    await expect(getComputedStyle(canvas.getByRole("region", { name: "dark" })).backgroundColor).toBe("rgb(36, 36, 36)")
    await expect(getComputedStyle(canvas.getByRole("region", { name: "dark" })).color).toBe("rgb(201, 201, 201)")
    await expect(getComputedStyle(canvas.getByRole("region", { name: "auto" })).backgroundColor).toBe(
      "rgb(255, 255, 255)"
    )
  }
}

export const PrimaryColor: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Class(stylex.props(surface.row).className ?? "")],
      [
        ui.ThemeProvider(h, { primaryColor: "grape", children: [ui.Button(h, { children: ["Grape primary"] })] }),
        ui.ThemeProvider(h, {
          primaryColor: "teal",
          colorScheme: "dark",
          children: [ui.Button(h, { variant: "light", children: ["Teal light, dark"] })]
        })
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(getComputedStyle(await canvas.findByRole("button", { name: "Grape primary" })).backgroundColor).toBe(
      "rgb(190, 75, 219)"
    )
    await expect(getComputedStyle(canvas.getByRole("button", { name: "Teal light, dark" })).color).toBe(
      "rgb(230, 252, 245)"
    )
  }
}

export const CustomTheme: StoryObj = {
  render: story(({ h, ui }) =>
    ui.ThemeProvider(h, {
      themes: [roundTheme, serifTheme, brandText],
      children: [panel(h, "Custom", [ui.Button(h, { children: ["Round"] })])]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = await canvas.findByRole("button", { name: "Round" })
    await expect(getComputedStyle(button).borderTopLeftRadius).toBe("32px")
    await expect(getComputedStyle(canvas.getByRole("region", { name: "Custom" })).fontFamily).toBe("Georgia, serif")
    await expect(getComputedStyle(canvas.getByRole("region", { name: "Custom" })).color).toBe("rgb(10, 20, 30)")
  }
}

export const EveryAccent: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Class(stylex.props(surface.row).className ?? "")],
      accentNames.map((color) => ui.Button(h, { color, children: [color] }))
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findAllByRole("button")).toHaveLength(14)
    await expect(getComputedStyle(canvas.getByRole("button", { name: "orange" })).backgroundColor).toBe(
      "rgb(253, 126, 20)"
    )
    await expect(getComputedStyle(canvas.getByRole("button", { name: "dark" })).backgroundColor).toBe("rgb(46, 46, 46)")
  }
}

export const Shades: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Class(stylex.props(surface.row).className ?? "")],
      [
        ui.Button(h, { color: "violet.2", children: ["violet.2"] }),
        ui.Button(h, { color: "violet.12", variant: "outline", children: ["Not a shade"] })
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(getComputedStyle(await canvas.findByRole("button", { name: "violet.2" })).backgroundColor).toBe(
      "rgb(208, 191, 255)"
    )
    await expect(getComputedStyle(canvas.getByRole("button", { name: "Not a shade" })).borderTopColor).toBe(
      "rgb(121, 80, 242)"
    )
  }
}

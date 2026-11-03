import type { Meta, StoryObj } from "@storybook/html-vite"
import * as stylex from "@stylexjs/stylex"
import { expect, within } from "storybook/test"
import { AtIcon } from "@sth-ui/icons/icons/AtIcon.ts"
import { present } from "../../stories/dom.ts"
import { story } from "../../stories/harness.ts"
import type { BadgeSize, BadgeVariant } from "./Badge.ts"
import { badgeVars } from "./Badge.stylex.ts"

const meta: Meta = { title: "Data display/Badge" }

export default meta

const variants: ReadonlyArray<BadgeVariant> = [
  "filled",
  "light",
  "outline",
  "dot",
  "transparent",
  "white",
  "default",
  "gradient"
]

const sizes: ReadonlyArray<BadgeSize> = ["xs", "sm", "md", "lg", "xl"]

const custom = stylex.create({
  root: { [badgeVars.height]: "28px", [badgeVars.paddingX]: "14px", textTransform: "none", letterSpacing: "0px" },
  label: { fontStyle: "italic" },
  section: { color: "rgb(250, 82, 82)" }
})

const box = (element: Element | null) => present(element).getBoundingClientRect()

const css = (element: Element | null) => getComputedStyle(present(element))

export const Usage: StoryObj = {
  render: story(({ h, ui }) => ui.Badge(h, { children: ["Badge"] }), { centered: true }),
  play: async ({ canvasElement }) => {
    const badge = await within(canvasElement).findByText("Badge")
    const root = present(badge.parentElement)
    await expect(box(root).height).toBe(20)
    await expect(css(root).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(css(root).textTransform).toBe("uppercase")
    await expect(css(root).borderTopLeftRadius).toBe("1000px")
    await expect(root).toHaveAttribute("data-variant", "filled")
  }
}

export const Variants: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, { maw: 640, children: variants.map((variant) => ui.Badge(h, { variant, children: [variant] })) }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const rootOf = (name: string) => present(canvas.getByText(name).parentElement)
    await canvas.findByText("filled")
    await expect(css(rootOf("light")).backgroundColor).toBe("rgb(208, 235, 255)")
    await expect(css(rootOf("outline")).borderTopColor).toBe("rgb(34, 139, 230)")
    await expect(css(rootOf("dot")).borderTopColor).toBe("rgb(206, 212, 218)")
    await expect(css(rootOf("dot").firstElementChild).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(css(rootOf("white")).color).toBe("rgb(34, 139, 230)")
    await expect(css(rootOf("gradient")).backgroundImage).toContain("linear-gradient")
    await expect(rootOf("dot")).toHaveAttribute("data-variant", "dot")
  }
}

export const Sizes: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, { maw: 640, children: sizes.map((size) => ui.Badge(h, { size, children: [`Size ${size}`] })) }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heightOf = (size: string) => box(canvas.getByText(`Size ${size}`).parentElement).height
    await canvas.findByText("Size xs")
    await expect(sizes.map(heightOf)).toEqual([16, 18, 20, 26, 32])
    await expect(css(canvas.getByText("Size xl")).fontSize).toBe("16px")
  }
}

export const Gradient: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Badge(h, {
        size: "xl",
        variant: "gradient",
        gradient: { from: "blue", to: "cyan", deg: 90 },
        children: ["Gradient badge"]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const label = await within(canvasElement).findByText("Gradient badge")
    await expect(css(label.parentElement).backgroundImage).toBe(
      "linear-gradient(90deg, rgb(34, 139, 230) 0%, rgb(21, 170, 191) 100%)"
    )
  }
}

export const Rounded: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: (["1", "7", "9", "3", "8"] as const).map((digit, index) =>
          ui.Badge(h, { size: sizes[index] ?? "md", circle: true, children: [digit] })
        )
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const xl = present((await canvas.findByText("8")).parentElement)
    await expect(box(xl).width).toBe(32)
    await expect(box(xl).height).toBe(32)
    await expect(xl).toHaveAttribute("data-circle")
  }
}

export const Sections: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: [
          ui.Badge(h, { leftSection: AtIcon(h, { size: 12 }), children: ["With left section"] }),
          ui.Badge(h, { rightSection: AtIcon(h, { size: 12 }), children: ["With right section"] })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const left = present((await canvas.findByText("With left section")).parentElement)
    const right = present(canvas.getByText("With right section").parentElement)
    await expect(left).toHaveAttribute("data-with-left-section")
    await expect(right).toHaveAttribute("data-with-right-section")
    await expect(left.firstElementChild).toHaveAttribute("data-position", "left")
    await expect(right.lastElementChild).toHaveAttribute("data-position", "right")
    await expect(css(left).gridTemplateColumns).toMatch(/^\d+(\.\d+)?px \d+(\.\d+)?px$/)
    await expect(left.querySelector("svg")).toHaveAttribute("data-icon", "at")
  }
}

export const FullWidth: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, { maw: 400, children: [ui.Badge(h, { fullWidth: true, children: ["Full width badge"] })] })
  ),
  play: async ({ canvasElement }) => {
    const label = await within(canvasElement).findByText("Full width badge")
    const root = present(label.parentElement)
    await expect(box(root).width).toBe(400)
    await expect(root).toHaveAttribute("data-block")
  }
}

export const AutoContrast: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: [
          ui.Badge(h, { size: "lg", color: "lime", children: ["Default"] }),
          ui.Badge(h, { size: "lg", color: "lime", autoContrast: true, children: ["Auto contrast"] })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(css((await canvas.findByText("Default")).parentElement).color).toBe("rgb(255, 255, 255)")
    await expect(css(canvas.getByText("Auto contrast").parentElement).color).toBe("rgb(0, 0, 0)")
  }
}

export const ColorsAndRadius: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: [
          ui.Badge(h, { color: "teal", variant: "light", children: ["Teal"] }),
          ui.Badge(h, { color: "red.7", children: ["Red 7"] }),
          ui.Badge(h, { color: "#7048e8", variant: "outline", children: ["Custom"] }),
          ui.Badge(h, { radius: "sm", children: ["Square-ish"] })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const rootOf = (name: string) => present(canvas.getByText(name).parentElement)
    await canvas.findByText("Teal")
    await expect(css(rootOf("Teal")).color).toBe("rgb(8, 127, 91)")
    await expect(css(rootOf("Red 7")).backgroundColor).toBe("rgb(240, 62, 62)")
    await expect(css(rootOf("Custom")).borderTopColor).toBe("rgb(112, 72, 232)")
    await expect(css(rootOf("Square-ish")).borderTopLeftRadius).toBe("4px")
  }
}

export const StylesApi: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Badge(h, {
        leftSection: AtIcon(h, { size: 12 }),
        rightSection: AtIcon(h, { size: 12 }),
        styles: { root: custom.root, label: custom.label, section: custom.section },
        attributes: { root: { "aria-label": "Styled badge" } },
        children: ["Badge component"]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const root = await within(canvasElement).findByLabelText("Styled badge")
    await expect(box(root).height).toBe(28)
    await expect(css(root).textTransform).toBe("none")
    await expect(css(within(root).getByText("Badge component")).fontStyle).toBe("italic")
    await expect(css(root.firstElementChild).color).toBe("rgb(250, 82, 82)")
  }
}

export const AsLink: StoryObj = {
  render: story(
    ({ h, ui }) => ui.Badge(h, { component: "a", attributes: { root: { href: "#releases" } }, children: ["v2.0"] }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    await expect(await within(canvasElement).findByRole("link", { name: "v2.0" })).toHaveAttribute("href", "#releases")
  }
}

export const Unstyled: StoryObj = {
  render: story(({ h, ui }) => ui.Badge(h, { unstyled: true, children: ["Plain"] })),
  play: async ({ canvasElement }) => {
    const label = await within(canvasElement).findByText("Plain")
    await expect(css(label.parentElement).textTransform).toBe("none")
  }
}

export const Dark: StoryObj = {
  globals: { scheme: "dark" },
  render: story(
    ({ h, ui }) =>
      ui.Group(h, {
        children: (["dot", "default", "light"] as const).map((variant) => ui.Badge(h, { variant, children: [variant] }))
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const dot = present((await within(canvasElement).findByText("dot")).parentElement)
    await expect(css(dot).backgroundColor).toBe("rgb(59, 59, 59)")
    await expect(css(dot).color).toBe("rgb(255, 255, 255)")
  }
}

export const CssLengthSize: StoryObj = {
  render: story(({ h, ui }) => ui.Badge(h, { size: "2rem", children: ["Size 2rem"] })),
  play: async ({ canvasElement }) => {
    const root = present((await within(canvasElement).findByText("Size 2rem")).parentElement)
    await expect(box(root).height).toBe(32)
    await expect(css(root).fontSize).toBe("32px")
  }
}

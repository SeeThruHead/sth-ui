import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { story } from "../../stories/harness.ts"

const meta: Meta = { title: "Navigation/Anchor" }

export default meta

const decoration = (element: Element) => getComputedStyle(element).textDecorationLine

export const Usage: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Anchor(h, { href: "https://mantine.dev/", target: "_blank", rel: "noreferrer", children: ["Anchor component"] })
  ),
  play: async ({ canvasElement }) => {
    const link = await within(canvasElement).findByRole("link", { name: "Anchor component" })
    await expect(link).toHaveAttribute("href", "https://mantine.dev/")
    await expect(link).toHaveAttribute("target", "_blank")
    await expect(link).toHaveAttribute("rel", "noreferrer")
    await expect(link).toHaveAttribute("data-underline", "hover")
    await expect(getComputedStyle(link).color).toBe("rgb(34, 139, 230)")
    await expect(decoration(link)).toBe("none")
  }
}

const underlineStory = story(({ h, ui }) =>
  ui.Stack(h, {
    align: "flex-start",
    children: (["hover", "not-hover", "always", "never"] as const).map((underline) =>
      ui.Anchor(h, { href: `#${underline}`, underline, children: [`Underline ${underline}`] })
    )
  })
)

export const Underline: StoryObj = {
  render: underlineStory,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(decoration(await canvas.findByRole("link", { name: "Underline hover" }))).toBe("none")
    await expect(decoration(canvas.getByRole("link", { name: "Underline not-hover" }))).toBe("underline")
    await expect(decoration(canvas.getByRole("link", { name: "Underline always" }))).toBe("underline")
    await expect(decoration(canvas.getByRole("link", { name: "Underline never" }))).toBe("none")
  }
}

export const TextProps: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Stack(h, {
      align: "flex-start",
      maw: 260,
      children: [
        ui.Anchor(h, {
          href: "#gradient",
          variant: "gradient",
          gradient: { from: "pink", to: "yellow" },
          size: "xl",
          fw: 700,
          children: ["Gradient anchor"]
        }),
        ui.Anchor(h, { href: "#small", size: "xs", c: "red", underline: "always", children: ["Small red anchor"] }),
        ui.Anchor(h, {
          href: "#clamped",
          lineClamp: 1,
          download: "notes.txt",
          children: ["A long anchor that is clamped to a single line of text"]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gradient = await canvas.findByRole("link", { name: "Gradient anchor" })
    await expect(gradient).toHaveAttribute("data-variant", "gradient")
    await expect(getComputedStyle(gradient).backgroundImage).toContain("linear-gradient")
    await expect(getComputedStyle(gradient).fontSize).toBe("20px")
    await expect(decoration(gradient)).toBe("none")
    const small = canvas.getByRole("link", { name: "Small red anchor" })
    await expect(getComputedStyle(small).fontSize).toBe("12px")
    await expect(getComputedStyle(small).color).toBe("rgb(250, 82, 82)")
    const clamped = canvas.getByRole("link", { name: /long anchor/ })
    await expect(clamped.getBoundingClientRect().height).toBeLessThan(30)
    await expect(clamped).toHaveAttribute("download", "notes.txt")
  }
}

export const Clicking: StoryObj = {
  render: story(({ h, ui, log }) =>
    ui.Anchor(h, { component: "button", onClick: log("clicked anchor"), children: ["Anchor as a button"] })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = await canvas.findByRole("button", { name: "Anchor as a button" })
    await expect(button).toHaveAttribute("type", "button")
    await expect(getComputedStyle(button).borderTopWidth).toBe("0px")
    await expect(getComputedStyle(button).backgroundColor).toBe("rgba(0, 0, 0, 0)")
    await userEvent.click(button)
    await waitFor(() => expect(canvas.getByRole("status", { name: "Events" })).toHaveTextContent("clicked anchor"))
  }
}

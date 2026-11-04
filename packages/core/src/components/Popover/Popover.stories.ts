import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { present } from "../../stories/dom.ts"
import { demoApp } from "../../stories/harness.ts"
import * as ArrowDemo from "./demos/arrow.ts"
import * as DisabledDemo from "./demos/disabled.ts"
import * as PositionsDemo from "./demos/positions.ts"
import * as SameWidthDemo from "./demos/same-width.ts"
import * as UsageDemo from "./demos/usage.ts"

const meta: Meta = { title: "Overlays/Popover" }

export default meta

const box = (element: Element | null | undefined) => present(element).getBoundingClientRect()

const css = (element: Element | null | undefined) => getComputedStyle(present(element))

const body = within(document.body)

const panels = (button: HTMLElement): ReadonlyArray<Element> => [
  ...document.querySelectorAll(`[id="${button.id.replace(/-button$/, "")}-panel"]`)
]

const openOwnPanel = async (button: HTMLElement): Promise<Element> => {
  const before = panels(button)
  await userEvent.click(button)

  return waitFor(() => present(panels(button).find((panel) => !before.includes(panel))))
}

const panelWith = (text: RegExp) => present(body.getByText(text).closest("[data-placement], [id$='-panel']"))

export const Usage: StoryObj = {
  render: demoApp(UsageDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Toggle popover" })
    await expect(button).toHaveAttribute("aria-expanded", "false")
    await expect(body.queryByText(/opens when the button is clicked/)).toBeNull()
  }
}

export const Opening: StoryObj = {
  render: demoApp(UsageDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Toggle popover" })
    await userEvent.click(button)
    const text = await body.findByText(/opens when the button is clicked/)
    const panel = panelWith(/opens when the button is clicked/)
    await waitFor(() => expect(css(panel).opacity).toBe("1"))
    await expect(button).toHaveAttribute("aria-expanded", "true")
    await expect(button).toHaveAttribute("aria-controls", panel.id)
    await expect(box(panel).width).toBe(200)
    await expect(css(panel).borderTopColor).toBe("rgb(233, 236, 239)")
    await expect(css(panel).backgroundColor).toBe("rgb(255, 255, 255)")
    await expect(css(panel).paddingTop).toBe("12px")
    await expect(css(panel).paddingLeft).toBe("16px")
    await expect(css(panel).boxShadow).not.toBe("none")
    await expect(css(panel).zIndex).toBe("300")
    await expect(canvasElement.contains(panel)).toBe(false)
    await waitFor(() => expect(panel).toHaveAttribute("data-placement", "bottom"))
    await expect(box(panel).top).toBeGreaterThanOrEqual(box(button).bottom + 8)
    const arrow = present(panel.querySelector("[aria-hidden='true']:not(svg)"))
    await expect(box(arrow).width).toBeCloseTo(7 * Math.SQRT2, 0)
    await expect(text).toBeVisible()
  }
}

export const ClosingWithEscape: StoryObj = {
  render: demoApp(UsageDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Toggle popover" })
    const panel = await openOwnPanel(button)
    await waitFor(() => expect(panel.contains(document.activeElement)).toBe(true))
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(panel.isConnected).toBe(false))
    await expect(button).toHaveAttribute("aria-expanded", "false")
    await expect(button).toHaveFocus()
  }
}

export const ClosingFromOutside: StoryObj = {
  render: demoApp(UsageDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Toggle popover" })
    const panel = await openOwnPanel(button)
    await waitFor(() => expect(panel.contains(document.activeElement)).toBe(true))
    await userEvent.click(document.body)
    await waitFor(() => expect(panel.isConnected).toBe(false))
    await expect(button).toHaveAttribute("aria-expanded", "false")
  }
}

export const Arrow: StoryObj = {
  render: demoApp(ArrowDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Target element" })
    await body.findByText(/Arrow position can be changed/)
    const panel = panelWith(/Arrow position can be changed/)
    await waitFor(() => expect(panel).toHaveAttribute("data-placement", "bottom"))
    await expect(body.getByText(/Arrow position can be changed/)).toBeVisible()
    await expect(css(panel).opacity).toBe("1")
    const arrow = present(panel.querySelector("[aria-hidden='true']"))
    await expect(css(arrow).top).toBe("-3.5px")
    await expect(css(arrow).left).toBe("5px")
    await expect(css(arrow).borderBottomColor).toBe("rgba(0, 0, 0, 0)")
    await expect(Math.round(box(panel).left)).toBe(Math.round(box(button).left))
  }
}

export const SameWidth: StoryObj = {
  render: demoApp(SameWidthDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    await expect(await within(canvasElement).findByRole("button", { name: "Toggle popover" })).toBeVisible()
  }
}

export const OpeningSameWidth: StoryObj = {
  render: demoApp(SameWidthDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Toggle popover" })
    await userEvent.click(button)
    await body.findByText(/same width as its target/)
    const panel = panelWith(/same width as its target/)
    await waitFor(() => expect(box(panel).width).toBe(280))
  }
}

export const Positions: StoryObj = {
  render: demoApp(PositionsDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Open to the right" })
    await within(canvasElement).findByText("16px away, on the right")
    const panel = panelWith(/16px away, on the right/)
    await waitFor(() => expect(panel).toHaveAttribute("data-placement", "right"))
    await expect(css(panel).opacity).toBe("1")
    await expect(canvasElement.contains(panel)).toBe(true)
    await expect(css(panel).zIndex).toBe("400")
    await expect(css(panel).borderTopLeftRadius).toBe("8px")
    await expect(Math.round(box(panel).left - box(button).right)).toBe(21)
    const arrow = present(panel.querySelector("[aria-hidden='true']"))
    await expect(css(arrow).left).toBe("-5px")
    await expect(css(arrow).borderBottomLeftRadius).toBe("2px")
    await expect(box(arrow).width).toBeCloseTo(10 * Math.SQRT2, 0)
  }
}

export const Disabled: StoryObj = {
  render: demoApp(DisabledDemo, { centered: true }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Disabled" })
    await expect(button).toBeDisabled()
    await expect(body.queryByText("Never shown")).toBeNull()
  }
}

export const Dark: StoryObj = {
  globals: { scheme: "dark" },
  render: demoApp(ArrowDemo, { centered: true }),
  play: async () => {
    await body.findByText(/Arrow position can be changed/)
    const panel = panelWith(/Arrow position can be changed/)
    await expect(css(panel).borderTopColor).toBe("rgb(66, 66, 66)")
    await expect(css(panel).backgroundColor).toBe("rgb(46, 46, 46)")
  }
}

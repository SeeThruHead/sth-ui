import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import type { Kit } from "../../stories/harness.ts"
import { story } from "../../stories/harness.ts"
import type { OverlayProps } from "./Overlay.ts"
import type { Message } from "../../stories/harness.ts"
import { present } from "../../stories/dom.ts"

const meta: Meta = { title: "Overlays/Overlay" }

export default meta

const css = (element: Element | null | undefined) => getComputedStyle(present(element))

const card = ({ h, ui }: Kit, label: string, overlay: OverlayProps<Message>) =>
  ui.Box(h, {
    pos: "relative",
    h: 120,
    maw: 260,
    children: [
      ui.Paper(h, {
        withBorder: true,
        h: "100%",
        p: "md",
        children: [ui.Text(h, { children: [`${label}: text under the overlay`] })]
      }),
      ui.Overlay(h, { attributes: { root: { "aria-label": label, role: "presentation" } }, ...overlay })
    ]
  })

const middle = (box: DOMRect) => box.top + box.height / 2

const overlayOf = (canvasElement: HTMLElement, label: string) => canvasElement.querySelector(`[aria-label="${label}"]`)

export const Usage: StoryObj = {
  render: story((kit) => {
    const visible = kit.value("overlay", "shown") === "shown"

    return kit.ui.Box(kit.h, {
      w: "100%",
      children: [
        kit.ui.AspectRatio(kit.h, {
          ratio: 16 / 9,
          maw: 400,
          mx: "auto",
          children: [
            kit.ui.Box(kit.h, {
              pos: "relative",
              h: "100%",
              children: [
                kit.ui.Image(kit.h, { src: "images/sailing.svg", alt: "A boat sailing past the mountains", h: "100%" }),
                ...(visible
                  ? [
                      kit.ui.Overlay(kit.h, {
                        color: "#000",
                        backgroundOpacity: 0.85,
                        attributes: { root: { "aria-label": "Dark overlay", role: "presentation" } }
                      })
                    ]
                  : [])
              ]
            })
          ]
        }),
        kit.ui.Button(kit.h, {
          onClick: kit.set("overlay", visible ? "hidden" : "shown"),
          fullWidth: true,
          maw: 200,
          mx: "auto",
          mt: "xl",
          children: ["Toggle overlay"]
        })
      ]
    })
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const image = await canvas.findByRole("img", { name: "A boat sailing past the mountains" })
    const overlay = overlayOf(canvasElement, "Dark overlay")
    await expect(css(overlay).backgroundColor).toBe("color(srgb 0 0 0 / 0.85)")
    await expect(overlay?.getBoundingClientRect().height).toBeCloseTo(image.getBoundingClientRect().height, 0)
    await expect(canvas.getByRole("button", { name: "Toggle overlay" }).getBoundingClientRect().width).toBe(200)
  }
}

export const Variants: StoryObj = {
  render: story((kit) =>
    kit.ui.SimpleGrid(kit.h, {
      cols: 2,
      children: [
        card(kit, "Default", {}),
        card(kit, "Color", { color: "#fff", backgroundOpacity: 0.85 }),
        card(kit, "Gradient", { gradient: "linear-gradient(145deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0) 100%)" }),
        card(kit, "Blur", { blur: 3, backgroundOpacity: 0.2, radius: "md", zIndex: 5 })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    await within(canvasElement).findAllByText(/text under the overlay/)
    const plain = overlayOf(canvasElement, "Default")
    await expect(css(plain).backgroundColor).toBe("rgba(0, 0, 0, 0.6)")
    await expect(css(plain).position).toBe("absolute")
    await expect(css(plain).zIndex).toBe("200")
    await expect(plain?.getBoundingClientRect().height).toBe(120)
    await expect(css(overlayOf(canvasElement, "Color")).backgroundColor).toContain("0.85")
    await expect(css(overlayOf(canvasElement, "Gradient")).backgroundImage).toContain("linear-gradient")
    const blurred = overlayOf(canvasElement, "Blur")
    await expect(css(blurred).backdropFilter).toBe("blur(3px)")
    await expect(css(blurred).borderTopLeftRadius).toBe("8px")
    await expect(css(blurred).zIndex).toBe("5")
  }
}

export const CenteredContent: StoryObj = {
  render: story((kit) =>
    card(kit, "Centered", {
      center: true,
      color: "blue.9",
      children: [kit.ui.Button(kit.h, { variant: "white", children: ["Upgrade"] })]
    })
  ),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Upgrade" })
    const overlay = overlayOf(canvasElement, "Centered")
    await expect(overlay).toHaveAttribute("data-center")
    await expect(middle(button.getBoundingClientRect())).toBeCloseTo(
      middle(present(overlay?.getBoundingClientRect())),
      0
    )
  }
}

export const Clicking: StoryObj = {
  render: story(({ h, ui, value, set }) =>
    ui.Stack(h, {
      children: [
        ui.Text(h, { children: [value("open", "yes") === "yes" ? "Overlay showing" : "Overlay hidden"] }),
        ...(value("open", "yes") === "yes"
          ? [
              ui.Overlay(h, {
                fixed: true,
                component: "section",
                blur: "2px",
                onClick: set("open", "no"),
                attributes: { root: { "aria-label": "Fixed overlay" } }
              })
            ]
          : [])
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const overlay = await canvas.findByRole("region", { name: "Fixed overlay" })
    await expect(overlay).toHaveAttribute("data-fixed")
    await expect(css(overlay).position).toBe("fixed")
    await expect(overlay.getBoundingClientRect().width).toBe(window.innerWidth)
    await userEvent.click(overlay)
    await waitFor(() => expect(canvas.getByText("Overlay hidden")).toBeVisible())
  }
}

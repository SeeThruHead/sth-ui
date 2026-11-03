import type { Meta, StoryObj } from "@storybook/html-vite"
import * as stylex from "@stylexjs/stylex"
import { expect, userEvent, within } from "storybook/test"
import { story } from "../../stories/harness.ts"
import type { ButtonSize, ButtonVariant } from "./Button.ts"

const meta: Meta = { title: "Buttons/Button" }

export default meta

const sizes: ReadonlyArray<ButtonSize> = ["xs", "sm", "md", "lg", "xl", "compact-xs", "compact-md", "compact-xl"]

const custom = stylex.create({
  spaced: { letterSpacing: "2px" },
  label: { textTransform: "uppercase" },
  section: { color: "rgb(255, 0, 0)" }
})

const row = { display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }

const variants: ReadonlyArray<ButtonVariant> = [
  "filled",
  "light",
  "outline",
  "subtle",
  "transparent",
  "white",
  "default",
  "gradient"
]

export const Usage: StoryObj = {
  render: story(({ h, ui, log }) => ui.Button(h, { onClick: log("saved"), children: ["Save"] })),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Save" })
    await expect(button).toBeEnabled()
    await expect(getComputedStyle(button).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(getComputedStyle(button).color).toBe("rgb(255, 255, 255)")
    await expect(button.getBoundingClientRect().height).toBe(36)
  }
}

export const Clicking: StoryObj = {
  render: story(({ h, ui, log }) => ui.Button(h, { onClick: log("saved"), children: ["Save"] })),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole("button", { name: "Save" }))
    await expect(await canvas.findByText("saved")).toBeVisible()
  }
}

export const Variants: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Style({ ...row, padding: "12px", background: "var(--sth-color-gray-light, transparent)" })],
      variants.map((variant) => ui.Button(h, { variant, children: [variant] }))
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const filled = await canvas.findByRole("button", { name: "filled" })
    await expect(getComputedStyle(filled).color).toBe("rgb(255, 255, 255)")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "outline" })).borderTopStyle).toBe("solid")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "gradient" })).backgroundImage).toContain(
      "linear-gradient"
    )
  }
}

export const Colors: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Style(row)],
      [
        ui.Button(h, { color: "red", children: ["Red"] }),
        ui.Button(h, { color: "teal.3", children: ["Teal 3"] }),
        ui.Button(h, { color: "#7048e8", variant: "light", children: ["Hex light"] }),
        ui.Button(h, { color: "yellow", autoContrast: true, children: ["Auto contrast"] })
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(getComputedStyle(await canvas.findByRole("button", { name: "Red" })).backgroundColor).toBe(
      "rgb(250, 82, 82)"
    )
    await expect(getComputedStyle(canvas.getByRole("button", { name: "Teal 3" })).backgroundColor).toBe(
      "rgb(99, 230, 190)"
    )
    await expect(getComputedStyle(canvas.getByRole("button", { name: "Auto contrast" })).color).toBe("rgb(0, 0, 0)")
  }
}

export const Sizes: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Style(row)],
      sizes.map((size) => ui.Button(h, { size, children: [size] }))
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect((await canvas.findByRole("button", { name: "xs" })).getBoundingClientRect().height).toBe(30)
    await expect(canvas.getByRole("button", { name: "xl" }).getBoundingClientRect().height).toBe(60)
    await expect(canvas.getByRole("button", { name: "compact-md" }).getBoundingClientRect().height).toBe(30)
  }
}

export const SectionsAndOrder: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Style(row)],
      [
        ui.Button(h, { leftSection: "←", rightSection: "→", children: ["Both"] }),
        ui.Button(h, {
          leftSection: "←",
          rightSection: "→",
          order: ["rightSection", "label", "leftSection"],
          children: ["Swapped"]
        }),
        ui.Button(h, { rightSection: "▾", justify: "space-between", fullWidth: true, children: ["Spread"] })
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const swapped = await canvas.findByRole("button", { name: "→ Swapped ←" })
    await expect(swapped.textContent).toBe("→Swapped←")
    await expect(canvas.getByRole("button", { name: "← Both →" }).textContent).toBe("←Both→")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "Spread ▾" })).display).toBe("block")
  }
}

export const States: StoryObj = {
  render: story(({ h, ui, log }) =>
    h.div(
      [h.Style(row)],
      [
        ui.Button(h, { disabled: true, onClick: log("disabled clicked"), children: ["Disabled"] }),
        ui.Button(h, { loading: true, onClick: log("loading clicked"), children: ["Loading"] }),
        ui.Button(h, { loading: true, variant: "outline", loaderProps: { type: "dots" }, children: ["Dots"] })
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const disabled = await canvas.findByRole("button", { name: "Disabled" })
    await expect(disabled).toBeDisabled()
    await expect(canvas.getByRole("button", { name: "Loading" })).toHaveAttribute("aria-busy", "true")
    await expect(canvas.getByRole("button", { name: "Loading" })).toBeDisabled()
    await expect(
      within(canvas.getByRole("button", { name: "Dots" })).getByRole("status", { hidden: true })
    ).toBeInTheDocument()
    await expect(canvas.getByRole("status", { name: "Events" }).textContent).toBe("")
  }
}

export const AsLink: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Button(h, { component: "a", href: "#docs", variant: "subtle", children: ["Read the docs"] })
  ),
  play: async ({ canvasElement }) => {
    await expect(await within(canvasElement).findByRole("link", { name: "Read the docs" })).toHaveAttribute(
      "href",
      "#docs"
    )
  }
}

export const StylesApi: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Button(h, {
      radius: "xl",
      size: "lg",
      id: "styled-button",
      styles: { root: custom.spaced, label: custom.label, section: custom.section },
      attributes: { root: { "data-promo": "" }, label: { "data-testing": "label" } },
      rightSection: "★",
      children: ["Styled"]
    })
  ),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Styled ★" })
    await expect(button).toHaveAttribute("data-promo")
    await expect(button).toHaveAttribute("id", "styled-button")
    await expect(button.getBoundingClientRect().height).toBe(50)
    await expect(getComputedStyle(button).letterSpacing).toBe("2px")
    const label = within(button).getByText("Styled")
    await expect(label).toHaveAttribute("data-testing", "label")
    await expect(getComputedStyle(label).textTransform).toBe("uppercase")
    await expect(getComputedStyle(within(button).getByText("★")).color).toBe("rgb(255, 0, 0)")
    await expect(getComputedStyle(button).borderTopLeftRadius).toBe("32px")
  }
}

export const Unstyled: StoryObj = {
  render: story(({ h, ui }) => ui.Button(h, { unstyled: true, children: ["Bare"] })),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Bare" })
    await expect(getComputedStyle(button).backgroundColor).not.toBe("rgb(34, 139, 230)")
    await expect(getComputedStyle(button).height).not.toBe("36px")
  }
}

export const GroupPositions: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [],
      [
        h.div(
          [h.Role("group"), h.AriaLabel("Horizontal")],
          (["first", "middle", "last"] as const).map((groupPosition) =>
            ui.Button(h, { variant: "default", groupPosition, children: [groupPosition] })
          )
        ),
        h.div(
          [
            h.Role("group"),
            h.AriaLabel("Vertical"),
            h.Style({ display: "flex", flexDirection: "column", width: "120px" })
          ],
          (["first", "middle", "last", "only"] as const).map((groupPosition) =>
            ui.Button(h, { groupPosition, groupOrientation: "vertical", children: [`v ${groupPosition}`] })
          )
        )
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = await canvas.findByRole("button", { name: "first" })
    await expect(getComputedStyle(first).borderTopRightRadius).toBe("0px")
    await expect(getComputedStyle(first).borderTopLeftRadius).toBe("8px")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "middle" })).borderTopLeftRadius).toBe("0px")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "last" })).borderTopRightRadius).toBe("8px")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "v first" })).borderBottomLeftRadius).toBe("0px")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "v middle" })).borderTopLeftRadius).toBe("0px")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "v last" })).borderTopLeftRadius).toBe("0px")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "v only" })).borderTopLeftRadius).toBe("8px")
  }
}

export const GradientAndRadius: StoryObj = {
  render: story(({ h, ui }) =>
    h.div(
      [h.Style(row)],
      [
        ui.Button(h, { variant: "gradient", gradient: { from: "violet", to: "pink.4", deg: 90 }, children: ["Named"] }),
        ui.Button(h, { variant: "gradient", gradient: { from: "#000000", to: "#ffffff" }, children: ["Hex"] }),
        ui.Button(h, { radius: 3, children: ["Three pixels"] }),
        ui.Button(h, { radius: "xs", children: ["Extra small"] })
      ]
    )
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(getComputedStyle(await canvas.findByRole("button", { name: "Named" })).backgroundImage).toBe(
      "linear-gradient(90deg, rgb(121, 80, 242) 0%, rgb(247, 131, 172) 100%)"
    )
    await expect(getComputedStyle(canvas.getByRole("button", { name: "Hex" })).backgroundImage).toBe(
      "linear-gradient(0deg, rgb(0, 0, 0) 0%, rgb(255, 255, 255) 100%)"
    )
    await expect(getComputedStyle(canvas.getByRole("button", { name: "Three pixels" })).borderTopLeftRadius).toBe("3px")
    await expect(getComputedStyle(canvas.getByRole("button", { name: "Extra small" })).borderTopLeftRadius).toBe("2px")
  }
}

export const DefaultsFromUi: StoryObj = {
  render: story(({ h, ui }) => ui.Button(h, { children: ["Configured"] }), {
    config: {
      components: {
        Button: { defaultProps: { variant: "outline", size: "xl", radius: "xl" }, styles: { label: custom.label } }
      }
    }
  }),
  play: async ({ canvasElement }) => {
    const button = await within(canvasElement).findByRole("button", { name: "Configured" })
    await expect(button.getBoundingClientRect().height).toBe(60)
    await expect(getComputedStyle(button).backgroundColor).toBe("rgba(0, 0, 0, 0)")
    await expect(getComputedStyle(within(button).getByText("Configured")).textTransform).toBe("uppercase")
  }
}

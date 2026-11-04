import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { SlidersHorizontalIcon } from "@sth-ui/icons/icons/SlidersHorizontalIcon.ts"
import { StarIcon } from "@sth-ui/icons/icons/StarIcon.ts"
import type { Kit } from "../../stories/harness.ts"
import { story } from "../../stories/harness.ts"
import { groupActionIcon, groupActionIconSection } from "./ActionIconGroup.ts"
import { present } from "../../stories/dom.ts"

const meta: Meta = { title: "Buttons/ActionIcon" }

export default meta

const star = ({ h }: Kit) => StarIcon(h, { size: "70%", weight: "fill" })

const css = (element: Element | null | undefined) => getComputedStyle(present(element))

const width = (element: Element | null | undefined) => element?.getBoundingClientRect().width ?? 0

export const Usage: StoryObj = {
  render: story(
    ({ h, ui }) => ui.ActionIcon(h, { label: "Settings", children: [SlidersHorizontalIcon(h, { size: "70%" })] }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const settings = await within(canvasElement).findByRole("button", { name: "Settings" })
    await expect(width(settings)).toBe(28)
    await expect(css(settings).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(width(settings.querySelector("svg"))).toBeCloseTo(18.2, 1)
  }
}

export const Variants: StoryObj = {
  render: story((kit) =>
    kit.ui.Group(kit.h, {
      children: (["filled", "light", "outline", "subtle", "transparent", "default", "white"] as const).map((variant) =>
        kit.ui.ActionIcon(kit.h, { variant, label: `Star ${variant}`, children: [star(kit)] })
      )
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const filled = await canvas.findByRole("button", { name: "Star filled" })
    await expect(width(filled)).toBe(28)
    await expect(css(filled).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(css(canvas.getByRole("button", { name: "Star outline" })).borderTopColor).toBe("rgb(34, 139, 230)")
  }
}

export const Sizes: StoryObj = {
  render: story((kit) =>
    kit.ui.Group(kit.h, {
      children: (["xs", "xl", "input-md", 40, "3rem"] as const).map((size) =>
        kit.ui.ActionIcon(kit.h, { size, label: `Size ${size}`, children: [star(kit)] })
      )
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(width(await canvas.findByRole("button", { name: "Size xs" }))).toBe(18)
    await expect(width(canvas.getByRole("button", { name: "Size xl" }))).toBe(44)
    await expect(width(canvas.getByRole("button", { name: "Size input-md" }))).toBe(42)
    await expect(width(canvas.getByRole("button", { name: "Size 40" }))).toBe(40)
    await expect(width(canvas.getByRole("button", { name: "Size 3rem" }))).toBe(48)
  }
}

export const States: StoryObj = {
  render: story((kit) =>
    kit.ui.Group(kit.h, {
      children: [
        kit.ui.ActionIcon(kit.h, {
          loading: true,
          label: "Saving",
          loaderProps: { type: "dots" },
          children: [star(kit)]
        }),
        kit.ui.ActionIcon(kit.h, { disabled: true, label: "Unavailable", children: [star(kit)] }),
        kit.ui.ActionIcon(kit.h, {
          variant: "gradient",
          gradient: { from: "pink", to: "orange", deg: 90 },
          radius: "xl",
          label: "Gradient",
          children: [star(kit)]
        }),
        kit.ui.ActionIcon(kit.h, {
          color: "yellow",
          autoContrast: true,
          radius: 0,
          label: "Contrast",
          children: [star(kit)]
        }),
        kit.ui.ActionIcon(kit.h, { color: "#7048e8", label: "Custom colour", children: [star(kit)] })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const saving = await canvas.findByRole("button", { name: "Saving" })
    await expect(saving).toBeDisabled()
    await expect(saving).toHaveAttribute("aria-busy", "true")
    await expect(css(saving.lastElementChild).opacity).toBe("0")
    const unavailable = canvas.getByRole("button", { name: "Unavailable" })
    await expect(unavailable).toBeDisabled()
    await expect(css(unavailable).backgroundColor).toBe("rgb(233, 236, 239)")
    await expect(css(canvas.getByRole("button", { name: "Gradient" })).backgroundImage).toContain("linear-gradient")
    await expect(css(canvas.getByRole("button", { name: "Gradient" })).borderTopLeftRadius).toBe("32px")
    await expect(css(canvas.getByRole("button", { name: "Contrast" })).color).toBe("rgb(0, 0, 0)")
    await expect(css(canvas.getByRole("button", { name: "Custom colour" })).backgroundColor).toBe("rgb(112, 72, 232)")
  }
}

export const Clicking: StoryObj = {
  render: story((kit) =>
    kit.ui.ActionIcon(kit.h, { onClick: kit.log("starred"), label: "Add star", children: [star(kit)] })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole("button", { name: "Add star" }))
    await waitFor(() => expect(canvas.getByRole("status", { name: "Events" })).toHaveTextContent("starred"))
  }
}

export const Group: StoryObj = {
  render: story((kit) =>
    kit.ui.Stack(kit.h, {
      align: "flex-start",
      children: [
        kit.ui.ActionIconGroup(kit.h, {
          attributes: { group: { "aria-label": "Counter" } },
          children: [
            groupActionIcon({ variant: "default", label: "Decrease", children: ["−"] }),
            groupActionIconSection({ variant: "default", size: "md", children: ["12"] }),
            groupActionIcon({ variant: "default", label: "Increase", children: ["+"] })
          ]
        }),
        kit.ui.ActionIconGroup(kit.h, {
          orientation: "vertical",
          borderWidth: 2,
          attributes: { group: { "aria-label": "Tools" } },
          children: [
            groupActionIcon({ variant: "outline", size: "lg", label: "Up", children: ["↑"] }),
            groupActionIconSection({ variant: "outline", size: "lg", w: 34, children: ["3"] }),
            groupActionIconSection({ variant: "outline", w: 34, children: ["sm"] })
          ]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const decrease = await canvas.findByRole("button", { name: "Decrease" })
    const count = canvas.getByText("12")
    await expect(css(decrease).borderTopRightRadius).toBe("0px")
    await expect(count.getBoundingClientRect().height).toBe(28)
    await expect(count.getBoundingClientRect().left).toBe(decrease.getBoundingClientRect().right)
    await expect(canvas.getByRole("group", { name: "Tools" })).toHaveAttribute("data-orientation", "vertical")
    await expect(canvas.getByText("3").getBoundingClientRect().height).toBe(34)
    await expect(css(canvas.getByRole("button", { name: "Up" })).borderBottomWidth).toBe("1px")
  }
}

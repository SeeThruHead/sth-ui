import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { CaretRightIcon } from "@sth-ui/icons/icons/CaretRightIcon.ts"
import { FingerprintIcon } from "@sth-ui/icons/icons/FingerprintIcon.ts"
import { GaugeIcon } from "@sth-ui/icons/icons/GaugeIcon.ts"
import { HeartbeatIcon } from "@sth-ui/icons/icons/HeartbeatIcon.ts"
import { HouseIcon } from "@sth-ui/icons/icons/HouseIcon.ts"
import { ProhibitIcon } from "@sth-ui/icons/icons/ProhibitIcon.ts"
import type { Icon } from "@sth-ui/icons/Icon.ts"
import { present } from "../../stories/dom.ts"
import type { Kit } from "../../stories/harness.ts"
import { story } from "../../stories/harness.ts"
import type { NavLinkVariant } from "./NavLink.ts"

const meta: Meta = { title: "Navigation/NavLink" }

export default meta

const box = (element: Element | null) => present(element).getBoundingClientRect()

const css = (element: Element | null) => getComputedStyle(present(element))

const caret = ({ h }: Kit) => CaretRightIcon(h, { size: 12 })

const actives: ReadonlyArray<readonly [string, NavLinkVariant]> = [
  ["Active subtle", "subtle"],
  ["Active light", "light"],
  ["Active filled", "filled"]
]

export const Usage: StoryObj = {
  render: story(
    (kit) =>
      kit.ui.Box(kit.h, {
        w: "100%",
        maw: 300,
        children: [
          kit.ui.NavLink(kit.h, { href: "#home", label: "With icon", leftSection: HouseIcon(kit.h, { size: 16 }) }),
          kit.ui.NavLink(kit.h, {
            href: "#gauge",
            label: "With right section",
            leftSection: GaugeIcon(kit.h, { size: 16 }),
            rightSection: caret(kit)
          }),
          kit.ui.NavLink(kit.h, {
            href: "#disabled",
            label: "Disabled",
            leftSection: ProhibitIcon(kit.h, { size: 16 }),
            disabled: true
          }),
          kit.ui.NavLink(kit.h, {
            href: "#described",
            label: "With description",
            description: "Additional information",
            leftSection: kit.ui.Badge(kit.h, { size: "xs", color: "red", circle: true, children: ["3"] })
          }),
          ...actives.map(([label, variant]) =>
            kit.ui.NavLink(kit.h, {
              href: "#active",
              label,
              variant,
              active: true,
              leftSection: HeartbeatIcon(kit.h, { size: 16 }),
              rightSection: caret(kit)
            })
          )
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const home = await canvas.findByRole("link", { name: "With icon" })
    await expect(home).toHaveAttribute("href", "#home")
    await expect(box(home).width).toBe(300)
    await expect(box(home).height).toBe(40.796875)
    await expect(box(canvas.getByRole("link", { name: /With description/ })).height).toBe(59.390625)
    await expect(css(home).paddingLeft).toBe("12px")
    await expect(css(within(home).getByText("With icon")).fontSize).toBe("14px")
    const disabled = canvas.getByRole("link", { name: "Disabled" })
    await expect(disabled).toHaveAttribute("aria-disabled", "true")
    await expect(css(disabled).opacity).toBe("0.4")
    await expect(css(canvas.getByText("Additional information")).color).toBe("rgb(134, 142, 150)")
    const filled = canvas.getByRole("link", { name: "Active filled" })
    await expect(filled).toHaveAttribute("data-active")
    await expect(css(filled).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(css(filled).color).toBe("rgb(255, 255, 255)")
    await expect(css(canvas.getByRole("link", { name: "Active subtle" })).backgroundColor).toBe("rgba(0, 0, 0, 0)")
    await expect(css(canvas.getByRole("link", { name: "Active subtle" })).color).toBe("rgb(24, 100, 171)")
    await expect(css(canvas.getByRole("link", { name: "Active light" })).backgroundColor).toBe("rgb(208, 235, 255)")
    const right = present(filled.lastElementChild)
    await expect(right).toHaveAttribute("data-position", "right")
    await expect(box(right).right).toBe(box(filled).right - 12)
  }
}

const sidebar: ReadonlyArray<{
  readonly icon: Icon
  readonly label: string
  readonly description?: string
  readonly right?: boolean
}> = [
  { icon: GaugeIcon, label: "Dashboard", description: "Item with description" },
  { icon: FingerprintIcon, label: "Security", right: true },
  { icon: HeartbeatIcon, label: "Activity" }
]

const menu = (kit: Kit, options: { readonly variant?: NavLinkVariant; readonly asButtons?: boolean } = {}) =>
  kit.ui.Box(kit.h, {
    w: 220,
    children: sidebar.map((item, index) =>
      kit.ui.NavLink(kit.h, {
        ...(options.asButtons === true ? { component: "button" as const } : { href: `#${item.label.toLowerCase()}` }),
        label: item.label,
        active: kit.value("active", "0") === String(index),
        onClick: kit.set("active", String(index)),
        leftSection: item.icon(kit.h, { size: 16 }),
        ...(item.description === undefined ? {} : { description: item.description }),
        ...(item.right === true ? { rightSection: CaretRightIcon(kit.h, { size: 16 }) } : {}),
        ...(options.variant === undefined ? {} : { variant: options.variant })
      })
    )
  })

export const Active: StoryObj = {
  render: story((kit) => kit.ui.Group(kit.h, { children: [menu(kit), menu(kit, { variant: "filled" })] }), {
    centered: true
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [first, second] = await canvas.findAllByRole("link", { name: /Dashboard/ })
    const light = present(first)
    const filled = present(second)
    await expect(light).toHaveAttribute("data-active")
    await expect(css(light).backgroundColor).toBe("rgb(208, 235, 255)")
    await expect(css(light).color).toBe("rgb(24, 100, 171)")
    await expect(css(filled).backgroundColor).toBe("rgb(34, 139, 230)")
    await expect(css(within(filled).getByText("Item with description")).color).toBe("rgb(255, 255, 255)")
    await expect(css(within(filled).getByText("Item with description")).opacity).toBe("0.9")
  }
}

export const Clicking: StoryObj = {
  render: story((kit) => menu(kit, { asButtons: true })),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const security = await canvas.findByRole("button", { name: "Security" })
    await userEvent.click(security)
    await waitFor(() => expect(security).toHaveAttribute("data-active"))
    await expect(canvas.getByRole("button", { name: /Dashboard/ })).not.toHaveAttribute("data-active")
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}{Enter}")
    await waitFor(() => expect(canvas.getByRole("button", { name: /Dashboard/ })).toHaveAttribute("data-active"))
  }
}

const nested = (kit: Kit) =>
  kit.ui.Box(kit.h, {
    w: "100%",
    maw: 300,
    children: [
      kit.ui.NavLink(kit.h, {
        id: "first-parent",
        label: "First parent link",
        leftSection: GaugeIcon(kit.h, { size: 16 }),
        childrenOffset: 28,
        opened: kit.value("first", "no") === "yes",
        onChange: (opened) => kit.set("first", opened ? "yes" : "no"),
        children: [
          kit.ui.NavLink(kit.h, { href: "#first", label: "First child link" }),
          kit.ui.NavLink(kit.h, { href: "#second", label: "Second child link" }),
          kit.ui.NavLink(kit.h, {
            label: "Nested parent link",
            childrenOffset: 28,
            opened: kit.value("inner", "no") === "yes",
            onChange: (opened) => kit.set("inner", opened ? "yes" : "no"),
            children: [
              kit.ui.NavLink(kit.h, { href: "#inner-first", label: "First child link" }),
              kit.ui.NavLink(kit.h, { href: "#inner-second", label: "Second child link" }),
              kit.ui.NavLink(kit.h, { href: "#inner-third", label: "Third child link" })
            ]
          })
        ]
      }),
      kit.ui.NavLink(kit.h, {
        label: "Second parent link",
        leftSection: FingerprintIcon(kit.h, { size: 16 }),
        childrenOffset: 28,
        opened: kit.value("second", "yes") === "yes",
        onChange: (opened) => kit.set("second", opened ? "yes" : "no"),
        children: [
          kit.ui.NavLink(kit.h, { href: "#a", label: "First child link" }),
          kit.ui.NavLink(kit.h, { href: "#b", label: "Second child link" }),
          kit.ui.NavLink(kit.h, { href: "#c", label: "Third child link" })
        ]
      })
    ]
  })

export const Nested: StoryObj = {
  render: story(nested, { centered: true }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = await canvas.findByRole("button", { name: "First parent link" })
    const second = canvas.getByRole("button", { name: "Second parent link" })
    await expect(first).toHaveAttribute("aria-expanded", "false")
    await expect(first).toHaveAttribute("aria-controls", "first-parent-children")
    await expect(present(canvasElement.querySelector("#first-parent-children"))).not.toBeVisible()
    await expect(second).toHaveAttribute("aria-expanded", "true")
    await expect(second).toHaveAttribute("data-expanded")
    const child = present(canvas.getAllByRole("link", { name: "Third child link" }).at(-1))
    await expect(child).toBeVisible()
    await expect(box(child).left).toBe(box(second).left + 28)
    const chevron = present(second.lastElementChild)
    await expect(chevron).toHaveAttribute("data-rotate")
    await expect(css(chevron).transform).toBe("matrix(0, 1, -1, 0, 0, 0)")
    await expect(present(first.lastElementChild)).not.toHaveAttribute("data-rotate")
  }
}

export const Toggling: StoryObj = {
  render: story(nested),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = await canvas.findByRole("button", { name: "First parent link" })
    await userEvent.click(first)
    await waitFor(() => expect(first).toHaveAttribute("aria-expanded", "true"))
    await expect(canvas.getByRole("button", { name: "Nested parent link" })).toBeVisible()
    await userEvent.keyboard(" ")
    await waitFor(() => expect(first).toHaveAttribute("aria-expanded", "false"))
    await userEvent.keyboard("{Enter}")
    await waitFor(() => expect(first).toHaveAttribute("aria-expanded", "true"))
  }
}

export const Options: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Box(h, {
      w: 200,
      children: [
        ui.NavLink(h, {
          href: "#long",
          noWrap: true,
          label: "A label far too long for the sidebar",
          description: "And a description that is longer still"
        }),
        ui.NavLink(h, { component: "button", label: "Sign out" }),
        ui.NavLink(h, {
          href: "#lime",
          label: "Lime",
          color: "lime",
          variant: "filled",
          autoContrast: true,
          active: true
        }),
        ui.NavLink(h, {
          label: "Unmounted when closed",
          keepMounted: false,
          disableRightSectionRotation: true,
          rightSection: CaretRightIcon(h, { size: 12 }),
          children: [ui.NavLink(h, { href: "#hidden", label: "Not in the page" })]
        }),
        ui.NavLink(h, {
          label: "Opened, still",
          opened: true,
          disableRightSectionRotation: true,
          children: [ui.NavLink(h, { href: "#shown", label: "Shown" })]
        }),
        ui.NavLink(h, { component: "button", label: "Disabled button", disabled: true }),
        ui.NavLink(h, {
          href: "#home",
          leftSection: HouseIcon(h, { size: 16 }),
          attributes: { root: { "aria-label": "Home" } }
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const long = await canvas.findByText("A label far too long for the sidebar")
    await expect(present(long.parentElement)).toHaveAttribute("data-no-wrap")
    await expect(css(long.parentElement).whiteSpace).toBe("nowrap")
    await expect(box(long.parentElement).height).toBe(43.390625)
    await expect(present(long.parentElement).scrollWidth).toBeGreaterThan(present(long.parentElement).clientWidth)
    await expect(canvas.getByRole("button", { name: "Sign out" })).toHaveAttribute("type", "button")
    await expect(css(canvas.getByRole("link", { name: "Lime" })).color).toBe("rgb(0, 0, 0)")
    await expect(canvas.queryByRole("link", { name: "Not in the page" })).toBeNull()
    const still = canvas.getByRole("button", { name: "Opened, still" })
    await expect(present(still.lastElementChild)).not.toHaveAttribute("data-rotate")
    await expect(canvas.getByRole("link", { name: "Shown" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Disabled button" })).toBeDisabled()
    await expect(canvas.getByRole("link", { name: "Home" }).querySelector("svg")).not.toBeNull()
  }
}

export const Dark: StoryObj = {
  globals: { scheme: "dark" },
  render: story((kit) => kit.ui.Group(kit.h, { children: [menu(kit), menu(kit, { variant: "filled" })] })),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const [light, filled] = await canvas.findAllByRole("link", { name: /Dashboard/ })
    const first = present(light)
    const second = present(filled)
    await expect(css(first).backgroundColor).toMatch(/^color\(srgb 0\.04705\d* 0\.19607\d* 0\.3352\d*\)$/)
    await expect(css(first).color).toBe("rgb(231, 245, 255)")
    await expect(css(second).backgroundColor).toBe("rgb(25, 113, 194)")
    await expect(css(present(canvas.getAllByRole("link", { name: "Activity" }).at(0))).color).toBe("rgb(201, 201, 201)")
  }
}

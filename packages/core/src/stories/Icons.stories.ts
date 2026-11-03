import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, within } from "storybook/test"
import { BellIcon } from "@sth-ui/icons/icons/BellIcon.ts"
import { CalendarIcon } from "@sth-ui/icons/icons/CalendarIcon.ts"
import { ChatCircleIcon } from "@sth-ui/icons/icons/ChatCircleIcon.ts"
import { GaugeIcon } from "@sth-ui/icons/icons/GaugeIcon.ts"
import { GearSixIcon } from "@sth-ui/icons/icons/GearSixIcon.ts"
import { HeartIcon } from "@sth-ui/icons/icons/HeartIcon.ts"
import { HouseIcon } from "@sth-ui/icons/icons/HouseIcon.ts"
import { ImageIcon } from "@sth-ui/icons/icons/ImageIcon.ts"
import { MagnifyingGlassIcon } from "@sth-ui/icons/icons/MagnifyingGlassIcon.ts"
import { StarIcon } from "@sth-ui/icons/icons/StarIcon.ts"
import { TrashIcon } from "@sth-ui/icons/icons/TrashIcon.ts"
import { UserIcon } from "@sth-ui/icons/icons/UserIcon.ts"
import type { Icon, IconWeight } from "@sth-ui/icons/Icon.ts"
import type { Kit } from "./harness.ts"
import { story } from "./harness.ts"

const meta: Meta = { title: "Guides/Icons" }

export default meta

const gallery: ReadonlyArray<readonly [string, Icon]> = [
  ["House", HouseIcon],
  ["Gauge", GaugeIcon],
  ["Image", ImageIcon],
  ["Chat", ChatCircleIcon],
  ["Settings", GearSixIcon],
  ["Search", MagnifyingGlassIcon],
  ["Calendar", CalendarIcon],
  ["Notifications", BellIcon],
  ["User", UserIcon],
  ["Favourite", HeartIcon],
  ["Star", StarIcon],
  ["Delete", TrashIcon]
]

const weights: ReadonlyArray<IconWeight> = ["thin", "light", "regular", "bold", "fill", "duotone"]

const tile = ({ h, ui }: Kit, label: string, view: ReturnType<Icon>) =>
  ui.Stack(h, {
    gap: 6,
    align: "center",
    w: 88,
    children: [view, ui.Text(h, { size: "xs", c: "dimmed", children: [label] })]
  })

export const Gallery: StoryObj = {
  render: story((kit) =>
    kit.ui.Group(kit.h, {
      maw: 640,
      gap: "md",
      children: gallery.map(([label, icon]) => tile(kit, label, icon(kit.h, { size: 28, label })))
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const house = await canvas.findByRole("img", { name: "House" })
    await expect(canvas.getAllByRole("img")).toHaveLength(12)
    await expect(house.getBoundingClientRect().width).toBe(28)
    await expect(house).toHaveAttribute("data-icon", "house")
  }
}

export const Weights: StoryObj = {
  render: story((kit) =>
    kit.ui.Group(kit.h, {
      maw: 640,
      gap: "md",
      children: weights.map((weight) =>
        tile(kit, weight, HeartIcon(kit.h, { size: 32, weight, label: `${weight} heart` }))
      )
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const duotone = await canvas.findByRole("img", { name: "duotone heart" })
    await expect(duotone.querySelectorAll("path")).toHaveLength(2)
    await expect(canvas.getByRole("img", { name: "fill heart" }).querySelectorAll("path")).toHaveLength(1)
  }
}

export const SizesAndColors: StoryObj = {
  render: story(({ h, ui }) =>
    ui.Group(h, {
      maw: 640,
      gap: "lg",
      align: "center",
      children: [
        StarIcon(h, { size: 16, label: "Small star" }),
        StarIcon(h, { size: 32, color: "#fab005", weight: "fill", label: "Gold star" }),
        StarIcon(h, { size: "3rem", color: "#228be6", weight: "duotone", label: "Blue star" }),
        ui.Text(h, {
          c: "grape",
          children: [HeartIcon(h, { weight: "fill", label: "Inherits the text colour" }), " follows the text around it"]
        })
      ]
    })
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect((await canvas.findByRole("img", { name: "Small star" })).getBoundingClientRect().width).toBe(16)
    await expect(canvas.getByRole("img", { name: "Blue star" }).getBoundingClientRect().width).toBe(48)
    await expect(canvas.getByRole("img", { name: "Blue star" })).toHaveAttribute("fill", "#228be6")
    const inherited = canvas.getByRole("img", { name: "Inherits the text colour" })
    await expect(getComputedStyle(inherited).color).toBe("rgb(190, 75, 219)")
    await expect(inherited.getBoundingClientRect().width).toBe(16)
  }
}

import type { Meta, StoryObj } from "@storybook/html-vite"
import * as stylex from "@stylexjs/stylex"
import { expect, within } from "storybook/test"
import { DotsThreeIcon } from "@sth-ui/icons/icons/DotsThreeIcon.ts"
import { present } from "../../stories/dom.ts"
import type { Kit } from "../../stories/harness.ts"
import { story } from "../../stories/harness.ts"
import { cardSection } from "./Card.ts"

const meta: Meta = { title: "Data display/Card" }

export default meta

const box = (element: Element | null) => present(element).getBoundingClientRect()

const css = (element: Element | null) => getComputedStyle(present(element))

const custom = stylex.create({ section: { backgroundColor: "rgb(231, 245, 255)" } })

const fjords = ({ h, ui }: Kit) =>
  ui.Card(h, {
    shadow: "sm",
    padding: "lg",
    withBorder: true,
    w: "100%",
    maw: 340,
    attributes: { root: { "aria-label": "Norway Fjord Adventures" } },
    children: [
      cardSection({ children: [ui.Image(h, { src: "images/mountains.svg", h: 160, alt: "Norway" })] }),
      ui.Group(h, {
        justify: "space-between",
        mt: "md",
        mb: "xs",
        children: [
          ui.Text(h, { fw: 500, children: ["Norway Fjord Adventures"] }),
          ui.Badge(h, { color: "pink", children: ["On Sale"] })
        ]
      }),
      ui.Text(h, {
        size: "sm",
        c: "dimmed",
        children: [
          "With Fjord Tours you can explore more of the magical fjord landscapes with tours and activities on and around the fjords of Norway"
        ]
      }),
      ui.Button(h, { color: "blue", fullWidth: true, mt: "md", children: ["Book classic tour now"] })
    ]
  })

export const Usage: StoryObj = {
  render: story((kit) => fjords(kit), { centered: true }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = await canvas.findByLabelText("Norway Fjord Adventures")
    const image = canvas.getByRole("img", { name: "Norway" })
    await expect(box(card).width).toBe(340)
    await expect(css(card).paddingTop).toBe("20px")
    await expect(css(card).borderTopWidth).toBe("1px")
    await expect(css(card).borderTopLeftRadius).toBe("8px")
    await expect(css(card).backgroundColor).toBe("rgb(255, 255, 255)")
    await expect(box(image).top).toBe(box(card).top + 1)
    await expect(box(image).width).toBe(340 - 2)
    await expect(present(image.parentElement)).toHaveAttribute("data-first-section")
    await expect(canvas.getByRole("button", { name: "Book classic tour now" }).getBoundingClientRect().width).toBe(
      340 - 2 - 40
    )
  }
}

const stats = [
  ["1,887", "Completed tasks"],
  ["447", "Remaining"],
  ["76%", "Completion"]
] as const

export const Horizontal: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Card(h, {
        padding: "sm",
        withBorder: true,
        orientation: "horizontal",
        w: "100%",
        maw: 520,
        attributes: { root: { "aria-label": "Project progress" } },
        children: [
          cardSection({
            inheritPadding: true,
            px: "xs",
            withBorder: true,
            children: [ui.Image(h, { src: "images/forest.svg", w: 150, h: 120, radius: "sm", alt: "Project cover" })]
          }),
          cardSection({
            inheritPadding: true,
            px: "md",
            children: [
              ui.Text(h, { fz: "xs", tt: "uppercase", fw: 700, c: "dimmed", children: ["Project tasks"] }),
              ui.Group(h, {
                mt: "xs",
                gap: "xl",
                children: stats.map(([value, label]) =>
                  ui.Box(h, {
                    children: [
                      ui.Text(h, { fw: 600, children: [value] }),
                      ui.Text(h, { size: "xs", c: "dimmed", children: [label] })
                    ]
                  })
                )
              })
            ]
          })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = await canvas.findByLabelText("Project progress")
    const cover = present(canvas.getByRole("img", { name: "Project cover" }).parentElement)
    await expect(css(card).flexDirection).toBe("row")
    await expect(box(cover).left).toBe(box(card).left + 1)
    await expect(css(cover).borderInlineEndWidth).toBe("1px")
    await expect(css(cover).borderInlineStartStyle).toBe("none")
    await expect(css(cover).paddingTop).toBe("12px")
    await expect(cover).toHaveAttribute("data-orientation", "horizontal")
    await expect(present(canvas.getByText("Project tasks").parentElement)).toHaveAttribute("data-last-section")
  }
}

export const Sections: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Card(h, {
        withBorder: true,
        shadow: "sm",
        radius: "md",
        w: "100%",
        maw: 400,
        attributes: { root: { "aria-label": "Review pictures" } },
        children: [
          cardSection({
            withBorder: true,
            inheritPadding: true,
            py: "xs",
            children: [
              ui.Group(h, {
                justify: "space-between",
                children: [
                  ui.Text(h, { fw: 500, children: ["Review pictures"] }),
                  ui.ActionIcon(h, {
                    variant: "subtle",
                    color: "gray",
                    label: "More actions",
                    children: [DotsThreeIcon(h, { size: 16 })]
                  })
                ]
              })
            ]
          }),
          ui.Text(h, {
            mt: "sm",
            c: "dimmed",
            size: "sm",
            children: ["200+ images uploaded since last visit, review them to select which one should be added."]
          }),
          cardSection({
            mt: "sm",
            styles: custom.section,
            children: [ui.Image(h, { src: "images/sailing.svg", alt: "Uploaded picture" })]
          }),
          cardSection({
            withBorder: true,
            inheritPadding: true,
            py: "xs",
            children: [ui.Text(h, { size: "xs", c: "dimmed", children: ["Uploaded by Ana"] })]
          })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = await canvas.findByLabelText("Review pictures")
    const header = present(canvas.getByText("Review pictures").closest("[data-first-section]"))
    const picture = present(canvas.getByRole("img", { name: "Uploaded picture" }).parentElement)
    const footer = present(canvas.getByText("Uploaded by Ana").parentElement)
    await expect(css(header).borderTopStyle).toBe("none")
    await expect(css(header).borderBottomWidth).toBe("1px")
    await expect(css(header).paddingLeft).toBe("16px")
    await expect(box(header).width).toBe(400 - 2)
    await expect(css(picture).marginLeft).toBe("-16px")
    await expect(css(picture).marginTop).toBe("12px")
    await expect(css(footer).borderTopStyle).toBe("none")
    await expect(css(footer).borderBottomStyle).toBe("none")
    await expect(footer).toHaveAttribute("data-last-section")
    await expect(box(footer).bottom).toBe(box(card).bottom - 1)
    await expect(canvas.getByRole("button", { name: "More actions" })).toBeVisible()
  }
}

export const AsLink: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Card(h, {
        component: "a",
        withBorder: true,
        w: "100%",
        maw: 320,
        attributes: { root: { href: "#article" } },
        children: [ui.Text(h, { fw: 500, children: ["You've won a million dollars in cash!"] })]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const link = await within(canvasElement).findByRole("link", { name: "You've won a million dollars in cash!" })
    await expect(link).toHaveAttribute("href", "#article")
    await expect(css(link).textDecorationLine).toBe("none")
  }
}

export const Dark: StoryObj = {
  globals: { scheme: "dark" },
  render: story((kit) => fjords(kit), { centered: true }),
  play: async ({ canvasElement }) => {
    const card = await within(canvasElement).findByLabelText("Norway Fjord Adventures")
    await expect(css(card).backgroundColor).toBe("rgb(46, 46, 46)")
    await expect(css(card).borderTopColor).toBe("rgb(66, 66, 66)")
  }
}

export const PaddingAndShadow: StoryObj = {
  render: story(
    ({ h, ui }) =>
      ui.Card(h, {
        padding: "xl",
        radius: 0,
        shadow: "md",
        w: "100%",
        maw: 320,
        attributes: { root: { "aria-label": "Plain card" } },
        children: [
          cardSection({ children: [ui.Image(h, { src: "images/sailing.svg", h: 120, alt: "Edge to edge" })] }),
          ui.Text(h, { mt: "md", children: ["Content keeps the xl padding"] })
        ]
      }),
    { centered: true }
  ),
  play: async ({ canvasElement }) => {
    const card = await within(canvasElement).findByLabelText("Plain card")
    await expect(css(card).paddingLeft).toBe("32px")
    await expect(css(card).borderTopLeftRadius).toBe("0px")
    await expect(css(card).boxShadow).not.toBe("none")
    await expect(card).not.toHaveAttribute("data-with-border")
    await expect(box(within(card).getByRole("img", { name: "Edge to edge" })).width).toBe(320)
  }
}

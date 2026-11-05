import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { demoApp } from "@sth-ui/core/stories/harness.ts"
import * as ContentDemo from "./demos/content.ts"
import * as UsageDemo from "./demos/usage.ts"
import * as VariantsDemo from "./demos/variants.ts"

const meta: Meta = { title: "Tiptap/RichTextEditor" }

export default meta

export const Usage: StoryObj = {
  render: demoApp(UsageDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const editor = await canvas.findByRole("textbox")
    await expect(
      await within(editor).findByRole("heading", { name: "Welcome to Mantine rich text editor" })
    ).toBeVisible()
    await expect(canvas.getByRole("toolbar")).toBeVisible()
    const bold = canvas.getByRole("button", { name: "Bold" })
    await userEvent.click(within(editor).getByText("Headings (h1-h6)"))
    await userEvent.keyboard("{Control>}a{/Control}")
    await userEvent.click(bold)
    await waitFor(() => expect(bold).toHaveAttribute("aria-pressed", "true"))
    await expect(within(editor).getByText("Headings (h1-h6)").tagName).toBe("STRONG")
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeEnabled()
    await expect(canvas.getByRole("button", { name: "Redo" })).toBeDisabled()
  }
}

export const Variants: StoryObj = {
  render: demoApp(VariantsDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const editor = await canvas.findByRole("textbox")
    await waitFor(() =>
      expect(editor.querySelector("[data-placeholder]")).toHaveAttribute("data-placeholder", "Write something")
    )
    await expect(canvas.getByRole("button", { name: "Make bold" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Task list" })).toBeEnabled()
    await waitFor(() => expect(canvas.getByRole("button", { name: "Decrease task level" })).toBeDisabled())
    await expect(canvas.getByRole("button", { name: "Delete table" })).toBeDisabled()
    await userEvent.click(editor)
    await userEvent.click(canvas.getByRole("button", { name: "Task list" }))
    const star = canvas.getByRole("button", { name: "Star" })
    await userEvent.click(star)
    await waitFor(() => expect(canvas.getByRole("button", { name: "Star" })).toHaveAttribute("aria-pressed", "true"))
    await expect(canvas.getByRole("button", { name: "Status" })).not.toHaveAttribute("data-interactive")
    await expect(canvas.getByRole("button", { name: "Locked" })).toBeDisabled()
  }
}

export const Content: StoryObj = {
  render: demoApp(ContentDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const editor = await canvas.findByRole("textbox")
    await userEvent.click(canvas.getByRole("button", { name: "Load sample" }))
    await expect(await within(editor).findByRole("heading", { level: 6, name: "Heading 6" })).toBeVisible()
    await expect(within(editor).getByText("inline code").closest("code")).not.toBeNull()
    await expect(within(editor).getByText("A quote")).toBeVisible()
    await expect(within(editor).getByText("const answer = 42")).toBeVisible()
    await expect(await canvas.findByText(/[1-9][0-9]* characters of HTML/)).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Hide editor" }))
    await waitFor(() => expect(canvas.queryByRole("textbox")).toBeNull())
    await userEvent.click(canvas.getByRole("button", { name: "Show editor" }))
    await expect(await canvas.findByRole("textbox")).toBeVisible()
  }
}

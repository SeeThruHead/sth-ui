import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { demoApp } from "@sth-ui/core/stories/harness.ts"
import * as OptionsDemo from "./demos/options.ts"
import * as UsageDemo from "./demos/usage.ts"

const meta: Meta = { title: "Schedule/DayView" }

export default meta

export const Usage: StoryObj = {
  render: demoApp(UsageDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByText("January 15, 2025")).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Design review" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Standup" })).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Design conference" })).toBeVisible()
    await expect(canvas.getByText("Lunch")).toBeInTheDocument()
    await expect(canvas.getByText("10:30")).toBeVisible()
    await expect(canvas.getByRole("tab", { name: "Switch to day view" })).toHaveAttribute("aria-selected", "true")
  }
}

export const Navigating: StoryObj = {
  render: demoApp(UsageDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole("button", { name: "Next" }))
    await expect(await canvas.findByText("January 16, 2025")).toBeVisible()
    await expect(canvas.queryByRole("button", { name: "Design review" })).toBeNull()
    await expect(canvas.getByRole("button", { name: "Standup" })).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }))
    await expect(await canvas.findByText("January 15, 2025")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }))
    await expect(await canvas.findByText("January 14, 2025")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Today" }))
    await expect(await canvas.findByText("January 15, 2025")).toBeVisible()
    await userEvent.click(canvas.getByRole("tab", { name: "Switch to week view" }))
    await expect(await canvas.findByText("Switch to the week view")).toBeVisible()
    canvas.getByRole("button", { name: "Design review" }).focus()
    await userEvent.keyboard("{ArrowDown}")
    await expect(canvas.getByRole("button", { name: "Design review" })).toHaveFocus()
    await userEvent.click(canvas.getByRole("button", { name: "Design review" }))
    await expect(await canvas.findByText("Opened Design review")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Time slot 14:00:00 - 14:15:00" }))
    await expect(await canvas.findByText("Slot at 2025-01-15 14:00:00")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Time slot All day" }))
    await expect(await canvas.findByText("All day on 2025-01-15")).toBeVisible()
    const first = canvas.getByRole("button", { name: "Time slot 08:00:00 - 08:15:00" })
    first.focus()
    await userEvent.keyboard("{ArrowDown}")
    await waitFor(() => expect(canvas.getByRole("button", { name: "Time slot 08:15:00 - 08:30:00" })).toHaveFocus())
    await userEvent.keyboard("{ArrowUp}{ArrowUp}{Enter}")
    await waitFor(() => expect(first).toHaveFocus())
  }
}

export const Options: StoryObj = {
  render: demoApp(OptionsDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(await canvas.findByText("Static 2025-01-15")).toBeVisible()
    await expect(canvas.getByText("★ Design review")).toBeVisible()
    await expect(canvas.getByText("8 AM")).toBeVisible()
    await expect(canvas.getByRole("button", { name: "Now" })).toBeVisible()
    await expect(canvas.getAllByText("All day")).toHaveLength(2)
    await expect(canvas.getByText("★ Design conference")).toBeVisible()
    await expect(canvasElement.querySelectorAll("[data-current-time]")).toHaveLength(1)
    await expect(canvasElement.querySelector("[data-partial-business-hours]")).not.toBeNull()
  }
}

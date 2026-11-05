import type { Meta, StoryObj } from "@storybook/html-vite"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { present } from "../../stories/dom.ts"
import { demoApp } from "../../stories/harness.ts"
import * as CheckStrictlyDemo from "./demos/check-strictly.ts"
import * as CheckedDemo from "./demos/checked.ts"
import * as ControllerDemo from "./demos/controller.ts"
import * as ExpandedStateDemo from "./demos/expanded-state.ts"
import * as LinesDemo from "./demos/lines.ts"
import * as PlainDemo from "./demos/plain.ts"
import * as StatesDemo from "./demos/states.ts"
import * as UsageDemo from "./demos/usage.ts"

const meta: Meta = { title: "DataDisplay/Tree" }

export default meta

const css = (element: Element | null | undefined, pseudo?: string) => getComputedStyle(present(element), pseudo)

const item = (tree: HTMLElement, value: string) =>
  present(tree.querySelector<HTMLElement>(`[role="treeitem"][data-value="${CSS.escape(value)}"]`))

const label = (tree: HTMLElement, value: string) => present(item(tree, value).firstElementChild)

const tree = (canvasElement: HTMLElement, name: string) => within(canvasElement).findByRole("tree", { name })

export const Usage: StoryObj = {
  render: demoApp(UsageDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Files")
    await expect(root).toHaveAttribute("data-with-lines")
    await expect(root).toHaveAttribute("aria-multiselectable", "false")
    const roots = [...root.children]
    await expect(roots).toHaveLength(4)
    await expect(roots[0]).toHaveAttribute("tabindex", "0")
    await expect(roots[1]).toHaveAttribute("tabindex", "-1")
    await expect(item(root, "src")).toHaveAttribute("aria-expanded", "false")
    await expect(item(root, "package.json")).not.toHaveAttribute("aria-expanded")
    await expect(within(root).getByText("src")).toBeVisible()
    await expect(within(root).queryByText("components")).toBeNull()
    await expect(label(root, "src").querySelector("[data-icon='folder-simple']")).not.toBeNull()
  }
}

export const Expanding: StoryObj = {
  render: demoApp(UsageDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Files")
    await userEvent.click(within(root).getByText("src"))
    await waitFor(() => expect(item(root, "src")).toHaveAttribute("aria-expanded", "true"))
    await expect(item(root, "src")).toHaveFocus()
    const components = label(root, "src/components")
    await expect(css(components).paddingLeft).toBe("20px")
    await expect(label(root, "src").querySelector("[data-icon='folder-open']")).not.toBeNull()
    await expect(item(root, "src/components")).toHaveAttribute("data-level", "2")
    await expect(css(item(root, "src/components"), "::before").borderTopWidth).toBe("1px")
    await expect(css(item(root, "src/components"), "::after").height).toBe("12px")
    await userEvent.click(within(root).getByText("src"))
    await waitFor(() => expect(within(root).queryByText("components")).toBeNull())
  }
}

export const Keyboard: StoryObj = {
  render: demoApp(UsageDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Files")
    await userEvent.tab()
    await expect(item(root, "src")).toHaveFocus()
    await waitFor(() => expect(css(label(root, "src")).outlineStyle).toBe("solid"))
    await userEvent.keyboard("{ArrowDown}")
    await waitFor(() => expect(item(root, "node_modules")).toHaveFocus())
    await waitFor(() => expect(css(label(root, "src")).outlineStyle).toBe("none"))
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(item(root, "node_modules")).toHaveAttribute("aria-expanded", "true"))
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(item(root, "node_modules/react")).toHaveFocus())
    await userEvent.keyboard("{ArrowLeft}")
    await waitFor(() => expect(item(root, "node_modules")).toHaveFocus())
    await userEvent.keyboard("{ArrowLeft}")
    await waitFor(() => expect(item(root, "node_modules")).toHaveAttribute("aria-expanded", "false"))
    await userEvent.keyboard("{ArrowUp}")
    await waitFor(() => expect(item(root, "src")).toHaveFocus())
    await userEvent.keyboard(" ")
    await waitFor(() => expect(item(root, "src")).toHaveAttribute("aria-expanded", "true"))
    await expect(item(root, "src")).toHaveFocus()
  }
}

export const Selecting: StoryObj = {
  render: demoApp(PlainDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Plain files")
    const user = userEvent.setup()
    await user.click(within(root).getByText("package.json"))
    await waitFor(() => expect(item(root, "package.json")).toHaveAttribute("aria-selected", "true"))
    await expect(css(label(root, "package.json")).backgroundColor).toBe("rgb(241, 243, 245)")
    await user.keyboard("{Shift>}")
    await user.click(within(root).getByText("src"))
    await user.keyboard("{/Shift}")
    await waitFor(() => expect(item(root, "src")).toHaveAttribute("aria-selected", "true"))
    await expect(item(root, "node_modules")).toHaveAttribute("aria-selected", "true")
    await expect(item(root, "package.json")).toHaveAttribute("aria-selected", "true")
    await expect(item(root, "tsconfig.json")).toHaveAttribute("aria-selected", "false")
    item(root, "src").focus()
    await user.keyboard("{ArrowDown}")
    await waitFor(() => expect(item(root, "node_modules")).toHaveFocus())
  }
}

export const Checked: StoryObj = {
  render: demoApp(CheckedDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Files")
    await expect(css(label(root, "src")).paddingLeft).toBe("0px")
    await expect(within(root).getByRole("checkbox", { name: "Check src" })).not.toBeChecked()
  }
}

export const Checking: StoryObj = {
  render: demoApp(CheckedDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Files")
    await userEvent.click(within(root).getByRole("checkbox", { name: "Check node_modules" }))
    await waitFor(() => expect(within(root).getByRole("checkbox", { name: "Check node_modules" })).toBeChecked())
    await expect(item(root, "node_modules")).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(present(item(root, "node_modules").querySelector("[data-toggle]")))
    await waitFor(() => expect(item(root, "node_modules")).toHaveAttribute("aria-expanded", "false"))
    await userEvent.click(within(root).getByRole("checkbox", { name: "Check src" }))
    await waitFor(() => expect(within(root).getByRole("checkbox", { name: "Check src" })).toBeChecked())
    await userEvent.click(within(root).getByRole("checkbox", { name: "Check src" }))
    await waitFor(() => expect(within(root).getByRole("checkbox", { name: "Check src" })).not.toBeChecked())
  }
}

export const CheckStrictly: StoryObj = {
  render: demoApp(CheckStrictlyDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Files")
    await expect(within(root).getByRole("checkbox", { name: "Check src" })).not.toBeChecked()
  }
}

export const CheckingStrictly: StoryObj = {
  render: demoApp(CheckStrictlyDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Files")
    await userEvent.click(within(root).getByRole("checkbox", { name: "Check src" }))
    await waitFor(() => expect(within(root).getByRole("checkbox", { name: "Check src" })).toBeChecked())
    item(root, "src").focus()
    await userEvent.keyboard("{ArrowRight}")
    await waitFor(() => expect(item(root, "src")).toHaveAttribute("aria-expanded", "true"))
    await expect(within(root).getByRole("checkbox", { name: "Check src/components" })).not.toBeChecked()
  }
}

export const ExpandedState: StoryObj = {
  render: demoApp(ExpandedStateDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Files")
    await expect(item(root, "src")).toHaveAttribute("aria-expanded", "true")
    await expect(within(root).getByText("Accordion.tsx")).toBeVisible()
    await expect(item(root, "node_modules")).toHaveAttribute("aria-expanded", "false")
  }
}

export const Lines: StoryObj = {
  render: demoApp(LinesDemo),
  play: async ({ canvasElement }) => {
    const root = await within(canvasElement).findByRole("tree")
    await expect(root).not.toHaveAttribute("aria-label")
    await expect(within(root).getByText("Accordion.tsx")).toBeVisible()
    const deep = item(root, "node_modules/@mantine/core/index.d.ts")
    await expect(deep).toHaveAttribute("data-level", "4")
    await expect(css(label(root, "node_modules/@mantine/core/index.d.ts")).paddingLeft).toBe("60px")
    await expect(css(item(root, "node_modules/react"), "::after").bottom).toBe("0px")
    await expect(css(item(root, "node_modules/@mantine"), "::after").height).toBe("12px")
    await expect(css(item(root, "node_modules"), "::before").content).toBe("none")
  }
}

export const Controller: StoryObj = {
  render: demoApp(ControllerDemo),
  play: async ({ canvasElement }) => {
    await expect(await tree(canvasElement, "Files")).toBeVisible()
    await expect(within(canvasElement).getByRole("button", { name: "Expand all" })).toBeVisible()
  }
}

export const ExpandingAll: StoryObj = {
  render: demoApp(ControllerDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = await tree(canvasElement, "Files")
    await userEvent.click(canvas.getByRole("button", { name: "Expand all" }))
    await waitFor(() => expect(within(root).getByText("Accordion.tsx")).toBeVisible())
    await expect(item(root, "node_modules/@mantine/form")).toHaveAttribute("aria-expanded", "true")
    await userEvent.click(canvas.getByRole("button", { name: "Collapse all" }))
    await waitFor(() => expect(within(root).queryByText("Accordion.tsx")).toBeNull())
    await userEvent.click(within(root).getByText("src"))
    await waitFor(() => expect(canvas.getByText("Expanded 1 times")).toBeVisible())
  }
}

export const States: StoryObj = {
  render: demoApp(StatesDemo),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = await tree(canvasElement, "Many files")
    await expect(root).toHaveAttribute("aria-multiselectable", "true")
    await expect(item(root, "package.json")).toHaveAttribute("aria-selected", "true")
    await expect(within(item(root, "src")).getByText("components", { selector: "div" })).not.toBeVisible()
    await userEvent.click(within(root).getByText("tsconfig.json"))
    await waitFor(() => expect(canvas.getByText("Selected: package.json, tsconfig.json")).toBeVisible())
    const user = userEvent.setup()
    await user.keyboard("{Shift>}")
    await user.click(within(root).getByText("node_modules"))
    await user.keyboard("{/Shift}")
    await waitFor(() => expect(canvas.getByText("Selected: package.json, tsconfig.json, node_modules")).toBeVisible())
    await userEvent.click(within(root).getByText("src"))
    await waitFor(() => expect(within(root).getByText("components", { selector: "div" })).toBeVisible())
    await expect(css(label(root, "src/components")).paddingLeft).toBe("32px")
    item(root, "package.json").focus()
    await userEvent.keyboard(" ")
    await waitFor(() => expect(canvas.getByText("Checked: package.json")).toBeVisible())
    await expect(item(root, "src")).toHaveAttribute("aria-expanded", "true")
    item(root, "src").focus()
    await userEvent.keyboard(" ")
    await waitFor(() => expect(item(root, "src")).toHaveAttribute("aria-expanded", "true"))
    await userEvent.click(canvas.getByText(/^Checked:/))
    await waitFor(() => expect(canvas.getByText("Selected: nothing")).toBeVisible())
  }
}

export const Dark: StoryObj = {
  globals: { scheme: "dark" },
  render: demoApp(StatesDemo),
  play: async ({ canvasElement }) => {
    const root = await tree(canvasElement, "Many files")
    await expect(css(label(root, "package.json")).backgroundColor).toBe("rgb(59, 59, 59)")
  }
}

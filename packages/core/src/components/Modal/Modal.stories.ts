import type { Meta, StoryObj } from "@storybook/html-vite"
import { Schema } from "effect"
import type { HtmlBuilder } from "foldkit/html"
import * as Command from "foldkit/command"
import { defineMessageUnion } from "foldkit/message"
import { expect, userEvent, waitFor, within } from "storybook/test"
import { app, eventsView } from "../../stories/harness.ts"
import type { Ui } from "../../Ui.ts"
import * as Modal from "./Modal.ts"
import type { ModalProps } from "./Modal.ts"
import { present } from "../../stories/dom.ts"

const meta: Meta = { title: "Overlays/Modal", parameters: { layout: "fullscreen" } }

export default meta

const Model = Schema.Struct({ modal: Modal.Model, events: Schema.Array(Schema.String) })
type Model = typeof Model.Type

const Message = defineMessageUnion({ GotModal: { message: Modal.Message }, PressedOpen: {} })
type Message = typeof Message.Type

const settle = (model: Model, result: Modal.Result) => ({
  model: { modal: result.model, events: [...model.events, ...result.outMessages.map((out) => out._tag)] },
  commands: result.commands.map((command) => Command.mapMessage(command, (message) => Message.GotModal({ message })))
})

type Options = Omit<ModalProps<Message>, "model" | "toParentMessage" | "children">

const form = (h: HtmlBuilder<Message>, ui: Ui) => [
  ui.Text(h, { mb: "sm", children: ["Sign in to continue."] }),
  h.label([h.Style({ display: "block", marginBottom: "12px" })], ["Email ", h.input([h.AriaLabel("Email")])]),
  ui.Button(h, { children: ["Submit"] })
]

const modalStory = (options: Options, opened = false) =>
  app<Model, Message>({
    Model,
    init: () => ({ modal: Modal.init({ id: "auth", opened }), events: [] }),
    update: (model, message) =>
      Message.match(message, {
        GotModal: ({ message: inner }) => settle(model, Modal.update(model.modal, inner)),
        PressedOpen: () => settle(model, Modal.open(model.modal))
      }),
    view: (model, h, ui) => [
      ui.Button(h, { onClick: Message.PressedOpen(), children: ["Open modal"] }),
      ui.Modal(h, {
        model: model.modal,
        toParentMessage: (message) => Message.GotModal({ message }),
        ...options,
        children: form(h, ui)
      }),
      eventsView(h, model.events)
    ]
  })

const dialog = (name = "Authentication") => within(document.body).findByRole("dialog", { name })

const box = (element: Element | null | undefined) => present(element?.getBoundingClientRect())

export const Usage: StoryObj = {
  render: modalStory({ title: "Authentication" }, true),
  play: async () => {
    const content = await dialog()
    await expect(content).toHaveAttribute("aria-modal", "true")
    await expect(within(content).getByRole("button", { name: "Close" })).toBeVisible()
    await expect(box(content).width).toBe(440)
    await expect(content).toHaveAccessibleDescription(/Sign in to continue/)
    await expect(getComputedStyle(document.body).overflow).toBe("hidden")
  }
}

export const Clicking: StoryObj = {
  render: modalStory({ title: "Authentication", transitionProps: { duration: 50 } }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const opener = await canvas.findByRole("button", { name: "Open modal" })
    await userEvent.click(opener)
    const content = await dialog()
    await waitFor(() => expect(content.contains(document.activeElement)).toBe(true))
    await waitFor(() => expect(canvas.getByRole("status", { name: "Events" })).toHaveTextContent("EnteredTransition"))
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull())
    await expect(document.activeElement).toBe(opener)
    await expect(getComputedStyle(document.body).overflow).not.toBe("hidden")
    await userEvent.click(opener)
    await dialog()
    await userEvent.click(present(document.querySelector("[data-modal-overlay]")))
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull())
    await userEvent.click(opener)
    await userEvent.click(within(await dialog()).getByRole("button", { name: "Close" }))
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull())
    const logged = (canvas.getByRole("status", { name: "Events" }).textContent ?? "").split(", ")
    await expect(logged.filter((event) => event === "Opened")).toHaveLength(3)
    await expect(logged.filter((event) => event === "Closed")).toHaveLength(3)
    await expect(logged.filter((event) => event === "ExitedTransition")).toHaveLength(3)
  }
}

export const Centered: StoryObj = {
  render: modalStory(
    { title: "Centered", centered: true, size: "lg", radius: "xl", padding: "xl", shadow: "xs" },
    true
  ),
  play: async () => {
    const content = await dialog("Centered")
    const middle = box(content).top + box(content).height / 2
    await expect(middle).toBeCloseTo(window.innerHeight / 2, 0)
    await expect(box(content).width).toBe(620)
    await expect(getComputedStyle(content).borderTopLeftRadius).toBe("32px")
    await expect(
      getComputedStyle(present(within(content).getByText("Sign in to continue.").parentElement)).paddingLeft
    ).toBe("32px")
  }
}

export const FullScreen: StoryObj = {
  render: modalStory(
    { title: "Full screen", fullScreen: true, transitionProps: { transition: "fade", duration: 0 } },
    true
  ),
  play: async () => {
    const content = await dialog("Full screen")
    await expect(box(content).width).toBe(window.innerWidth)
    await expect(box(content).height).toBe(window.innerHeight)
    await expect(content.closest("[data-full-screen]")).not.toBeNull()
    await expect(getComputedStyle(content).borderTopLeftRadius).toBe("0px")
  }
}

export const Options: StoryObj = {
  render: modalStory(
    {
      size: 300,
      xOffset: 10,
      yOffset: "40px",
      zIndex: 500,
      withCloseButton: false,
      withinPortal: false,
      lockScroll: false,
      closeOnEscape: false,
      closeOnClickOutside: false,
      trapFocus: false,
      returnFocus: false,
      overlayProps: { backgroundOpacity: 0.3, blur: 2 },
      closeButtonProps: { size: "lg" }
    },
    true
  ),
  play: async ({ canvasElement }) => {
    const content = await within(canvasElement).findByRole("dialog")
    await expect(box(content).width).toBe(300)
    await expect(box(content).top).toBe(40)
    await expect(within(content).queryByRole("button", { name: "Close" })).toBeNull()
    await waitFor(() => expect(getComputedStyle(document.body).overflow).not.toBe("hidden"))
    await userEvent.keyboard("{Escape}")
    await userEvent.click(present(canvasElement.querySelector("[data-modal-overlay]")))
    await expect(within(canvasElement).getByRole("dialog")).toBeVisible()
    await expect(getComputedStyle(present(canvasElement.querySelector("[data-modal-overlay]"))).backdropFilter).toBe(
      "blur(2px)"
    )
  }
}

export const KeptMounted: StoryObj = {
  render: modalStory({ title: "Kept", keepMounted: true, withOverlay: false, size: "15rem" }),
  play: async ({ canvasElement }) => {
    const hidden = await within(document.body).findByRole("dialog", { hidden: true })
    await expect(hidden).toHaveTextContent("Kept")
    await expect(getComputedStyle(hidden).display).toBe("none")
    await expect(document.querySelector("[data-modal-overlay]")).toBeNull()
    await userEvent.keyboard("{Escape}")
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Open modal" }))
    await waitFor(() => expect(getComputedStyle(hidden).display).not.toBe("none"))
    await expect(box(hidden).width).toBe(240)
  }
}

import { describe, expect, it } from "@effect/vitest"
import { Option } from "effect"
import {
  closeAllModals,
  gotModal,
  closeModal,
  current,
  init,
  Message,
  openConfirmModal,
  openContextModal,
  openModal,
  OutMessage,
  update,
  updateModal
} from "./model.ts"
import type { Model } from "./model.ts"

const empty = init({ id: "modals" })

const open = (model: Model, message: Message) => update(model, message).model

const generation = (model: Model, modalId: string) =>
  Number(Reflect.get(Object(model.entries.find((entry) => entry.id === modalId)?.modal), "transitionGeneration"))

const step = (model: Model, modalId: string, tag: "CompletedWaitForPaint" | "EndedAnimation") =>
  update(
    model,
    Message.GotModal({
      modalId,
      message: { _tag: "GotTransition", message: { _tag: tag, generation: generation(model, modalId) } }
    })
  )

const settle = (model: Model, modalId: string) =>
  step(step(model, modalId, "CompletedWaitForPaint").model, modalId, "EndedAnimation")

describe("modals manager state, as Mantine's modals reducer", () => {
  it("opens modals with given or counted ids, ignoring a repeated id", () => {
    const first = update(empty, openModal("terms", { settings: { title: "Terms" } }))
    expect(first.outMessages).toEqual([OutMessage.ModalOpened({ modalId: "modals-0" })])
    expect(first.model.entries[0]).toMatchObject({
      id: "modals-0",
      kind: "content",
      key: "terms",
      settings: { title: "Terms" }
    })
    expect(first.model.entries[0]?.modal.id).toBe("modals-0")
    const second = open(first.model, openContextModal("demo", { modalId: "ctx", innerProps: { step: 1 } }))
    expect(Option.map(current(second), (entry) => entry.id)).toEqual(Option.some("ctx"))
    expect(update(second, openContextModal("demo", { modalId: "ctx" })).model).toBe(second)
    expect(open(second, openConfirmModal({ confirm: { body: "Sure?" } })).entries.at(-1)).toMatchObject({
      id: "modals-2",
      kind: "confirm",
      confirm: { body: "Sure?" }
    })
    expect(
      open(empty, openConfirmModal({ modalId: "c", key: "body", settings: { centered: true } })).entries[0]
    ).toMatchObject({ key: "body" })
    expect(current(empty)).toEqual(Option.none())
    expect(open(empty, openModal("plain")).entries[0]).toMatchObject({ id: "modals-0", settings: {} })
    expect(open(empty, openConfirmModal()).entries[0]).toMatchObject({ kind: "confirm", key: "" })
    expect(open(empty, openContextModal("demo")).entries[0]).toMatchObject({ kind: "context", innerProps: {} })
    expect(update(open(empty, openModal("plain")), closeAllModals()).outMessages).toEqual([
      OutMessage.ModalClosed({ modalId: "modals-0" })
    ])
  })

  it("closes a modal, reporting a cancelled confirm", () => {
    const model = open(open(empty, openModal("a", { modalId: "a" })), openConfirmModal({ modalId: "c" }))
    expect(update(model, closeModal("a")).outMessages).toEqual([OutMessage.ModalClosed({ modalId: "a" })])
    expect(update(model, closeModal("c", true)).outMessages).toEqual([
      OutMessage.ModalCancelled({ modalId: "c" }),
      OutMessage.ModalClosed({ modalId: "c" })
    ])
    expect(update(model, closeModal("missing")).model).toBe(model)
    const all = update(model, closeAllModals(true))
    expect(all.outMessages).toEqual([
      OutMessage.ModalCancelled({ modalId: "c" }),
      OutMessage.ModalClosed({ modalId: "c" }),
      OutMessage.ModalClosed({ modalId: "a" })
    ])
  })

  it("answers confirm modals, closing them unless told not to", () => {
    const model = open(
      open(empty, openConfirmModal({ modalId: "c" })),
      openConfirmModal({ modalId: "k", confirm: { closeOnConfirm: false, closeOnCancel: false } })
    )
    expect(update(model, Message.Confirmed({ modalId: "c" })).outMessages).toEqual([
      OutMessage.ModalConfirmed({ modalId: "c" }),
      OutMessage.ModalClosed({ modalId: "c" })
    ])
    expect(update(model, Message.Cancelled({ modalId: "c" })).outMessages).toEqual([
      OutMessage.ModalCancelled({ modalId: "c" }),
      OutMessage.ModalClosed({ modalId: "c" })
    ])
    expect(update(model, Message.Confirmed({ modalId: "k" })).outMessages).toEqual([
      OutMessage.ModalConfirmed({ modalId: "k" })
    ])
    expect(update(model, Message.Cancelled({ modalId: "k" })).outMessages).toEqual([
      OutMessage.ModalCancelled({ modalId: "k" })
    ])
    expect(update(model, Message.Confirmed({ modalId: "missing" })).outMessages).toEqual([])
  })

  it("updates a modal's settings and inner props", () => {
    const model = open(
      empty,
      openContextModal("demo", { modalId: "x", innerProps: { step: 1, name: "a" }, settings: { title: "One" } })
    )
    const updated = update(model, updateModal("x", { settings: { title: "Two" }, innerProps: { step: 2 } })).model
    expect(updated.entries[0]).toMatchObject({ settings: { title: "Two" }, innerProps: { step: 2, name: "a" } })
    expect(update(model, updateModal("x", {})).model.entries[0]).toMatchObject({ settings: { title: "One" } })
    expect(update(model, updateModal("missing", {})).model).toBe(model)
  })

  it("follows each modal's transition and removes it once it has gone", () => {
    const model = open(empty, openModal("a", { modalId: "a" }))
    const shown = settle(model, "a")
    expect(shown.outMessages).toEqual([])
    expect(shown.model.entries).toHaveLength(1)
    const closed = update(shown.model, closeModal("a")).model
    const requested = update(shown.model, Message.GotModal({ modalId: "a", message: { _tag: "RequestedClose" } }))
    expect(requested.outMessages).toEqual([OutMessage.ModalClosed({ modalId: "a" })])
    expect(settle(closed, "a").model.entries).toEqual([])
    expect(gotModal("a")({ _tag: "RequestedClose" })).toEqual(
      Message.GotModal({ modalId: "a", message: { _tag: "RequestedClose" } })
    )
    expect(update(model, Message.GotModal({ modalId: "missing", message: { _tag: "RequestedClose" } })).model).toBe(
      model
    )
  })
})

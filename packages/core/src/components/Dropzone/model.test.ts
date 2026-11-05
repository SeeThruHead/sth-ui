import { describe, expect, it } from "@effect/vitest"
import { choseFiles, init, Message, openDialog, OutMessage, update } from "./model.ts"
import type { DropzoneContext } from "./model.ts"
import { DialogMessage } from "./dialog.ts"
import { invalidType } from "./validate.ts"

const empty = init({ id: "drop" })

const png = new File(["x"], "photo.png", { type: "image/png" })

const pdf = new File(["x"], "doc.pdf", { type: "application/pdf" })

const images: DropzoneContext = { accept: ["image/*"] }

describe("dropzone state, as react-dropzone", () => {
  it("shows whether dragged files would be accepted", () => {
    expect(update(empty, Message.DragEntered({ types: ["image/png"] }), images).model.status).toBe("accept")
    expect(update(empty, Message.DragEntered({ types: ["application/pdf"] }), images).model.status).toBe("reject")
    expect(
      update(empty, Message.DragEntered({ types: ["image/png"] }), {
        ...images,
        validator: () => ({ code: "x", message: "x" })
      }).model.status
    ).toBe("accept")
    const entered = update(empty, Message.DragEntered({ types: ["image/png"] }), images).model
    expect(update(entered, Message.DragLeft(), images).model.status).toBe("idle")
    expect(update(empty, Message.DragEntered({ types: ["image/png"] }), { disabled: true }).model).toBe(empty)
  })

  it("reports dropped files sorted into accepted and rejected", () => {
    const both = update(empty, Message.Dropped({ files: [png, pdf] }), images)
    const rejection = { file: pdf, errors: [invalidType(["image/*"])] }
    expect(both.outMessages).toEqual([
      OutMessage.DroppedAny({ files: [png], rejections: [rejection] }),
      OutMessage.Dropped({ files: [png] }),
      OutMessage.Rejected({ rejections: [rejection] })
    ])
    expect(update(empty, Message.Dropped({ files: [png] }), images).outMessages).toHaveLength(2)
    expect(update(empty, Message.Dropped({ files: [pdf] }), images).outMessages.map((out) => out._tag)).toEqual([
      "DroppedAny",
      "Rejected"
    ])
    expect(update(empty, Message.Dropped({ files: [png] }), { loading: true })).toMatchObject({ outMessages: [] })
  })

  it("opens the file dialog and handles a choice or a cancel", () => {
    const opened = update(empty, openDialog(), images)
    expect(opened.outMessages).toEqual([OutMessage.FileDialogOpened()])
    expect(opened.commands.map((command) => command.name)).toEqual(["DropzoneOpenDialog"])
    expect(update(empty, openDialog(), { multiple: false }).commands).toHaveLength(1)
    expect(update(empty, openDialog(), { disabled: true }).commands).toEqual([])
    expect(update(empty, Message.ChoseFiles({ files: [] })).outMessages).toEqual([OutMessage.FileDialogCancelled()])
    expect(update(empty, Message.ChoseFiles({ files: [png] })).outMessages).toEqual([
      OutMessage.DroppedAny({ files: [png], rejections: [] }),
      OutMessage.Dropped({ files: [png] })
    ])
    expect(choseFiles(DialogMessage.Chose({ files: [png] }))).toEqual(Message.ChoseFiles({ files: [png] }))
  })

  it("follows files dragged over the window", () => {
    expect(update(empty, Message.WindowDragChanged({ dragging: true })).model.windowDrag).toBe(true)
  })
})

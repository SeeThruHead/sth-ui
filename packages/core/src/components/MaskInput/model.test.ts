import { describe, expect, it } from "@effect/vitest"
import { init, Message, OutMessage, update } from "./model.ts"

describe("MaskInput model", () => {
  it("keeps the values and reports changes the mask asked to report", () => {
    const quiet = update(
      init({ id: "phone" }),
      Message.Changed({ raw: "1", masked: "(1", complete: false, notify: false })
    )
    expect(quiet.model.masked).toBe("(1")
    expect(quiet.outMessages).toEqual([])
    const told = update(quiet.model, Message.Changed({ raw: "12", masked: "(12", complete: false, notify: true }))
    expect(told.outMessages).toEqual([OutMessage.ChangedRaw({ raw: "12", masked: "(12" })])
  })

  it("reports completion and resets with a new generation", () => {
    const model = init({ id: "phone" })
    expect(update(model, Message.Completed({ raw: "1", masked: "1" })).outMessages).toEqual([
      OutMessage.Completed({ raw: "1", masked: "1" })
    ])
    const reset = update({ ...model, raw: "1", masked: "1" }, Message.Reset())
    expect(reset.model).toEqual({ ...model, generation: 1 })
    expect(reset.outMessages).toEqual([OutMessage.ChangedRaw({ raw: "", masked: "" })])
  })
})

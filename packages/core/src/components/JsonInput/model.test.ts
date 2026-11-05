import { describe, expect, it } from "@effect/vitest"
import { init, Message, OutMessage, update, validateJson } from "./model.ts"

const strict = (text: string) => JSON.parse(text)

describe("JsonInput validation", () => {
  it("accepts empty and valid JSON, rejects the rest", () => {
    expect(validateJson("  ", strict)).toBe(true)
    expect(validateJson('{"a":1}', strict)).toBe(true)
    expect(validateJson("{a:1}", strict)).toBe(false)
    expect(init().valid).toBe(true)
    expect(init({ value: "{" }).valid).toBe(false)
    expect(init({ value: "nope", deserialize: () => "always" }).valid).toBe(true)
  })
})

describe("JsonInput update", () => {
  const model = init()

  it("passes typing through and clears the error on focus", () => {
    expect(update(model, Message.Typed({ value: "{" }), { value: "" }).outMessage).toEqual(
      OutMessage.Changed({ value: "{" })
    )
    expect(update({ valid: false }, Message.Focused(), { value: "{" }).model.valid).toBe(true)
  })

  it("validates and formats on blur like Mantine", () => {
    expect(update(model, Message.Blurred(), { value: "{" })).toEqual({ model: { valid: false } })
    expect(update(model, Message.Blurred(), { value: '{"a":1}' })).toEqual({ model: { valid: true } })
    expect(update(model, Message.Blurred(), { value: '{"a":1}', formatOnBlur: true }).outMessage).toEqual(
      OutMessage.Changed({ value: '{\n  "a": 1\n}' })
    )
    expect(
      update(model, Message.Blurred(), { value: '{"a":1}', formatOnBlur: true, indentSpaces: 4 }).outMessage
    ).toEqual(OutMessage.Changed({ value: '{\n    "a": 1\n}' }))
    expect(
      update(model, Message.Blurred(), {
        value: "x",
        formatOnBlur: true,
        deserialize: () => ["custom"],
        serialize: (value) => `custom ${String(value)}`
      }).outMessage
    ).toEqual(OutMessage.Changed({ value: "custom custom" }))
    expect(update(model, Message.Blurred(), { value: '{"a":1}', formatOnBlur: true, readOnly: true })).toEqual({
      model: { valid: true }
    })
    expect(update(model, Message.Blurred(), { value: "{", formatOnBlur: true })).toEqual({ model: { valid: false } })
    expect(update(model, Message.Blurred(), { value: "  ", formatOnBlur: true })).toEqual({ model: { valid: true } })
  })
})

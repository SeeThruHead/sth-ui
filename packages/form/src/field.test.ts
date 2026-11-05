import { describe, expect, it } from "@effect/vitest"
import { Effect, Option } from "effect"
import { fieldProps, init, isDirty, Message, OutMessage, setValue, textFieldProps, update } from "./field.ts"
import type { FieldContext } from "./field.ts"
import { isEmail } from "./validators.ts"

const empty = init({ initialValue: "" })

const context: FieldContext = { validate: (value) => isEmail("Invalid email")(value, value, "") }

describe("field state, as useField", () => {
  it("starts from its config", () => {
    expect(init({ initialValue: 1, initialError: "x", initialTouched: true })).toMatchObject({
      error: Option.some("x"),
      touched: true
    })
    expect(empty).toMatchObject({ error: Option.none(), touched: false })
  })

  it("changes the value, clearing the error, and validates when asked", () => {
    const errored = { ...empty, error: Option.some<string | true>("Invalid email") }
    const result = update(errored, setValue("a@b"), context)
    expect(result.model).toMatchObject({ value: "a@b", error: Option.none() })
    expect(result.outMessages).toEqual([OutMessage.ValueChanged({ value: "a@b" })])
    expect(update(errored, setValue("a@b"), { ...context, clearErrorOnChange: false }).model.error).toEqual(
      errored.error
    )
    expect(update(empty, setValue(""), context).model).toBe(empty)
    expect(update(empty, setValue("x"), { ...context, validateOnChange: true }).model.error).toEqual(
      Option.some("Invalid email")
    )
    expect(isDirty(result.model)).toBe(true)
    expect(isDirty(empty)).toBe(false)
  })

  it("touches on focus and validates on blur", () => {
    expect(update(empty, Message.Focused()).model.touched).toBe(true)
    expect(update(empty, Message.Blurred(), { ...context, validateOnBlur: true }).model.error).toEqual(
      Option.some("Invalid email")
    )
    expect(update(empty, Message.Blurred(), context).model).toBe(empty)
    expect(update(empty, Message.RequestedValidation()).model.error).toEqual(Option.none())
  })

  it.effect("runs async validation and keeps the latest", () =>
    Effect.gen(function* () {
      const started = update(empty, Message.RequestedValidation(), { validate: () => Effect.succeed("Taken") })
      expect(started.model.validating).toBe(true)
      const command = started.commands[0]
      const message = yield* command === undefined ? Effect.die("none") : command.effect
      expect(update(started.model, message).model).toMatchObject({ error: Option.some("Taken"), validating: false })
      expect(update(started.model, Message.Validated({ generation: 9, error: Option.none() })).model).toBe(
        started.model
      )
    })
  )

  it("sets errors, resets and wires inputs", () => {
    const changed = update({ ...empty, touched: true }, setValue("x")).model
    expect(update(changed, Message.SetError({ error: Option.some(true) })).model.error).toEqual(Option.some(true))
    const reset = update({ ...changed, error: Option.some("bad") }, Message.Reset(), {
      ...context,
      validateOnChange: true
    })
    expect(reset.model).toMatchObject({ value: "", error: Option.none(), touched: false })
    expect(update(changed, Message.ResetTouched()).model.touched).toBe(false)
    const props = fieldProps({ ...changed, error: Option.some("bad") }, (message) => message)
    expect(props).toMatchObject({ value: "x", error: "bad", onFocus: Message.Focused(), onBlur: Message.Blurred() })
    expect(props.onChange("y")).toEqual(Message.Changed({ value: "y" }))
    expect(fieldProps(changed, (message) => message, { withError: false, withFocus: false })).toEqual({
      value: "x",
      onChange: expect.any(Function)
    })
    const text = textFieldProps(changed, (message) => message)
    expect(text.value).toBe("x")
    expect(text.onInput("z")).toEqual(Message.Changed({ value: "z" }))
    expect(textFieldProps(init({ initialValue: 3 }), (message) => message).value).toBe("")
  })
})

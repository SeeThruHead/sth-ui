import { describe, expect, it } from "@effect/vitest"
import { Effect, Fiber, Option } from "effect"
import { TestClock } from "effect/testing"
import type * as Command from "foldkit/command"
import {
  errorOf,
  getValue,
  getValues,
  init,
  insertListItem,
  isDirty,
  isTouched,
  isValid,
  isValidating,
  Message,
  OutMessage,
  removeListItem,
  reorderListItem,
  replaceListItem,
  reset,
  setFieldValue,
  setValues,
  submit,
  update,
  validate,
  validateFieldMessage
} from "./form.ts"
import type { FormContext, Model } from "./form.ts"
import { isEmail, isNotEmpty } from "./validators.ts"

const initialValues = { email: "", name: "", fruits: [{ name: "Apple" }, { name: "" }] }

const context: FormContext = {
  validate: {
    email: isEmail("Invalid email"),
    name: isNotEmpty("Required"),
    fruits: { name: isNotEmpty("Fruit name") }
  }
}

const empty = init({ name: "user", initialValues })

const step = (model: Model, message: Message, ctx: FormContext = context) => update(model, message, ctx).model

const run = (command: Command.Command<Message> | undefined) =>
  command === undefined ? Effect.die("no command") : command.effect

describe("form state, as useForm", () => {
  it("starts from its config", () => {
    expect(init()).toMatchObject({ name: "", values: {}, initialized: false })
    expect(init({ initialErrors: { a: "x" }, initialTouched: { a: true }, initialDirty: { a: true } })).toMatchObject({
      errors: { a: "x" },
      touched: { a: true },
      dirty: { a: true }
    })
    expect(empty.initialized).toBe(true)
  })

  it("sets a field, marking it dirty and touched and clearing its error", () => {
    const withError = { ...empty, errors: { name: "Required", email: "Invalid email" } }
    const result = update(withError, setFieldValue("name", "Ann"), context)
    expect(getValue(result.model, "name")).toBe("Ann")
    expect(result.model.errors).toEqual({ email: "Invalid email" })
    expect(isDirty(result.model, "name")).toBe(true)
    expect(isTouched(result.model, "name")).toBe(true)
    expect(result.outMessages).toEqual([
      OutMessage.ValuesChanged({ values: result.model.values, previous: initialValues })
    ])
    expect(isDirty(step(result.model, setFieldValue("name", "")), "name")).toBe(false)
    expect(
      step(withError, setFieldValue("name", "Ann"), { ...context, clearInputErrorOnChange: false }).errors
    ).toEqual(withError.errors)
    expect(isTouched(step(empty, setFieldValue("name", "Ann"), { touchTrigger: "focus" }), "name")).toBe(false)
  })

  it("validates on change and blur when asked", () => {
    const onChange = { ...context, validateInputOnChange: ["email"] }
    expect(step(empty, setFieldValue("email", "nope"), onChange).errors).toEqual({ email: "Invalid email" })
    expect(step(empty, setFieldValue("name", ""), onChange).errors).toEqual({})
    expect(
      step(empty, Message.BlurredField({ path: "name" }), { ...context, validateInputOnBlur: true }).errors
    ).toEqual({ name: "Required" })
    expect(step(empty, Message.BlurredField({ path: "name" })).errors).toEqual({})
    expect(isTouched(step(empty, Message.FocusedField({ path: "email" })))).toBe(true)
  })

  it.effect("debounces validation and drops stale results", () =>
    Effect.gen(function* () {
      const debounced = update(empty, setFieldValue("email", "x"), {
        ...context,
        validateInputOnChange: true,
        validateDebounce: 200
      })
      expect(debounced.commands.map((command) => command.name)).toEqual(["FormDebounce"])
      const generation = debounced.model.fieldGenerations["email"] ?? 0
      expect(step(debounced.model, Message.ElapsedDebounce({ path: "email", generation: generation + 5 }))).toBe(
        debounced.model
      )
      expect(step(debounced.model, Message.ElapsedDebounce({ path: "email", generation })).errors).toEqual({
        email: "Invalid email"
      })
      const fiber = yield* Effect.forkChild(run(debounced.commands[0]))
      yield* TestClock.adjust("200 millis")
      const elapsed = yield* Fiber.join(fiber)
      expect(elapsed).toEqual(Message.ElapsedDebounce({ path: "email", generation }))
    })
  )

  it.effect("runs async field rules and keeps the latest result", () =>
    Effect.gen(function* () {
      const asyncContext: FormContext = {
        validate: { name: (value) => Effect.succeed(value === "taken" ? "Taken" : null) }
      }
      const started = update(
        step(empty, setFieldValue("name", "taken"), asyncContext),
        validateFieldMessage("name"),
        asyncContext
      )
      expect(isValidating(started.model, "name")).toBe(true)
      expect(isValidating(started.model)).toBe(true)
      const message = yield* run(started.commands[0])
      const done = step(started.model, message, asyncContext)
      expect(done.errors).toEqual({ name: "Taken" })
      expect(isValidating(done, "name")).toBe(false)
      expect(
        step(
          started.model,
          Message.ValidatedField({ path: "name", generation: 99, error: Option.none() }),
          asyncContext
        )
      ).toBe(started.model)
      const cleared = step(
        { ...started.model, errors: { name: "Old" } },
        Message.ValidatedField({
          path: "name",
          generation: started.model.fieldGenerations["name"] ?? 0,
          error: Option.none()
        }),
        asyncContext
      )
      expect(cleared.errors).toEqual({})
    })
  )

  it("validates the whole form and single fields", () => {
    expect(step(empty, validate()).errors).toEqual({
      email: "Invalid email",
      name: "Required",
      "fruits.1.name": "Fruit name"
    })
    expect(step(empty, validateFieldMessage("fruits.1.name")).errors).toEqual({ "fruits.1.name": "Fruit name" })
    expect(isValid(empty, context)).toBe(false)
    expect(isValid(empty, context, "fruits.0.name")).toBe(true)
    expect(isValid(empty)).toBe(true)
    expect(errorOf(step(empty, validate()), "name")).toEqual(Option.some("Required"))
  })

  it.effect("submits valid values, transformed, or reports the errors", () =>
    Effect.gen(function* () {
      expect(update(empty, submit(), context).outMessages).toEqual([
        OutMessage.SubmitFailed({ errors: { email: "Invalid email", name: "Required", "fruits.1.name": "Fruit name" } })
      ])
      const filled = step(
        step(step(empty, setFieldValue("email", "a@b.co")), setFieldValue("name", "Ann")),
        setFieldValue("fruits.1.name", "Pear")
      )
      expect(
        update(filled, submit(), { ...context, transformValues: (values) => ({ wrapped: values }) }).outMessages
      ).toEqual([OutMessage.SubmitSucceeded({ values: { wrapped: filled.values } })])
      expect(update(filled, submit(), {}).outMessages).toEqual([OutMessage.SubmitSucceeded({ values: filled.values })])
      const asyncContext: FormContext = {
        validate: { name: () => Effect.succeed("Server says no"), email: isEmail("Invalid email") }
      }
      const pending = update(filled, submit(), asyncContext)
      expect(pending.model).toMatchObject({ formValidating: true, submitPending: true })
      const message = yield* run(pending.commands[0])
      expect(update(pending.model, message, asyncContext).outMessages).toEqual([
        OutMessage.SubmitFailed({ errors: { name: "Server says no" } })
      ])
      const checking = update(filled, validate(), asyncContext)
      const checked = yield* run(checking.commands[0])
      expect(step(checking.model, checked, asyncContext)).toMatchObject({
        errors: { name: "Server says no" },
        formValidating: false
      })
      expect(step(checking.model, Message.ValidatedForm({ generation: 99, errors: {} }), asyncContext)).toBe(
        checking.model
      )
      expect(step(filled, Message.SetSubmitting({ submitting: true })).submitting).toBe(true)
    })
  )

  it("sets, initializes, resets and tracks values", () => {
    const set = update(empty, setValues({ name: "Bo" }), context)
    expect(getValues(set.model)).toEqual({ ...initialValues, name: "Bo" })
    expect(isDirty(set.model, "name")).toBe(true)
    expect(
      step({ ...empty, errors: { a: "x" } }, setValues({ name: "Bo" }), { clearInputErrorOnChange: false }).errors
    ).toEqual({ a: "x" })
    const fresh = init()
    const initialized = step(fresh, Message.Initialized({ values: { a: 1 } }))
    expect(initialized).toMatchObject({ values: { a: 1 }, snapshot: { a: 1 }, initialized: true })
    expect(step(initialized, Message.Initialized({ values: { a: 2 } }))).toBe(initialized)
    expect(step(set.model, Message.SetInitialValues({ values: { a: 1 } })).snapshot).toEqual({ a: 1 })
    const resetResult = update({ ...set.model, errors: { name: "x" }, touched: { name: true } }, reset(), context)
    expect(resetResult.model).toMatchObject({ values: initialValues, errors: {}, touched: {}, dirty: {} })
    expect(resetResult.outMessages[0]).toEqual(OutMessage.WasReset())
    const fieldReset = step({ ...set.model, errors: { name: "x" } }, Message.ResetField({ path: "name" }))
    expect(fieldReset).toMatchObject({ values: initialValues, errors: {} })
    expect(update(empty, reset()).outMessages[0]).toEqual(OutMessage.WasReset())
    expect(isDirty(empty)).toBe(false)
    expect(isDirty(set.model)).toBe(true)
    expect(isDirty({ ...set.model, dirty: {} })).toBe(true)
    expect(isDirty({ ...empty, dirty: { name: false } })).toBe(false)
    expect(isDirty(empty, "email")).toBe(false)
    expect(step(set.model, Message.ResetDirty({ values: Option.none() }))).toMatchObject({
      dirty: {},
      snapshot: set.model.values
    })
    expect(step(set.model, Message.ResetDirty({ values: Option.some({ email: "z" }) })).snapshot).toEqual({
      ...Object(set.model.values),
      email: "z"
    })
  })

  it("sets errors, touched and dirty directly", () => {
    expect(step(empty, Message.SetErrors({ errors: { a: "x" } })).errors).toEqual({ a: "x" })
    expect(step(empty, Message.SetFieldError({ path: "a", error: true })).errors).toEqual({ a: true })
    expect(step({ ...empty, errors: { a: "x" } }, Message.ClearedErrors()).errors).toEqual({})
    expect(step({ ...empty, errors: { a: "x", b: "y" } }, Message.ClearedFieldError({ path: "a" })).errors).toEqual({
      b: "y"
    })
    expect(step(empty, Message.SetTouched({ touched: { a: true } })).touched).toEqual({ a: true })
    expect(step(empty, Message.SetDirty({ dirty: { a: true } })).dirty).toEqual({ a: true })
    expect(step({ ...empty, touched: { a: true } }, Message.ResetTouched()).touched).toEqual({})
  })

  it("inserts, removes, reorders and replaces list items with their state", () => {
    const errored = { ...empty, errors: { "fruits.1.name": "Fruit name" }, touched: { "fruits.1.name": true } }
    const inserted = step(errored, insertListItem("fruits", { name: "Kiwi" }, 0))
    expect(getValue(inserted, "fruits")).toEqual([{ name: "Kiwi" }, { name: "Apple" }, { name: "" }])
    expect(inserted.errors).toEqual({ "fruits.2.name": "Fruit name" })
    expect(step(errored, insertListItem("fruits", { name: "Kiwi" })).errors).toEqual(errored.errors)
    const removed = step(errored, removeListItem("fruits", 0))
    expect(removed).toMatchObject({ errors: { "fruits.0.name": "Fruit name" }, touched: { "fruits.0.name": true } })
    const reordered = step(errored, reorderListItem("fruits", { from: 1, to: 0 }))
    expect(getValue(reordered, "fruits.0.name")).toBe("")
    expect(reordered.errors).toEqual({ "fruits.0.name": "Fruit name" })
    expect(getValue(step(errored, replaceListItem("fruits", 0, { name: "Fig" })), "fruits.0.name")).toBe("Fig")
  })
})

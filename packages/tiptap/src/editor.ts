import { Editor } from "@tiptap/core"
import { Option, Predicate, Schema } from "effect"
import { controlNames, controls } from "./controls.ts"
import type { Call, ControlName, ControlSpec } from "./controls.ts"

export const Snapshot = Schema.Struct({
  html: Schema.String,
  empty: Schema.Boolean,
  focused: Schema.Boolean,
  active: Schema.Array(Schema.String),
  disabled: Schema.Array(Schema.String)
})
export type Snapshot = typeof Snapshot.Type

export const emptySnapshot: Snapshot = { html: "", empty: true, focused: false, active: [], disabled: [] }

export const contentId = (id: string): string => `${id}-content`

const invoke = (target: unknown, call: Call): unknown => {
  const method = Predicate.isObject(target) ? Reflect.get(target, call.name) : undefined

  return Predicate.isFunction(method) ? Reflect.apply(method, target, call.args ?? []) : undefined
}

const isEditor = (value: unknown): value is Editor => value instanceof Editor

const attached = (element: Element): Option.Option<Editor> =>
  Option.liftPredicate(Reflect.get(element, "editor"), isEditor)

export const editorIn = (root: Element): Option.Option<Editor> =>
  Option.flatMap(Option.fromNullishOr(root.querySelector(".ProseMirror")), attached)

export const editorOf = (id: string): Option.Option<Editor> =>
  Option.flatMap(Option.fromNullishOr(document.getElementById(contentId(id))), editorIn)

const isActive = (editor: Editor, spec: ControlSpec): boolean =>
  spec.active !== undefined && editor.isActive(spec.active.name, spec.active.attributes ?? {})

const supported = (editor: Editor, spec: ControlSpec): boolean =>
  spec.requires === undefined || Object.hasOwn(editor.schema.nodes, spec.requires)

const isDisabled = (editor: Editor, spec: ControlSpec): boolean => {
  if (!supported(editor, spec)) return true

  return spec.checksCan === true && invoke(invoke(editor, { name: "can" }), spec.operation) !== true
}

export const snapshotOf = (editor: Editor): Snapshot => ({
  html: editor.getHTML(),
  empty: editor.isEmpty,
  focused: editor.isFocused,
  active: controlNames.filter((name) => isActive(editor, controls[name])),
  disabled: controlNames.filter((name) => isDisabled(editor, controls[name]))
})

export const runCall = (editor: Editor, call: Call): boolean =>
  invoke(invoke(invoke(invoke(editor, { name: "chain" }), { name: "focus" }), call), { name: "run" }) === true

export const runControl = (editor: Editor, name: ControlName): boolean =>
  supported(editor, controls[name]) && runCall(editor, controls[name].operation)

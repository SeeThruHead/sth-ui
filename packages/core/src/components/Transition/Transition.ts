import * as Animation from "@foldkit/ui/animation"
import { Option, Predicate } from "effect"
import * as Command from "foldkit/command"
import type { Attribute, Html, HtmlBuilder } from "foldkit/html"
import { defineMessageUnion } from "foldkit/message"
import type { Child } from "../../content.ts"
import { setStyle, sx } from "../../styles/StylesApi.ts"
import type { Sx } from "../../styles/StylesApi.ts"
import { transitions } from "./presets.ts"
import type { TransitionName, TransitionStyles } from "./presets.ts"

export type { TransitionName, TransitionStyles } from "./presets.ts"

export { transitions } from "./presets.ts"

export const Model = Animation.Model
export type Model = Animation.Model

export const Message = Animation.Message
export type Message = Animation.Message

export const OutMessage = defineMessageUnion({ Entering: {}, Entered: {}, Exiting: {}, Exited: {} })
export type OutMessage = typeof OutMessage.Type

export const init = (config: { readonly id: string; readonly mounted: boolean }): Model =>
  Animation.init({ id: config.id, isShowing: config.mounted })

export type Result = {
  readonly model: Model
  readonly commands: ReadonlyArray<Command.Command<Message>>
  readonly outMessages: ReadonlyArray<OutMessage>
}

const leaving = (model: Model): boolean =>
  model.transitionState === "LeaveStart" || model.transitionState === "LeaveAnimating"

const lifecycle = (before: Model, after: Model, exited: boolean): ReadonlyArray<OutMessage> => {
  if (exited) return [OutMessage.Exited()]
  if (!before.isShowing && after.isShowing) return [OutMessage.Entering()]
  if (before.isShowing && !after.isShowing) return [OutMessage.Exiting()]

  return before.transitionState === "EnterAnimating" && after.transitionState === "Idle" ? [OutMessage.Entered()] : []
}

export const update = (model: Model, message: Message): Result => {
  const result: ReturnType<typeof Animation.update> = Animation.update(model, message)
  const out = Option.fromNullishOr(result.outMessage)
  const leave = Option.exists(out, (fact) => fact._tag === "StartedLeaveAnimating")
  const exited = Option.exists(out, (fact) => fact._tag === "TransitionedOut")

  return {
    model: result.model,
    commands: [...(result.commands ?? []), ...(leave ? [Animation.defaultLeaveCommand(result.model)] : [])],
    outMessages: lifecycle(model, result.model, exited)
  }
}

export const mounted = (model: Model, mount: boolean): Result =>
  update(model, mount ? Animation.Message.Showed() : Animation.Message.Hid())

export const liftCommands = <M>(commands: ReadonlyArray<Command.Command<Message>>, f: (message: Message) => M) =>
  commands.map((command) => Command.mapMessage(command, f))

export type TransitionOptions = {
  readonly transition?: TransitionName | TransitionStyles
  readonly duration?: number
  readonly exitDuration?: number
  readonly timingFunction?: string
  readonly enterDelay?: number
  readonly exitDelay?: number
  readonly keepMounted?: boolean
}

export type TransitionProps = TransitionOptions & {
  readonly model: Model
  readonly children: ReadonlyArray<Child>
}

const closed = (model: Model): boolean =>
  model.transitionState === "EnterStart" || model.transitionState === "LeaveAnimating"

const presetOf = (transition: TransitionOptions["transition"]): TransitionStyles =>
  Predicate.isObject(transition) ? transition : transitions[transition ?? "fade"]

export const isVisible = (model: Model): boolean => model.isShowing || leaving(model)

export const transitionStyle = (model: Model, options: TransitionOptions): Sx => {
  if (!isVisible(model)) return setStyle(["display", "none"])
  const preset = presetOf(options.transition)
  const exiting = leaving(model)
  const duration = exiting ? (options.exitDuration ?? options.duration ?? 250) : (options.duration ?? 250)
  const delay = exiting ? options.exitDelay : options.enterDelay

  return setStyle(
    ["transitionProperty", preset.transitionProperty],
    ["transitionDuration", `${duration}ms`],
    ["transitionTimingFunction", options.timingFunction ?? "ease"],
    ["transitionDelay", `${delay ?? 0}ms`],
    ["backfaceVisibility", "hidden"],
    ...Object.entries(preset.common ?? {}),
    ...Object.entries(closed(model) ? preset.out : preset.in)
  )
}

export const transitionAttributes = <M>(h: HtmlBuilder<M>, model: Model): ReadonlyArray<Attribute<M>> => [
  h.Id(model.id),
  ...(closed(model) ? [h.DataAttribute("closed", "")] : []),
  ...(model.transitionState === "Idle" ? [] : [h.DataAttribute("transition", "")])
]

export const Transition = <M>(h: HtmlBuilder<M>, props: TransitionProps): Html => {
  if (!isVisible(props.model) && props.keepMounted !== true) return h.empty

  return h.keyed("div")(
    props.model.id,
    [...transitionAttributes(h, props.model), ...sx(h, transitionStyle(props.model, props))],
    props.children
  )
}

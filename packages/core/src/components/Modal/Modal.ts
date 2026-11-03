import * as stylex from "@stylexjs/stylex"
import { Effect, Queue, Schema, Stream } from "effect"
import type { Cause } from "effect"
import type * as Command from "foldkit/command"
import type { Html, HtmlBuilder } from "foldkit/html"
import { defineMessageUnion } from "foldkit/message"
import * as Mount from "foldkit/mount"
import type { Child } from "../../content.ts"
import { radiusValue, shadowValue, spacing } from "../../styles/styleProps.ts"
import { setDefinedVars, stylesApi, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "../../styles/StylesApi.ts"
import { colors, fontSize, fontWeight, radius, shadow, space, zIndex } from "../../theme/tokens.stylex.ts"
import { rem } from "../../theme/units.ts"
import { CloseButton } from "../CloseButton/CloseButton.ts"
import type { CloseButtonConfig, CloseButtonProps } from "../CloseButton/CloseButton.ts"
import { FocusTrap } from "../FocusTrap/FocusTrap.ts"
import { Overlay } from "../Overlay/Overlay.ts"
import type { OverlayConfig, OverlayProps } from "../Overlay/Overlay.ts"
import { Portal } from "../Portal/Portal.ts"
import type { PortalConfig } from "../Portal/Portal.ts"
import * as Transition from "../Transition/Transition.ts"
import type { TransitionOptions } from "../Transition/Transition.ts"
import { modalVars } from "./Modal.stylex.ts"

export const Model = Transition.Model
export type Model = Transition.Model

export const Message = defineMessageUnion({
  GotTransition: { message: Transition.Message },
  RequestedClose: {},
  CompletedPortal: {}
})
export type Message = typeof Message.Type

export const OutMessage = defineMessageUnion({ Opened: {}, Closed: {}, EnteredTransition: {}, ExitedTransition: {} })
export type OutMessage = typeof OutMessage.Type

export type Result = {
  readonly model: Model
  readonly commands: ReadonlyArray<Command.Command<Message>>
  readonly outMessages: ReadonlyArray<OutMessage>
}

export const init = (config: { readonly id: string; readonly opened?: boolean }): Model =>
  Transition.init({ id: config.id, mounted: config.opened === true })

const outOf = (out: Transition.OutMessage): ReadonlyArray<OutMessage> =>
  Transition.OutMessage.match(out, {
    Entering: () => [OutMessage.Opened()],
    Entered: () => [OutMessage.EnteredTransition()],
    Exiting: () => [OutMessage.Closed()],
    Exited: () => [OutMessage.ExitedTransition()]
  })

const lifted = (result: Transition.Result): Result => ({
  model: result.model,
  commands: Transition.liftCommands(result.commands, (message) => Message.GotTransition({ message })),
  outMessages: result.outMessages.flatMap(outOf)
})

export const open = (model: Model): Result => lifted(Transition.mounted(model, true))

export const close = (model: Model): Result => lifted(Transition.mounted(model, false))

export const update = (model: Model, message: Message): Result =>
  Message.match(message, {
    GotTransition: ({ message: inner }) => lifted(Transition.update(model, inner)),
    RequestedClose: () => close(model),
    CompletedPortal: () => ({ model, commands: [], outMessages: [] })
  })

export const titleId = (model: Model): string => `${model.id}-title`

export const bodyId = (model: Model): string => `${model.id}-body`

const escapeCloses = (event: KeyboardEvent, closeOnEscape: boolean): boolean =>
  closeOnEscape && event.key === "Escape" && !event.defaultPrevented

const isOpened = (element: Element): boolean => element.hasAttribute("data-opened")

const escapeListener =
  (queue: Queue.Queue<typeof Message.RequestedClose.Type, Cause.Done>, element: Element, closeOnEscape: boolean) =>
  (event: KeyboardEvent): void => {
    if (!isOpened(element)) return
    if (!escapeCloses(event, closeOnEscape)) return
    event.preventDefault()
    Queue.offerUnsafe(queue, Message.RequestedClose())
  }

const ModalLifecycle = Mount.defineStream("ModalLifecycle", {
  args: { lockScroll: Schema.Boolean, closeOnEscape: Schema.Boolean },
  messages: [Message.RequestedClose],
  execute: ({ element, lockScroll, closeOnEscape }) =>
    Stream.callback<typeof Message.RequestedClose.Type>((queue) =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const lock = document.createElement("style")
          lock.append("html, body { overflow: hidden !important; }")
          const syncLock = (): void => (lockScroll && isOpened(element) ? document.head.append(lock) : lock.remove())
          const observer = new MutationObserver(syncLock)
          const onKeyDown = escapeListener(queue, element, closeOnEscape)
          syncLock()
          observer.observe(element, { attributes: true, attributeFilter: ["data-opened"] })
          window.addEventListener("keydown", onKeyDown)

          return () => {
            observer.disconnect()
            window.removeEventListener("keydown", onKeyDown)
            lock.remove()
          }
        }),
        (release) => Effect.sync(release)
      ).pipe(Effect.flatMap(() => Effect.never))
    )
})

export type ModalPart = "root" | "inner" | "content" | "header" | "overlay" | "title" | "body" | "close"

export type ModalSize = keyof typeof sizes

export type ModalOptions = {
  readonly size?: ModalSize | number | (string & {})
  readonly radius?: string | number
  readonly padding?: string | number
  readonly shadow?: string
  readonly centered?: boolean
  readonly fullScreen?: boolean
  readonly xOffset?: string | number
  readonly yOffset?: string | number
  readonly zIndex?: string | number
  readonly withOverlay?: boolean
  readonly withCloseButton?: boolean
  readonly closeOnClickOutside?: boolean
  readonly closeOnEscape?: boolean
  readonly trapFocus?: boolean
  readonly returnFocus?: boolean
  readonly lockScroll?: boolean
  readonly withinPortal?: boolean
  readonly keepMounted?: boolean
  readonly transitionProps?: TransitionOptions
}

export type ModalProps<M> = ModalOptions &
  StylesApiProps<ModalPart> & {
    readonly model: Model
    readonly toParentMessage: (message: Message) => M
    readonly title?: Child
    readonly overlayProps?: Omit<OverlayProps<M>, "onClick" | "children">
    readonly closeButtonProps?: Omit<CloseButtonProps<M>, "onClick">
    readonly children: ReadonlyArray<Child>
  }

export type ModalConfig = ComponentConfig<ModalOptions, ModalPart>

const styles = stylex.create({
  root: {
    [modalVars.size]: "440px",
    [modalVars.yOffset]: "5dvh",
    [modalVars.xOffset]: "5vw",
    [modalVars.radius]: radius.default,
    [modalVars.padding]: space.md,
    [modalVars.shadow]: shadow.xl,
    [modalVars.zIndex]: zIndex.modal
  },
  inner: {
    position: "fixed",
    width: "100%",
    top: 0,
    bottom: 0,
    insetInlineStart: 0,
    zIndex: modalVars.zIndex,
    pointerEvents: "none",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: modalVars.yOffset,
    paddingBottom: modalVars.yOffset,
    paddingInline: modalVars.xOffset
  },
  centered: { alignItems: "center" },
  innerFull: { paddingTop: 0, paddingBottom: 0, paddingInline: 0 },
  trap: { display: "contents" },
  content: {
    pointerEvents: "all",
    boxShadow: modalVars.shadow,
    backgroundColor: colors.body,
    borderRadius: modalVars.radius,
    flexGrow: 0,
    flexShrink: 0,
    flexBasis: modalVars.size,
    maxWidth: "100%",
    maxHeight: `calc(100dvh - ${modalVars.yOffset} * 2)`,
    overflowY: "auto",
    outline: "none"
  },
  contentFull: { flexBasis: "100%", maxHeight: "none", height: "100dvh", borderRadius: 0 },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: modalVars.padding,
    paddingInlineEnd: `calc(${modalVars.padding} - 5px)`,
    position: "sticky",
    top: 0,
    backgroundColor: colors.body,
    zIndex: 1000,
    minHeight: "60px",
    borderStartStartRadius: modalVars.radius,
    borderStartEndRadius: modalVars.radius
  },
  headerFull: { borderStartStartRadius: 0, borderStartEndRadius: 0 },
  title: { lineHeight: 1, padding: 0, margin: 0, fontWeight: fontWeight.regular, fontSize: fontSize.md },
  close: { marginInlineStart: "auto" },
  body: { padding: modalVars.padding },
  bodyAfterHeader: { paddingTop: 0 }
})

const sizes = stylex.create({
  xs: { [modalVars.size]: "320px" },
  sm: { [modalVars.size]: "380px" },
  md: { [modalVars.size]: "440px" },
  lg: { [modalVars.size]: "620px" },
  xl: { [modalVars.size]: "780px" }
})

const isModalSize = (size: string): size is ModalSize => Object.hasOwn(sizes, size)

const sizeStyle = (size: ModalOptions["size"]) => {
  if (size === undefined) return null
  if (typeof size === "number") return setDefinedVars([modalVars.size, rem(size)])

  return isModalSize(size) ? sizes[size] : setDefinedVars([modalVars.size, size])
}

const lengthOf = (value: string | number | undefined): string | undefined =>
  typeof value === "number" ? rem(value) : value

export const Modal = (config: {
  readonly Modal?: ModalConfig
  readonly Overlay?: OverlayConfig
  readonly CloseButton?: CloseButtonConfig
  readonly Portal?: PortalConfig
}) => {
  const overlay = Overlay(config)
  const closeButton = CloseButton(config)
  const portal = Portal(config)

  return <M>(h: HtmlBuilder<M>, input: ModalProps<M>): Html => {
    const props = withDefaults(config.Modal, input)
    const getStyles = stylesApi<M, ModalPart>(h, props, config.Modal, "root")
    const { model, toParentMessage } = props
    const transition: TransitionOptions = { duration: 200, transition: "fade-down", ...props.transitionProps }
    if (!Transition.isVisible(model) && props.keepMounted !== true) return h.empty
    const full = props.fullScreen === true
    const requestClose = toParentMessage(Message.RequestedClose())
    const withCloseButton = props.withCloseButton ?? true
    const hasHeader = props.title !== undefined || withCloseButton
    const header = h.header(getStyles("header", styles.header, full && styles.headerFull), [
      ...(props.title === undefined
        ? []
        : [h.h2([...getStyles("title", styles.title), h.Id(titleId(model))], [props.title])]),
      ...(withCloseButton
        ? [
            h.div(getStyles("close", styles.close), [
              closeButton(h, { label: "Close", ...props.closeButtonProps, onClick: requestClose })
            ])
          ]
        : [])
    ])
    const content = h.section(
      [
        ...getStyles(
          "content",
          styles.content,
          full && styles.contentFull,
          Transition.transitionStyle(model, transition)
        ),
        ...Transition.transitionAttributes(h, model),
        h.Role("dialog"),
        h.AriaModal(true),
        h.Tabindex(-1),
        ...(props.title === undefined ? [] : [h.AriaLabelledBy(titleId(model))]),
        h.AriaDescribedBy(bodyId(model)),
        ...(full ? [h.DataAttribute("full-screen", "")] : [])
      ],
      [
        ...(hasHeader ? [header] : []),
        h.div(
          [...getStyles("body", styles.body, hasHeader && styles.bodyAfterHeader), h.Id(bodyId(model))],
          props.children
        )
      ]
    )
    const root = h.div(
      [
        ...getStyles(
          "root",
          styles.root,
          sizeStyle(props.size),
          setDefinedVars(
            [
              modalVars.radius,
              full || props.radius === undefined ? (full ? "0" : undefined) : radiusValue(props.radius)
            ],
            [modalVars.padding, props.padding === undefined ? undefined : spacing(props.padding)],
            [modalVars.shadow, props.shadow === undefined ? undefined : shadowValue(props.shadow)],
            [modalVars.xOffset, lengthOf(props.xOffset)],
            [modalVars.yOffset, lengthOf(props.yOffset)],
            [modalVars.zIndex, props.zIndex === undefined ? undefined : String(props.zIndex)]
          )
        ),
        ...(props.centered === true ? [h.DataAttribute("centered", "")] : []),
        ...(full ? [h.DataAttribute("full-screen", "")] : []),
        ...(model.isShowing ? [h.DataAttribute("opened", "")] : []),
        h.OnMount(
          Mount.mapMessage(
            ModalLifecycle({ lockScroll: props.lockScroll ?? true, closeOnEscape: props.closeOnEscape ?? true }),
            toParentMessage
          )
        )
      ],
      [
        ...((props.withOverlay ?? true)
          ? [
              overlay(h, {
                fixed: true,
                zIndex: modalVars.zIndex,
                ...props.overlayProps,
                ...((props.closeOnClickOutside ?? true) ? { onClick: requestClose } : {}),
                styles: { root: Transition.transitionStyle(model, { ...transition, transition: "fade" }) },
                attributes: { root: { "data-modal-overlay": "" } }
              })
            ]
          : []),
        h.div(getStyles("inner", styles.inner, props.centered === true && styles.centered, full && styles.innerFull), [
          FocusTrap(h, {
            active: model.isShowing && (props.trapFocus ?? true),
            returnFocus: props.returnFocus ?? true,
            styles: { root: styles.trap },
            children: [content]
          })
        ])
      ]
    )

    return (props.withinPortal ?? true)
      ? portal(h, { toParentMessage: () => toParentMessage(Message.CompletedPortal()), children: [root] })
      : root
  }
}

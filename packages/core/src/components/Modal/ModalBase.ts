import * as stylex from "@stylexjs/stylex"
import { Effect, Option, Queue, Stream } from "effect"
import type { Cause } from "effect"
import type * as Command from "foldkit/command"
import type { Attribute, Html, HtmlBuilder } from "foldkit/html"
import { defineMessageUnion } from "foldkit/message"
import * as Mount from "foldkit/mount"
import type { Child } from "../../content.ts"
import { radiusValue, shadowValue, spacing } from "../../styles/styleProps.ts"
import { forwardPart, setDefinedVars } from "../../styles/StylesApi.ts"
import type { GetStyles, PartStyles, StylesApiProps, Sx } from "../../styles/StylesApi.ts"
import { colors, fontSize, fontWeight, radius, shadow, space, zIndex } from "../../theme/tokens.stylex.ts"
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
  RequestedClose: {}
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
    RequestedClose: () => close(model)
  })

export const titleId = (model: Model): string => `${model.id}-title`

export const bodyId = (model: Model): string => `${model.id}-body`

const stopsPropagation = (target: EventTarget | null): boolean =>
  target instanceof Element && target.getAttribute("data-sth-stop-propagation") === "true"

const escapeCloses = (event: KeyboardEvent): boolean => {
  if (event.key !== "Escape" || event.isComposing) return false

  return !stopsPropagation(event.target)
}

const isOpened = (element: Element): boolean => element.hasAttribute("data-opened")

const locksScroll = (element: Element): boolean => isOpened(element) && element.hasAttribute("data-lock-scroll")

const closesOnEscape = (element: Element): boolean => element.hasAttribute("data-close-on-escape")

const escapeListener =
  (queue: Queue.Queue<typeof Message.RequestedClose.Type, Cause.Done>, element: Element) =>
  (event: KeyboardEvent): void => {
    if (!closesOnEscape(element)) return
    if (!isOpened(element)) return
    if (!escapeCloses(event)) return
    Queue.offerUnsafe(queue, Message.RequestedClose())
  }

const lockAttribute = "data-scroll-lock"

const heldGap = (): Option.Option<string> =>
  Option.flatMap(Option.fromNullishOr(document.head.querySelector(`style[${lockAttribute}]`)), (held) =>
    Option.fromNullishOr(held.getAttribute(lockAttribute))
  )

const measuredGap = (): string => {
  const scrollbar = window.innerWidth - document.documentElement.clientWidth
  const margin = Number.parseFloat(getComputedStyle(document.body).marginRight)

  return `${scrollbar + margin}px`
}

const holdLock = (lock: HTMLStyleElement): void => {
  const gap = Option.getOrElse(heldGap(), measuredGap)
  lock.setAttribute(lockAttribute, gap)
  lock.replaceChildren(`html, body { overflow: hidden !important; } body { margin-right: ${gap} !important; }`)
  document.head.append(lock)
}

const ModalLifecycle = Mount.defineStream("ModalLifecycle", {
  messages: [Message.RequestedClose],
  execute: ({ element }) =>
    Stream.callback<typeof Message.RequestedClose.Type>((queue) =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const lock = document.createElement("style")
          const syncLock = (): void => (locksScroll(element) ? holdLock(lock) : lock.remove())
          const observer = new MutationObserver(syncLock)
          const onKeyDown = escapeListener(queue, element)
          syncLock()
          observer.observe(element, { attributes: true, attributeFilter: ["data-opened", "data-lock-scroll"] })
          window.addEventListener("keydown", onKeyDown, { capture: true })

          return () => {
            observer.disconnect()
            window.removeEventListener("keydown", onKeyDown, { capture: true })
            lock.remove()
          }
        }),
        (release) => Effect.sync(release)
      ).pipe(Effect.flatMap(() => Effect.never))
    )
})

export type ModalBasePart = "root" | "inner" | "content" | "header" | "overlay" | "title" | "body" | "close"

export type ModalBaseOptions = {
  readonly radius?: string | number
  readonly padding?: string | number
  readonly shadow?: string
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

export type ModalBaseProps<M> = ModalBaseOptions &
  StylesApiProps<ModalBasePart> & {
    readonly model: Model
    readonly toParentMessage: (message: Message) => M
    readonly title?: Child
    readonly overlayProps?: Omit<OverlayProps<M>, "onClick" | "children">
    readonly closeButtonProps?: Omit<CloseButtonProps<M>, "onClick">
    readonly children: ReadonlyArray<Child>
  }

export type Layout<M> = {
  readonly root: ReadonlyArray<Sx>
  readonly inner: ReadonlyArray<Sx>
  readonly content: ReadonlyArray<Sx>
  readonly header: ReadonlyArray<Sx>
  readonly attributes: ReadonlyArray<Attribute<M>>
  readonly transition: TransitionOptions
  readonly radius: string | undefined
  readonly config: { readonly styles?: PartStyles<ModalBasePart> } | undefined
}

const styles = stylex.create({
  root: {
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
    display: "flex"
  },
  trap: { display: "contents" },
  content: {
    pointerEvents: "all",
    boxShadow: modalVars.shadow,
    backgroundColor: colors.body,
    borderRadius: modalVars.radius,
    maxWidth: "100%",
    overflowY: "auto",
    outline: "none"
  },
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
    minHeight: "60px"
  },
  title: { lineHeight: 1, padding: 0, margin: 0, fontWeight: fontWeight.regular, fontSize: fontSize.md },
  close: { marginInlineStart: "auto" },
  body: { padding: modalVars.padding },
  bodyAfterHeader: { paddingTop: 0 }
})

export type ModalBaseConfig = {
  readonly Overlay?: OverlayConfig
  readonly CloseButton?: CloseButtonConfig
  readonly Portal?: PortalConfig
}

export const modalBase = (config: ModalBaseConfig) => {
  const overlay = Overlay(config)
  const closeButton = CloseButton(config)
  const portal = Portal(config)

  return <M>(
    h: HtmlBuilder<M>,
    props: ModalBaseProps<M>,
    getStyles: GetStyles<M, ModalBasePart>,
    layout: Layout<M>
  ): Html => {
    const { model, toParentMessage } = props
    if (!Transition.isVisible(model) && props.keepMounted !== true) return h.empty
    const requestClose = toParentMessage(Message.RequestedClose())
    const withCloseButton = props.withCloseButton ?? true
    const hasHeader = props.title !== undefined || withCloseButton
    const header = h.header(getStyles("header", styles.header, ...layout.header), [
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
          ...layout.content,
          Transition.transitionStyle(model, layout.transition)
        ),
        ...Transition.transitionAttributes(h, model),
        h.Role("dialog"),
        h.AriaModal(true),
        h.Tabindex(-1),
        ...(props.title === undefined ? [] : [h.AriaLabelledBy(titleId(model))]),
        h.AriaDescribedBy(bodyId(model))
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
          ...layout.root,
          setDefinedVars(
            [modalVars.radius, layout.radius],
            [modalVars.padding, props.padding === undefined ? undefined : spacing(props.padding)],
            [modalVars.shadow, props.shadow === undefined ? undefined : shadowValue(props.shadow)],
            [modalVars.zIndex, props.zIndex === undefined ? undefined : String(props.zIndex)]
          )
        ),
        ...layout.attributes,
        ...(model.isShowing ? [h.DataAttribute("opened", "")] : []),
        ...((props.lockScroll ?? true) ? [h.DataAttribute("lock-scroll", "")] : []),
        ...((props.closeOnEscape ?? true) ? [h.DataAttribute("close-on-escape", "")] : []),
        h.OnMount(Mount.mapMessage(ModalLifecycle(), toParentMessage))
      ],
      [
        ...((props.withOverlay ?? true)
          ? [
              overlay(h, {
                fixed: true,
                zIndex: modalVars.zIndex,
                ...props.overlayProps,
                ...((props.closeOnClickOutside ?? true) ? { onClick: requestClose } : {}),
                ...forwardPart(
                  props,
                  layout.config,
                  "overlay",
                  props.overlayProps ?? {},
                  Transition.transitionStyle(model, { ...layout.transition, transition: "fade" })
                )
              })
            ]
          : []),
        h.div(getStyles("inner", styles.inner, ...layout.inner), [
          FocusTrap(h, {
            active: model.isShowing && (props.trapFocus ?? true),
            returnFocus: props.returnFocus ?? true,
            styles: { root: styles.trap },
            children: [content]
          })
        ])
      ]
    )

    return (props.withinPortal ?? true) ? portal(h, { children: [root] }) : root
  }
}

export const radiusOf = (value: string | number | undefined): string | undefined =>
  value === undefined ? undefined : radiusValue(value)

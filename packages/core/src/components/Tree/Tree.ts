import * as stylex from "@stylexjs/stylex"
import { Effect, Option, Queue, Schema, Stream } from "effect"
import type { Cause } from "effect"
import * as Command from "foldkit/command"
import { childAttributes } from "foldkit/html"
import type { ChildAttribute, Html, HtmlBuilder } from "foldkit/html"
import * as Mount from "foldkit/mount"
import type { Child } from "../../content.ts"
import { spacing } from "../../styles/styleProps.ts"
import type { StyleValue } from "../../styles/styleProps.ts"
import { listOf, mapDefined, setDefinedVars, setVars, stylesApi, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps, Sx } from "../../styles/StylesApi.ts"
import { palette } from "../../theme/palette.stylex.ts"
import { accent, colors, space } from "../../theme/tokens.stylex.ts"
import {
  handledKeys,
  Message,
  nodeChecked,
  nodeHasChildren,
  nodeIndeterminate,
  update as updateModel
} from "./model.ts"
import type { Model, OutMessage, TreeContext } from "./model.ts"
import { treeVars } from "./Tree.stylex.ts"

export {
  findTreeNode,
  flatValues,
  getAllCheckedNodes,
  getAllChildrenNodes,
  getChildrenNodesValues,
  getTreeExpandedState,
  init,
  isNodeChecked,
  isNodeIndeterminate,
  Message,
  Model,
  nodeChecked,
  nodeHasChildren,
  nodeIndeterminate,
  OutMessage
} from "./model.ts"
export type { CheckedNodeStatus, InitConfig, TreeContext, TreeExpandedState, TreeNodeShape } from "./model.ts"

export type TreeNodeData = {
  readonly value: string
  readonly label: Child
  readonly children?: ReadonlyArray<TreeNodeData> | undefined
  readonly hasChildren?: boolean | undefined
}

export type TreeNodeActions<M> = {
  readonly toggleExpanded: M
  readonly toggleChecked: M
  readonly toggleSelected: M
  readonly select: M
}

export type RenderTreeNodePayload<M> = {
  readonly node: TreeNodeData
  readonly level: number
  readonly selected: boolean
  readonly isRoot: boolean
  readonly expanded: boolean
  readonly hasChildren: boolean
  readonly checked: boolean
  readonly indeterminate: boolean
  readonly elementProps: ReadonlyArray<ChildAttribute>
  readonly elementStyles: ReadonlyArray<Sx>
  readonly actions: TreeNodeActions<M>
}

export type TreePart = "root" | "node" | "label" | "subtree"

export type TreeOptions = {
  readonly levelOffset?: StyleValue
  readonly expandOnClick?: boolean
  readonly expandOnSpace?: boolean
  readonly checkOnSpace?: boolean
  readonly selectOnClick?: boolean
  readonly clearSelectionOnOutsideClick?: boolean
  readonly allowRangeSelection?: boolean
  readonly keepMounted?: boolean
  readonly withLines?: boolean
}

export type TreeProps<M> = TreeOptions &
  StylesApiProps<TreePart> & {
    readonly model: Model
    readonly toParentMessage: (message: Message) => M
    readonly data: ReadonlyArray<TreeNodeData>
    readonly ariaLabel?: string
    readonly renderNode?: (payload: RenderTreeNodePayload<M>) => Html
  }

export type TreeConfig = ComponentConfig<TreeOptions, TreePart>

export const treeContext = <M>(props: Pick<TreeProps<M>, "data"> & TreeOptions): TreeContext => ({
  data: props.data,
  ...(props.expandOnClick === undefined ? {} : { expandOnClick: props.expandOnClick }),
  ...(props.selectOnClick === undefined ? {} : { selectOnClick: props.selectOnClick }),
  ...(props.allowRangeSelection === undefined ? {} : { allowRangeSelection: props.allowRangeSelection }),
  ...(props.expandOnSpace === undefined ? {} : { expandOnSpace: props.expandOnSpace }),
  ...(props.checkOnSpace === undefined ? {} : { checkOnSpace: props.checkOnSpace }),
  ...(props.clearSelectionOnOutsideClick === undefined
    ? {}
    : { clearSelectionOnOutsideClick: props.clearSelectionOnOutsideClick })
})

const FocusNode = Command.define("TreeFocusNode", {
  args: { tree: Schema.String, value: Schema.String },
  messages: [Message.CompletedFocus],
  execute: ({ tree, value }) =>
    Effect.sync(() => {
      Option.fromNullishOr(
        document.querySelector<HTMLElement>(
          `[data-tree-id="${CSS.escape(tree)}"] [role="treeitem"][data-value="${CSS.escape(value)}"]`
        )
      ).pipe(Option.map((node) => node.focus()))

      return Message.CompletedFocus()
    })
})

export const update = (
  model: Model,
  message: Message,
  context: TreeContext
): {
  readonly model: Model
  readonly commands: ReadonlyArray<Command.Command<Message>>
  readonly outMessages: ReadonlyArray<OutMessage>
} => {
  const result = updateModel(model, message, context)

  return {
    model: result.model,
    commands: Option.match(result.focus, {
      onNone: () => [],
      onSome: (value) => [FocusNode({ tree: model.id, value })]
    }),
    outMessages: result.outMessages
  }
}

const TreeEvent = Schema.Union([Message.Clicked, Message.FocusedNode, Message.BlurredNode, Message.ClickedOutside])

type TreeEvent = typeof TreeEvent.Type

const isElement = (target: EventTarget | null): target is Element => target instanceof Element

const closestValue = (root: Element, target: EventTarget | null, selector: string): Option.Option<string> =>
  Option.fromNullishOr(target).pipe(
    Option.filter(isElement),
    Option.flatMap((element) => Option.fromNullishOr(element.closest(selector))),
    Option.filter((element) => root.contains(element)),
    Option.flatMap((element) => Option.fromNullishOr(element.getAttribute("data-value")))
  )

const offer =
  (queue: Queue.Queue<TreeEvent, Cause.Done>) =>
  (event: Option.Option<TreeEvent>): void => {
    Option.map(event, (message) => Queue.offerUnsafe(queue, message))
  }

const clickOf = (root: Element) => (event: Event) =>
  Option.map(closestValue(root, event.target, "[data-tree-label]"), (value) =>
    Message.Clicked({ value, shift: event instanceof MouseEvent && event.shiftKey })
  )

const focusOf = (root: Element) => (event: Event) =>
  Option.map(closestValue(root, event.target, '[role="treeitem"]'), (value) =>
    Message.FocusedNode({ value, visible: isElement(event.target) && event.target.matches(":focus-visible") })
  )

const blurOf = (root: Element) => (event: Event) =>
  Option.map(closestValue(root, event.target, '[role="treeitem"]'), (value) => Message.BlurredNode({ value }))

const outsideOf = (root: Element) => (event: Event) =>
  Option.liftPredicate(Message.ClickedOutside(), () => !(isElement(event.target) && root.contains(event.target)))

const WatchTree = Mount.defineStream("TreeEvents", {
  args: { outside: Schema.Boolean },
  messages: [Message.Clicked, Message.FocusedNode, Message.BlurredNode, Message.ClickedOutside],
  execute: ({ element, outside }) =>
    Stream.callback<TreeEvent>((queue) =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const send = offer(queue)
          const click = (event: Event) => send(clickOf(element)(event))
          const focus = (event: Event) => send(focusOf(element)(event))
          const blur = (event: Event) => send(blurOf(element)(event))
          const away = (event: Event) => send(outsideOf(element)(event))
          element.addEventListener("click", click)
          element.addEventListener("focusin", focus)
          element.addEventListener("focusout", blur)
          Option.liftPredicate(document, () => outside).pipe(Option.map((page) => page.addEventListener("click", away)))

          return () => {
            element.removeEventListener("click", click)
            element.removeEventListener("focusin", focus)
            element.removeEventListener("focusout", blur)
            document.removeEventListener("click", away)
          }
        }),
        (stop) => Effect.sync(stop)
      ).pipe(Effect.flatMap(() => Effect.never))
    )
})

const styles = stylex.create({
  root: {
    [treeVars.levelOffset]: space.lg,
    [treeVars.lineWidth]: "1px",
    [treeVars.lineColor]: colors.defaultBorder,
    margin: 0,
    padding: 0,
    userSelect: "none"
  },
  subtree: { margin: 0, padding: 0 },
  hidden: { display: "none" },
  node: { cursor: "pointer", listStyle: "none", margin: 0, padding: 0, outline: 0 },
  lined: { position: "relative" },
  horizontal: {
    "::before": {
      content: "''",
      position: "absolute",
      top: "12px",
      insetInlineStart: `calc(${treeVars.labelOffset} - ${treeVars.levelOffset} / 2)`,
      width: `calc(${treeVars.levelOffset} / 2)`,
      height: 0,
      borderTopWidth: treeVars.lineWidth,
      borderTopStyle: "solid",
      borderTopColor: treeVars.lineColor,
      pointerEvents: "none",
      zIndex: 1
    }
  },
  vertical: {
    "::after": {
      content: "''",
      position: "absolute",
      top: 0,
      bottom: 0,
      insetInlineStart: `calc(${treeVars.labelOffset} - ${treeVars.levelOffset} / 2)`,
      width: 0,
      borderInlineStartWidth: treeVars.lineWidth,
      borderInlineStartStyle: "solid",
      borderInlineStartColor: treeVars.lineColor,
      pointerEvents: "none",
      zIndex: 1
    }
  },
  verticalLast: { "::after": { bottom: "auto", height: "12px" } },
  label: { position: "relative", paddingInlineStart: treeVars.labelOffset },
  selected: { backgroundColor: `light-dark(${palette.gray1}, ${palette.dark5})` },
  focusRing: { outline: `2px solid ${accent.filled}`, outlineOffset: "2px" }
})

export const Tree =
  (config: { readonly Tree?: TreeConfig }) =>
  <M>(h: HtmlBuilder<M>, input: TreeProps<M>): Html => {
    const props = withDefaults(config.Tree, input)
    const getStyles = stylesApi<M, TreePart>(h, props, config.Tree, "root")
    const { model, toParentMessage: lift } = props
    const lines = props.withLines === true
    const nodeView = (node: TreeNodeData, level: number, first: boolean, last: boolean): Html => {
      const expanded = model.expanded[node.value] === true
      const selected = model.selected.includes(node.value)
      const hasChildren = nodeHasChildren(node)
      const children = node.children ?? []
      const focused = model.focus !== null && model.focus.value === node.value && model.focus.visible
      const labelStyles = [styles.label, selected && styles.selected, focused && styles.focusRing]
      const labelAttributes = [
        h.DataAttribute("tree-label", ""),
        h.DataAttribute("value", node.value),
        ...(selected ? [h.DataAttribute("selected", "")] : [])
      ]
      const payload: RenderTreeNodePayload<M> = {
        node,
        level,
        selected,
        isRoot: level === 1,
        expanded,
        hasChildren,
        checked: nodeChecked(model, node.value, props.data),
        indeterminate: nodeIndeterminate(model, node.value, props.data),
        elementProps: childAttributes(labelAttributes),
        elementStyles: [...labelStyles, ...listOf(config.Tree?.styles?.label), ...listOf(props.styles?.label)],
        actions: {
          toggleExpanded: lift(Message.ToggledExpanded({ value: node.value })),
          toggleChecked: lift(Message.ToggledChecked({ value: node.value })),
          toggleSelected: lift(Message.ToggledSelected({ value: node.value })),
          select: lift(Message.Selected({ value: node.value }))
        }
      }
      const subtreeShown = children.length > 0 && (expanded || props.keepMounted === true)

      return h.li(
        [
          ...getStyles(
            "node",
            styles.node,
            lines && styles.lined,
            lines && level > 1 && styles.horizontal,
            lines && level > 1 && styles.vertical,
            lines && level > 1 && last && styles.verticalLast,
            setVars([treeVars.labelOffset, `calc(${treeVars.levelOffset} * ${level - 1})`])
          ),
          h.Role("treeitem"),
          h.AriaSelected(selected),
          ...(hasChildren ? [h.AriaExpanded(expanded)] : []),
          h.DataAttribute("value", node.value),
          h.DataAttribute("level", String(level)),
          ...(selected ? [h.DataAttribute("selected", "")] : []),
          h.Tabindex(first ? 0 : -1),
          h.OnKeyDownSelfPreventDefault((key, modifiers) =>
            Option.liftPredicate(key, (pressed) => handledKeys.has(pressed)).pipe(
              Option.map((pressed) =>
                lift(Message.PressedKey({ value: node.value, key: pressed, shift: modifiers.shiftKey }))
              )
            )
          )
        ],
        [
          props.renderNode === undefined
            ? h.div([...getStyles("label", ...labelStyles), ...labelAttributes], [node.label])
            : props.renderNode(payload),
          ...(subtreeShown
            ? [
                h.ul(
                  [
                    ...getStyles("subtree", styles.subtree, !expanded && styles.hidden),
                    h.Role("group"),
                    h.DataAttribute("level", String(level))
                  ],
                  children.map((child, index) => nodeView(child, level + 1, false, index === children.length - 1))
                )
              ]
            : [])
        ]
      )
    }

    return h.ul(
      [
        ...getStyles(
          "root",
          styles.root,
          setDefinedVars([treeVars.levelOffset, mapDefined(props.levelOffset, spacing)])
        ),
        h.Role("tree"),
        h.AriaMultiSelectable(model.multiple),
        ...(props.ariaLabel === undefined ? [] : [h.AriaLabel(props.ariaLabel)]),
        h.DataAttribute("tree-root", ""),
        h.DataAttribute("tree-id", model.id),
        ...(lines ? [h.DataAttribute("with-lines", "")] : []),
        h.OnMount(Mount.mapMessage(WatchTree({ outside: props.clearSelectionOnOutsideClick === true }), lift))
      ],
      props.data.map((node, index) => nodeView(node, 1, index === 0, index === props.data.length - 1))
    )
  }

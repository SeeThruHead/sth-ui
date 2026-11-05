import * as stylex from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "@sth-ui/core/content.ts"
import { shared } from "@sth-ui/core/styles/shared.ts"
import { stylesApi } from "@sth-ui/core/styles/StylesApi.ts"
import type { StylesApiProps, Sx } from "@sth-ui/core/styles/StylesApi.ts"
import { accentStyle } from "@sth-ui/core/theme/accent.ts"
import { customAccent } from "@sth-ui/core/theme/customAccent.ts"
import { accent, fontWeight, radius } from "@sth-ui/core/theme/tokens.stylex.ts"
import type { ScheduleEvent as EventData } from "../events.ts"

export type ScheduleEventPart = "event" | "eventInner"

export type ScheduleEventProps<M> = StylesApiProps<ScheduleEventPart> & {
  readonly event: EventData
  readonly onClick?: M
  readonly renderEventBody?: (event: EventData) => Child
  readonly nowrap?: boolean
  readonly cascade?: boolean
  readonly static?: boolean
  readonly layout: Sx
}

const styles = stylex.create({
  event: {
    padding: "1px",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    zIndex: 3,
    boxSizing: "border-box"
  },
  cascade: { zIndex: "var(--event-z-index, 3)" },
  inner: {
    backgroundColor: { default: accent.light, ":hover": accent.lightHover },
    color: accent.lightColor,
    borderRadius: radius.sm,
    fontWeight: fontWeight.medium,
    fontSize: "12px",
    fontFamily: "inherit",
    lineHeight: 1,
    padding: "3px 4px",
    width: "100%",
    height: "100%",
    borderWidth: 0,
    textAlign: "start",
    cursor: "pointer",
    userSelect: "none",
    overflow: "hidden",
    boxSizing: "border-box",
    display: "block"
  },
  filled: { backgroundColor: { default: accent.filled, ":hover": accent.filledHover }, color: accent.contrast },
  nowrap: { whiteSpace: "nowrap", textOverflow: "ellipsis", lineHeight: 1.25 },
  still: { cursor: "default", pointerEvents: "none" },
  cascadeInner: { boxShadow: "0 0 0 1px var(--sth-color-body, white)" }
})

export const ScheduleEvent = <M>(h: HtmlBuilder<M>, props: ScheduleEventProps<M>): Html => {
  const getStyles = stylesApi<M, ScheduleEventPart>(h, props, undefined, "event")
  const event = props.event
  const variant = event.variant ?? "light"

  return h.keyed("div")(
    String(event.id),
    [
      ...getStyles(
        "event",
        ...accentStyle(event.color, customAccent),
        styles.event,
        props.cascade === true && styles.cascade,
        props.layout
      ),
      h.DataAttribute("event-id", String(event.id)),
      ...(props.cascade === true ? [h.DataAttribute("cascade", "")] : [])
    ],
    [
      h.button(
        [
          ...getStyles(
            "eventInner",
            styles.inner,
            variant === "filled" && styles.filled,
            props.nowrap === true && styles.nowrap,
            props.static === true && styles.still,
            props.cascade === true && styles.cascadeInner,
            shared.focusRing
          ),
          h.Type("button"),
          h.Title(event.title),
          ...(props.static === true ? [h.Tabindex(-1)] : []),
          ...(props.onClick === undefined ? [] : [h.OnClick(props.onClick)])
        ],
        [props.renderEventBody === undefined ? event.title : props.renderEventBody(event)]
      )
    ]
  )
}

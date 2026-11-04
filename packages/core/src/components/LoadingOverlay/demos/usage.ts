import type { Html, HtmlBuilder } from "foldkit/html"
import type { Ui } from "../../../Ui.ts"

const form = <M>(h: HtmlBuilder<M>, ui: Ui, overlay: Html) =>
  ui.Box(h, {
    pos: "relative",
    maw: 340,
    children: [
      ui.Paper(h, {
        withBorder: true,
        p: "md",
        children: [ui.Text(h, { mb: "sm", children: ["Profile form"] }), ui.Button(h, { children: ["Save profile"] })]
      }),
      overlay
    ]
  })

export const view = <M>(h: HtmlBuilder<M>, ui: Ui): Html => form(h, ui, ui.LoadingOverlay(h, { visible: true }))

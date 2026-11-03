import * as stylex from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "../../content.ts"
import { setDefinedVars, stylesApi, sx, withDefaults } from "../../styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "../../styles/StylesApi.ts"
import { aspectRatioVars } from "./AspectRatio.stylex.ts"

export type AspectRatioPart = "root"

export type AspectRatioOptions = { readonly ratio?: number }

export type AspectRatioProps = AspectRatioOptions &
  StylesApiProps<AspectRatioPart> & { readonly children: ReadonlyArray<Child> }

export type AspectRatioConfig = ComponentConfig<AspectRatioOptions, AspectRatioPart>

const styles = stylex.create({
  root: { [aspectRatioVars.ratio]: "1", maxWidth: "100%" },
  cell: { aspectRatio: aspectRatioVars.ratio, width: "100%", display: "grid", overflow: "hidden" }
})

export const AspectRatio =
  (config: { readonly AspectRatio?: AspectRatioConfig }) =>
  <M>(h: HtmlBuilder<M>, input: AspectRatioProps): Html => {
    const props = withDefaults(config.AspectRatio, input)
    const getStyles = stylesApi<M, AspectRatioPart>(h, props, config.AspectRatio, "root")

    return h.div(
      getStyles(
        "root",
        styles.root,
        setDefinedVars([aspectRatioVars.ratio, props.ratio === undefined ? undefined : String(props.ratio)])
      ),
      props.children.map((child) => h.div(sx(h, styles.cell), [child]))
    )
  }

import * as stylex from "@stylexjs/stylex"
import type { CompiledStyles } from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import type { Child } from "../../content.ts"
import { stylesApi } from "../../styles/StylesApi.ts"
import type { StylesApiProps } from "../../styles/StylesApi.ts"
import { accents } from "../../theme/accents.ts"
import type { AccentName } from "../../theme/accents.ts"
import { colors, font, fontSize, lineHeight } from "../../theme/tokens.stylex.ts"

export type ColorSchemeChoice = "light" | "dark" | "auto"

export type ThemeProviderProps = StylesApiProps<"root"> & {
  readonly themes?: ReadonlyArray<CompiledStyles>
  readonly primaryColor?: AccentName
  readonly colorScheme?: ColorSchemeChoice
  readonly children: ReadonlyArray<Child>
}

const styles = stylex.create({
  root: {
    fontFamily: font.body,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    color: colors.text,
    backgroundColor: colors.body,
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale"
  }
})

const schemes = stylex.create({
  light: { colorScheme: "light" },
  dark: { colorScheme: "dark" },
  auto: { colorScheme: "light dark" }
})

export const ThemeProvider = <M>(h: HtmlBuilder<M>, props: ThemeProviderProps): Html => {
  const scheme = props.colorScheme ?? "light"
  const getStyles = stylesApi<M, "root">(h, props, undefined, "root")

  return h.div(
    [
      ...getStyles(
        "root",
        props.primaryColor === undefined ? null : accents[props.primaryColor],
        ...(props.themes ?? []),
        styles.root,
        schemes[scheme]
      ),
      h.DataAttribute("color-scheme", scheme)
    ],
    props.children
  )
}

import * as stylex from "@stylexjs/stylex"
import type { CompiledStyles } from "@stylexjs/stylex"
import { Effect, Function, Schema, Stream } from "effect"
import type { Html, HtmlBuilder } from "foldkit/html"
import * as Mount from "foldkit/mount"
import type { Child } from "../../content.ts"
import { stylesApi } from "../../styles/StylesApi.ts"
import type { StylesApiProps } from "../../styles/StylesApi.ts"
import { accents } from "../../theme/accents.ts"
import type { AccentName } from "../../theme/accents.ts"
import { colors, font, fontSize, lineHeight } from "../../theme/tokens.stylex.ts"

export type ColorSchemeChoice = "light" | "dark" | "auto"

export type ThemeScope = "document" | "element"

export type ThemeProviderProps = StylesApiProps<"root"> & {
  readonly themes?: ReadonlyArray<CompiledStyles>
  readonly primaryColor?: AccentName
  readonly colorScheme?: ColorSchemeChoice
  readonly scope?: ThemeScope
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

const mirrored = "data-sth-theme"

const unmirror = (): void => {
  const root = document.documentElement
  root.classList.remove(...(root.getAttribute(mirrored) ?? "").split(" ").filter((token) => token !== ""))
  root.removeAttribute(mirrored)
}

const mirror = (element: Element): void => {
  unmirror()
  const tokens = [...element.classList]
  document.documentElement.classList.add(...tokens)
  document.documentElement.setAttribute(mirrored, tokens.join(" "))
}

const ThemeDocument = Mount.defineStream("ThemeDocument", {
  messages: [Schema.Never],
  execute: ({ element }) =>
    Stream.callback<never>(() =>
      Effect.acquireRelease(
        Effect.sync(() => {
          mirror(element)
          const observer = new MutationObserver(() => mirror(element))
          observer.observe(element, { attributes: true, attributeFilter: ["class"] })

          return observer
        }),
        (observer) =>
          Effect.sync(() => {
            observer.disconnect()
            unmirror()
          })
      ).pipe(Effect.flatMap(() => Effect.never))
    )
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
      h.DataAttribute("color-scheme", scheme),
      ...(props.scope === "element" ? [] : [h.OnMount(Mount.mapMessage(ThemeDocument(), Function.absurd<M>))])
    ],
    props.children
  )
}

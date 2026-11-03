import React, { useCallback, useEffect, useRef, useState } from "react"
import useBaseUrl from "@docusaurus/useBaseUrl"
import { useColorMode } from "@docusaurus/theme-common"
import styles from "./Site.module.css"

type Choice = { readonly label: string; readonly options: ReadonlyArray<string> }

const choices: Readonly<Record<string, Choice>> = {
  theme: { label: "Theme", options: ["Mantine", "Grape", "Compact"] },
  scheme: { label: "Scheme", options: ["light", "dark"] },
  width: { label: "Width", options: ["desktop", "phone"] }
}

const Picker = ({
  name,
  value,
  choose
}: {
  readonly name: string
  readonly value: string
  readonly choose: (value: string) => void
}) => {
  const choice = choices[name]
  if (choice === undefined) return null

  return (
    <div className={styles.picker} role="radiogroup" aria-label={choice.label}>
      {choice.options.map((option) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={option === value}
          className={option === value ? styles.pickOn : styles.pick}
          onClick={() => choose(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

const fitHeight = (frame: HTMLIFrameElement, body: HTMLElement) => {
  frame.style.height = `${Math.max(body.scrollHeight, 80)}px`
}

const observes = (view: Window | null): view is Window & typeof globalThis => view !== null && "ResizeObserver" in view

const followContent = (frame: HTMLIFrameElement): (() => void) => {
  const body = frame.contentDocument?.body
  const view = frame.contentWindow
  if (body === undefined || body === null) return () => undefined
  if (!observes(view)) return () => undefined
  const observer = new view.ResizeObserver(() => view.requestAnimationFrame(() => fitHeight(frame, body)))
  observer.observe(body)

  return () => observer.disconnect()
}

export const Example = ({
  story,
  caption,
  height
}: {
  readonly story: string
  readonly caption?: string
  readonly height?: number
}) => {
  const [theme, setTheme] = useState("Mantine")
  const { colorMode } = useColorMode()
  const [scheme, setScheme] = useState<string>(colorMode)
  const [width, setWidth] = useState("desktop")
  const frame = useRef<HTMLIFrameElement>(null)
  const base = useBaseUrl("/storybook/iframe.html")
  const source = `${base}?id=${story}&viewMode=story&embed=true&globals=theme:${theme};scheme:${scheme}`

  const stop = useRef<() => void>(() => undefined)
  const loaded = useCallback(() => {
    stop.current()
    if (frame.current === null || height !== undefined) return
    stop.current = followContent(frame.current)
  }, [height])

  useEffect(() => () => stop.current(), [])
  useEffect(() => setScheme(colorMode), [colorMode])

  return (
    <figure className={styles.example}>
      <div className={styles.bar}>
        <figcaption>{caption ?? "Live example"}</figcaption>
        <div className={styles.pickers}>
          <Picker name="theme" value={theme} choose={setTheme} />
          <Picker name="scheme" value={scheme} choose={setScheme} />
          <Picker name="width" value={width} choose={setWidth} />
        </div>
      </div>
      <div className={width === "phone" ? styles.phoneStage : styles.stage}>
        <iframe
          ref={frame}
          key={source}
          title={caption ?? story}
          className={width === "phone" ? styles.phone : styles.frame}
          src={source}
          style={height === undefined ? undefined : { height: `${height}px` }}
          onLoad={loaded}
        />
      </div>
      <a className={styles.open} href={`${useBaseUrl("/storybook/")}?path=/story/${story}`}>
        Open in Storybook
      </a>
    </figure>
  )
}

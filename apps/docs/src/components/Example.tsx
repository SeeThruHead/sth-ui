import React, { useEffect, useRef, useState } from "react"
import useBaseUrl from "@docusaurus/useBaseUrl"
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

const fitHeight = (frame: HTMLIFrameElement | null) => {
  const body = frame?.contentDocument?.body
  if (frame === null || body === undefined || body === null) return
  frame.style.height = `${Math.max(body.scrollHeight, 80)}px`
}

export const Example = ({ story, caption }: { readonly story: string; readonly caption?: string }) => {
  const [theme, setTheme] = useState("Mantine")
  const [scheme, setScheme] = useState("light")
  const [width, setWidth] = useState("desktop")
  const frame = useRef<HTMLIFrameElement>(null)
  const base = useBaseUrl("/storybook/iframe.html")
  const source = `${base}?id=${story}&viewMode=story&globals=theme:${theme};scheme:${scheme}`

  useEffect(() => {
    const timer = window.setInterval(() => fitHeight(frame.current), 500)
    return () => window.clearInterval(timer)
  }, [source, width])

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
          onLoad={() => fitHeight(frame.current)}
        />
      </div>
      <a className={styles.open} href={`${useBaseUrl("/storybook/")}?path=/story/${story}`}>
        Open in Storybook
      </a>
    </figure>
  )
}

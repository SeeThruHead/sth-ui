import { JsonViewer } from "./JsonViewer/JsonViewer.ts"
import type { JsonViewerConfig } from "./JsonViewer/JsonViewer.ts"

export type HighlightComponents = {
  readonly JsonViewer?: JsonViewerConfig
}

export type HighlightConfig = { readonly components?: HighlightComponents }

export const createHighlight = (config: HighlightConfig = {}) => {
  const components = config.components ?? {}

  return {
    JsonViewer: JsonViewer(components)
  }
}

export type Highlight = ReturnType<typeof createHighlight>

export const highlight = createHighlight()

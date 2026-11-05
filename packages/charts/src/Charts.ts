import { Sparkline } from "./Sparkline/Sparkline.ts"
import type { SparklineConfig } from "./Sparkline/Sparkline.ts"

export type ChartsComponents = {
  readonly Sparkline?: SparklineConfig
}

export type ChartsConfig = { readonly components?: ChartsComponents }

export const createCharts = (config: ChartsConfig = {}) => {
  const components = config.components ?? {}

  return {
    Sparkline: Sparkline(components)
  }
}

export type Charts = ReturnType<typeof createCharts>

export const charts = createCharts()

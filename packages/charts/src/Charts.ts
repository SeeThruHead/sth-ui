import { DonutChart } from "./DonutChart/DonutChart.ts"
import type { DonutChartConfig } from "./DonutChart/DonutChart.ts"
import { Sparkline } from "./Sparkline/Sparkline.ts"
import type { SparklineConfig } from "./Sparkline/Sparkline.ts"

export type ChartsComponents = {
  readonly Sparkline?: SparklineConfig
  readonly DonutChart?: DonutChartConfig
}

export type ChartsConfig = { readonly components?: ChartsComponents }

export const createCharts = (config: ChartsConfig = {}) => {
  const components = config.components ?? {}

  return {
    Sparkline: Sparkline(components),
    DonutChart: DonutChart(components)
  }
}

export type Charts = ReturnType<typeof createCharts>

export const charts = createCharts()

import { AreaChart } from "./AreaChart/AreaChart.ts"
import type { AreaChartConfig } from "./AreaChart/AreaChart.ts"
import { DonutChart } from "./DonutChart/DonutChart.ts"
import type { DonutChartConfig } from "./DonutChart/DonutChart.ts"
import { LineChart } from "./LineChart/LineChart.ts"
import type { LineChartConfig } from "./LineChart/LineChart.ts"
import { PieChart } from "./PieChart/PieChart.ts"
import type { PieChartConfig } from "./PieChart/PieChart.ts"
import { Sparkline } from "./Sparkline/Sparkline.ts"
import type { SparklineConfig } from "./Sparkline/Sparkline.ts"

export type ChartsComponents = {
  readonly Sparkline?: SparklineConfig
  readonly DonutChart?: DonutChartConfig
  readonly PieChart?: PieChartConfig
  readonly LineChart?: LineChartConfig
  readonly AreaChart?: AreaChartConfig
}

export type ChartsConfig = { readonly components?: ChartsComponents }

export const createCharts = (config: ChartsConfig = {}) => {
  const components = config.components ?? {}

  return {
    Sparkline: Sparkline(components),
    DonutChart: DonutChart(components),
    PieChart: PieChart(components),
    LineChart: LineChart(components),
    AreaChart: AreaChart(components)
  }
}

export type Charts = ReturnType<typeof createCharts>

export const charts = createCharts()

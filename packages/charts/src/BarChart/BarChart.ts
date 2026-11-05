import * as stylex from "@stylexjs/stylex"
import { Array as Arr } from "effect"
import type { Html, HtmlBuilder } from "foldkit/html"
import { stylesApi, sx, withDefaults } from "@sth-ui/core/styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "@sth-ui/core/styles/StylesApi.ts"
import { numberAt, stackedBands, yFraction } from "../grid/grid.ts"
import type { Band } from "../grid/grid.ts"
import { colorOf, gridView } from "../grid/gridView.ts"
import type { GridInput, GridOptions, GridPart } from "../grid/gridView.ts"

export type { ChartRow, ChartSeries } from "../grid/grid.ts"

export type BarChartPart = GridPart | "bar"

export type BarChartType = "default" | "stacked" | "percent"

export type BarChartOptions = Omit<GridOptions, "withDots"> & {
  readonly type?: BarChartType
  readonly fillOpacity?: number
  readonly maxBarWidth?: number
}

export type BarChartProps = BarChartOptions & GridInput & StylesApiProps<BarChartPart>

export type BarChartConfig = ComponentConfig<BarChartOptions, BarChartPart>

const styles = stylex.create({
  group: {
    position: "absolute",
    top: 0,
    bottom: 0,
    display: "flex",
    justifyContent: "center",
    gap: "4px",
    pointerEvents: "none"
  },
  column: { position: "relative", flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0 },
  bar: {
    position: "absolute",
    left: 0,
    right: 0,
    opacity: { default: 1, ":is([data-dimmed])": 0.1 }
  }
})

const percentText = (value: number) => `${(value * 100).toFixed(0)}%`

const span = (low: number, high: number, ticks: ReadonlyArray<number>) => ({
  top: `${Math.min(yFraction(low, ticks), yFraction(high, ticks)) * 100}%`,
  bottom: `${(1 - Math.max(yFraction(low, ticks), yFraction(high, ticks))) * 100}%`
})

export const BarChart =
  (config: { readonly BarChart?: BarChartConfig }) =>
  <M>(h: HtmlBuilder<M>, input: BarChartProps): Html => {
    const props = withDefaults(config.BarChart, input)
    const getStyles = stylesApi<M, BarChartPart>(h, props, config.BarChart, "root")
    const type = props.type ?? "default"
    const stacked = type !== "default"
    const count = props.data.length
    const bands = stackedBands(props.data, props.series, type === "percent")
    const opacity = String(props.fillOpacity ?? 1)
    const bar = (seriesIndex: number, color: string, low: number, high: number, ticks: ReadonlyArray<number>) =>
      h.div(
        [
          ...getStyles("bar", styles.bar),
          h.Style({ ...span(low, high, ticks), backgroundColor: color, fillOpacity: opacity, opacity }),
          h.DataAttribute("series", String(seriesIndex))
        ],
        []
      )
    const column = (children: ReadonlyArray<Html>) =>
      h.div(
        [
          ...sx(h, styles.column),
          ...(props.maxBarWidth === undefined ? [] : [h.Style({ maxWidth: `${props.maxBarWidth}px` })])
        ],
        children
      )
    const groupAt = (index: number, children: ReadonlyArray<Html>) =>
      h.div(
        [
          ...sx(h, styles.group),
          h.Style({ left: `${((index + 0.1) / count) * 100}%`, width: `${(0.8 / count) * 100}%` })
        ],
        children
      )
    const stackedBars = (ticks: ReadonlyArray<number>) =>
      props.data.map((_row, index) =>
        groupAt(index, [
          column(
            Arr.zip(props.series, bands).map(([series, band], seriesIndex) => {
              const entry: Band = Arr.getUnsafe(band, index)

              return bar(seriesIndex, colorOf(series), entry.low, entry.high, ticks)
            })
          )
        ])
      )
    const groupedBars = (ticks: ReadonlyArray<number>) =>
      props.data.map((row, index) =>
        groupAt(
          index,
          props.series.map((series, seriesIndex) =>
            column([bar(seriesIndex, colorOf(series), 0, numberAt(row, series.name) ?? 0, ticks)])
          )
        )
      )

    return gridView(h, getStyles, props, {
      values: stacked
        ? bands.flatMap((band) => band.map((entry) => entry.high))
        : props.data.flatMap((row) => props.series.flatMap((series) => numberAt(row, series.name) ?? [])),
      ...(type === "percent" ? { ticks: [0, 0.25, 0.5, 0.75, 1], tickFormat: percentText } : {}),
      band: true,
      svg: () => [],
      overlay: (ticks) => (stacked ? stackedBars(ticks) : groupedBars(ticks))
    })
  }

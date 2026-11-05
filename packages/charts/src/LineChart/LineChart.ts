import * as stylex from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import { setVars, stylesApi, sx, withDefaults } from "@sth-ui/core/styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "@sth-ui/core/styles/StylesApi.ts"
import { themeColor } from "@sth-ui/core/theme/accent.ts"
import { colors } from "@sth-ui/core/theme/tokens.stylex.ts"
import { chartLegend, chartTooltip, legendHover } from "../shared/chartParts.ts"
import type { ChartLegendPart, ChartTooltipPart } from "../shared/chartParts.ts"
import { linePath } from "../shared/geometry.ts"
import type { CurveType } from "../shared/geometry.ts"
import { numberAt, seriesPoints, valueTicks, xFraction, yFraction } from "../grid/grid.ts"
import type { ChartRow, ChartSeries } from "../grid/grid.ts"
import { gridHover, tickThinning } from "../grid/gridHover.ts"
import { gridVars } from "../grid/grid.stylex.ts"

export type { ChartRow, ChartSeries } from "../grid/grid.ts"

export type LineChartPart =
  | "root"
  | "line"
  | "axis"
  | "axisLabel"
  | "grid"
  | "referenceLine"
  | ChartTooltipPart
  | ChartLegendPart

export type ReferenceLine = { readonly y: number; readonly label?: string; readonly color?: string }

export type LineChartOptions = {
  readonly withXAxis?: boolean
  readonly withYAxis?: boolean
  readonly withTooltip?: boolean
  readonly withLegend?: boolean
  readonly withDots?: boolean
  readonly tickLine?: "x" | "y" | "xy" | "none"
  readonly gridAxis?: "x" | "y" | "xy" | "none"
  readonly strokeDasharray?: string
  readonly strokeWidth?: number
  readonly curveType?: CurveType
  readonly connectNulls?: boolean
  readonly fillOpacity?: number
  readonly textColor?: string
  readonly gridColor?: string
  readonly unit?: string
}

export type LineChartProps = LineChartOptions &
  StylesApiProps<LineChartPart> & {
    readonly data: ReadonlyArray<ChartRow>
    readonly dataKey: string
    readonly series: ReadonlyArray<ChartSeries>
    readonly valueFormatter?: (value: number) => string
    readonly xAxisLabel?: string
    readonly yAxisLabel?: string
    readonly referenceLines?: ReadonlyArray<ReferenceLine>
  }

export type LineChartConfig = ComponentConfig<LineChartOptions, LineChartPart>

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    boxSizing: "border-box",
    paddingBlock: "5px",
    paddingInline: "5px",
    fontSize: "12px",
    color: gridVars.text,
    [gridVars.text]: colors.dimmed,
    [gridVars.grid]: "light-dark(rgba(173, 181, 189, 0.6), rgba(105, 105, 105, 0.6))"
  },
  body: { flexGrow: 1, display: "grid", minHeight: 0 },
  cell: { position: "relative", minWidth: 0, minHeight: 0 },
  plot: { position: "relative", minWidth: 0, minHeight: 0, gridColumn: 2, gridRow: 1 },
  svg: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible" },
  grid: { stroke: gridVars.grid },
  yTick: {
    position: "absolute",
    right: "16px",
    transform: "translateY(-50%)",
    whiteSpace: "nowrap",
    lineHeight: 1
  },
  xTick: { position: "absolute", top: "12px", transform: "translateX(-50%)", whiteSpace: "nowrap", lineHeight: 1 },
  yTickLine: {
    position: "absolute",
    right: 0,
    width: "6px",
    height: 0,
    borderTopWidth: "1px",
    borderTopStyle: "solid",
    borderTopColor: gridVars.grid
  },
  xTickLine: {
    position: "absolute",
    top: 0,
    width: 0,
    height: "6px",
    borderLeftWidth: "1px",
    borderLeftStyle: "solid",
    borderLeftColor: gridVars.grid
  },
  line: { fill: "none", strokeOpacity: { default: 1, ":is([data-dimmed])": 0.5 } },
  dot: {
    position: "absolute",
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    opacity: { default: 1, ":is([data-dimmed])": 0 }
  },
  dotActive: {
    width: { default: "7px", ":is([data-active])": "10px" },
    height: { default: "7px", ":is([data-active])": "10px" }
  },
  cursor: {
    position: "absolute",
    top: 0,
    bottom: 0,
    display: "none",
    width: 0,
    borderLeftWidth: "1px",
    borderLeftStyle: "dashed",
    borderLeftColor: gridVars.grid,
    pointerEvents: "none"
  },
  axisLabel: { position: "absolute", whiteSpace: "nowrap", lineHeight: 1 },
  xAxisLabel: { left: "50%", bottom: 0, transform: "translateX(-50%)" },
  yAxisLabel: { left: 0, top: "50%", transform: "rotate(-90deg) translateX(50%)", transformOrigin: "left top" },
  reference: { position: "absolute", left: 0, right: 0, height: 0, borderTopWidth: "1px", borderTopStyle: "solid" },
  referenceLabel: { position: "absolute", left: "5px", bottom: "4px", whiteSpace: "nowrap", lineHeight: 1 }
})

const colorOf = (series: ChartSeries) => themeColor(series.color)

const shows = (axis: string, which: "x" | "y") => axis === which || axis === "xy"

const colorVars = (props: LineChartProps) =>
  setVars(
    ...(props.textColor === undefined ? [] : [[gridVars.text, themeColor(props.textColor)] as const]),
    ...(props.gridColor === undefined ? [] : [[gridVars.grid, themeColor(props.gridColor)] as const])
  )

export const LineChart =
  (config: { readonly LineChart?: LineChartConfig }) =>
  <M>(h: HtmlBuilder<M>, input: LineChartProps): Html => {
    const props = withDefaults(config.LineChart, input)
    const getStyles = stylesApi<M, LineChartPart>(h, props, config.LineChart, "root")
    const withXAxis = props.withXAxis !== false
    const withYAxis = props.withYAxis !== false
    const tickLine = props.tickLine ?? "y"
    const gridAxis = props.gridAxis ?? "x"
    const dash = props.strokeDasharray ?? "5 5"
    const ticks = valueTicks(props.data, props.series)
    const count = props.data.length
    const format = props.valueFormatter ?? String
    const unit = props.unit ?? ""
    const yTicks = withYAxis
      ? ticks.flatMap((tick) => {
          const top = `${yFraction(tick, ticks) * 100}%`

          return [
            h.span(
              [...getStyles("axis", styles.yTick), h.Style({ top }), h.DataAttribute("y-tick", "")],
              [`${format(tick)}${unit}`]
            ),
            ...(shows(tickLine, "y") ? [h.span([...sx(h, styles.yTickLine), h.Style({ top })], [])] : [])
          ]
        })
      : []
    const xTicks = withXAxis
      ? props.data.flatMap((row, index) => {
          const left = `${xFraction(index, count) * 100}%`

          return [
            h.span(
              [...getStyles("axis", styles.xTick), h.Style({ left }), h.DataAttribute("x-tick", "")],
              [String(row[props.dataKey])]
            ),
            ...(shows(tickLine, "x") ? [h.span([...sx(h, styles.xTickLine), h.Style({ left })], [])] : [])
          ]
        })
      : []
    const gridLines = [
      ...(shows(gridAxis, "x")
        ? ticks.map((tick) => {
            const y = String(yFraction(tick, ticks) * 100)

            return h.line(
              [
                ...getStyles("grid", styles.grid),
                h.Attribute("x1", "0"),
                h.Attribute("x2", "100"),
                h.Attribute("y1", y),
                h.Attribute("y2", y),
                h.Attribute("stroke-dasharray", dash),
                h.Attribute("vector-effect", "non-scaling-stroke")
              ],
              []
            )
          })
        : []),
      ...(shows(gridAxis, "y")
        ? props.data.map((_row, index) => {
            const x = String(xFraction(index, count) * 100)

            return h.line(
              [
                ...getStyles("grid", styles.grid),
                h.Attribute("x1", x),
                h.Attribute("x2", x),
                h.Attribute("y1", "0"),
                h.Attribute("y2", "100"),
                h.Attribute("stroke-dasharray", dash),
                h.Attribute("vector-effect", "non-scaling-stroke")
              ],
              []
            )
          })
        : [])
    ]
    const lines = props.series.flatMap((series, index) =>
      seriesPoints(props.data, series.name, ticks, props.connectNulls !== false).map((points) =>
        h.path(
          [
            ...getStyles("line", styles.line),
            h.Attribute("d", linePath(points, props.curveType ?? "monotone")),
            h.Style({ stroke: colorOf(series), opacity: String(props.fillOpacity ?? 1) }),
            h.Attribute("stroke-width", String(props.strokeWidth ?? 2)),
            ...(series.strokeDasharray === undefined ? [] : [h.Attribute("stroke-dasharray", series.strokeDasharray)]),
            h.Attribute("vector-effect", "non-scaling-stroke"),
            h.DataAttribute("series", String(index))
          ],
          []
        )
      )
    )
    const dots =
      props.withDots === false
        ? []
        : props.series.flatMap((series, index) =>
            seriesPoints(props.data, series.name, ticks, true).flatMap((points) =>
              points.map((point) =>
                h.span(
                  [
                    ...sx(h, styles.dot, styles.dotActive),
                    h.Style({ left: `${point.x}%`, top: `${point.y}%`, backgroundColor: colorOf(series) }),
                    h.DataAttribute("series", String(index)),
                    h.DataAttribute("dot-index", String(point.index))
                  ],
                  []
                )
              )
            )
          )
    const references = (props.referenceLines ?? []).map((reference) => {
      const color = reference.color === undefined ? gridVars.grid : themeColor(reference.color)

      return h.div(
        [
          ...getStyles("referenceLine", styles.reference),
          h.Style({
            top: `${yFraction(reference.y, ticks) * 100}%`,
            borderTopColor: String(color),
            color: String(color)
          })
        ],
        reference.label === undefined ? [] : [h.span(sx(h, styles.referenceLabel), [reference.label])]
      )
    })
    const tooltips =
      props.withTooltip === false
        ? []
        : props.data.map((row, index) =>
            chartTooltip(h, getStyles, {
              label: String(row[props.dataKey]),
              key: String(index),
              format: (value) => `${format(value)}${unit}`,
              items: props.series.flatMap((series) => {
                const value = numberAt(row, series.name)

                return value === null ? [] : [{ name: series.label ?? series.name, value, color: colorOf(series) }]
              })
            })
          )
    const xRow = withXAxis ? 30 + (props.xAxisLabel === undefined ? 0 : 30) : 0

    return h.div(
      [...getStyles("root", styles.root, colorVars(props)), h.Dir("ltr"), legendHover(h)],
      [
        ...(props.withLegend === true
          ? [
              chartLegend(
                h,
                getStyles,
                props.series.map((series) => ({ name: series.label ?? series.name, value: 0, color: colorOf(series) })),
                "top"
              )
            ]
          : []),
        h.div(
          [
            ...sx(h, styles.body),
            h.Style({ gridTemplateColumns: `${withYAxis ? 60 : 0}px 1fr`, gridTemplateRows: `1fr ${xRow}px` })
          ],
          [
            h.div(
              [...sx(h, styles.cell), h.Style({ gridColumn: "1", gridRow: "1" })],
              [
                ...yTicks,
                ...(props.yAxisLabel === undefined
                  ? []
                  : [h.span(getStyles("axisLabel", styles.axisLabel, styles.yAxisLabel), [props.yAxisLabel])])
              ]
            ),
            h.div(
              [
                ...sx(h, styles.plot),
                h.DataAttribute("plot", ""),
                h.DataAttribute("count", String(count)),
                gridHover(h)
              ],
              [
                h.svg(
                  [
                    ...sx(h, styles.svg),
                    h.Attribute("viewBox", "0 0 100 100"),
                    h.Attribute("preserveAspectRatio", "none"),
                    h.AriaHidden(true)
                  ],
                  [...gridLines, ...lines]
                ),
                ...references,
                ...dots,
                h.div([...sx(h, styles.cursor), h.DataAttribute("cursor", "")], []),
                ...tooltips
              ]
            ),
            h.div(
              [...sx(h, styles.cell), h.Style({ gridColumn: "2", gridRow: "2" }), tickThinning(h)],
              [
                ...xTicks,
                ...(props.xAxisLabel === undefined
                  ? []
                  : [h.span(getStyles("axisLabel", styles.axisLabel, styles.xAxisLabel), [props.xAxisLabel])])
              ]
            )
          ]
        )
      ]
    )
  }

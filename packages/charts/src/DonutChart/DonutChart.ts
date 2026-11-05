import * as stylex from "@stylexjs/stylex"
import type { Html, HtmlBuilder } from "foldkit/html"
import { setVars, stylesApi, sx, withDefaults } from "@sth-ui/core/styles/StylesApi.ts"
import type { ComponentConfig, StylesApiProps } from "@sth-ui/core/styles/StylesApi.ts"
import { themeColor } from "@sth-ui/core/theme/accent.ts"
import { colors, fontSize } from "@sth-ui/core/theme/tokens.stylex.ts"
import { labelText, sectors } from "../pie/pie.ts"
import type { LabelsType, PieCell } from "../pie/pie.ts"
import { chartHover, chartLegend, chartTooltip } from "../shared/chartParts.ts"
import type { ChartLegendPart, ChartTooltipPart } from "../shared/chartParts.ts"
import { donutVars } from "./DonutChart.stylex.ts"

export type DonutChartCell = PieCell

export type DonutChartPart = "root" | "label" | ChartTooltipPart | ChartLegendPart

export type DonutChartOptions = {
  readonly withTooltip?: boolean
  readonly withLegend?: boolean
  readonly withLabels?: boolean
  readonly withLabelsLine?: boolean
  readonly labelsType?: LabelsType
  readonly strokeColor?: string
  readonly labelColor?: string
  readonly paddingAngle?: number
  readonly thickness?: number
  readonly size?: number
  readonly strokeWidth?: number
  readonly startAngle?: number
  readonly endAngle?: number
  readonly tooltipDataSource?: "segment" | "all"
}

export type DonutChartProps = DonutChartOptions &
  StylesApiProps<DonutChartPart> & {
    readonly data: ReadonlyArray<DonutChartCell>
    readonly chartLabel?: string | number
    readonly valueFormatter?: (value: number) => string
  }

export type DonutChartConfig = ComponentConfig<DonutChartOptions, DonutChartPart>

const styles = stylex.create({
  root: {
    position: "relative",
    width: donutVars.size,
    minWidth: donutVars.size,
    height: donutVars.size,
    minHeight: donutVars.size,
    [donutVars.strokeColor]: colors.body,
    [donutVars.labelsColor]: colors.dimmed
  },
  svg: { display: "block", overflow: "visible", outline: "none" },
  label: { fill: colors.text, fontSize: fontSize.sm },
  segment: { stroke: donutVars.strokeColor, transitionProperty: "fill-opacity", transitionDuration: "150ms" },
  sectorLabel: { fill: donutVars.labelsColor, fontSize: "12px" },
  labelLine: { stroke: donutVars.labelsColor, fill: "none" }
})

const chartVars = (props: DonutChartProps, size: number) =>
  setVars(
    [donutVars.size, `${size}px`],
    ...(props.strokeColor === undefined ? [] : [[donutVars.strokeColor, themeColor(props.strokeColor)] as const]),
    ...(props.labelColor === undefined ? [] : [[donutVars.labelsColor, themeColor(props.labelColor)] as const])
  )

export const DonutChart =
  (config: { readonly DonutChart?: DonutChartConfig }) =>
  <M>(h: HtmlBuilder<M>, input: DonutChartProps): Html => {
    const props = withDefaults(config.DonutChart, input)
    const getStyles = stylesApi<M, DonutChartPart>(h, props, config.DonutChart, "root")
    const size = props.size ?? 160
    const withLabels = props.withLabels === true
    const withLegend = props.withLegend === true
    const box = size + (withLabels ? 80 : 0)
    const chartSize = box + (withLegend ? 80 : 0)
    const centre = box / 2
    const laid = sectors(props.data, {
      cx: centre,
      cy: centre,
      innerRadius: size / 2 - (props.thickness ?? 20),
      outerRadius: size / 2,
      startAngle: props.startAngle ?? 0,
      endAngle: props.endAngle ?? 360,
      paddingAngle: props.paddingAngle ?? 0
    })
    const format = props.valueFormatter ?? String
    const items = props.data.map((cell) => ({ ...cell, color: themeColor(cell.color) }))
    const tooltips = (() => {
      if (props.withTooltip === false) return []
      if (props.tooltipDataSource !== "segment") return [chartTooltip(h, getStyles, { items, key: "all", format })]

      return items.map((item, index) => chartTooltip(h, getStyles, { items: [item], key: String(index), format }))
    })()
    const labels = withLabels
      ? laid.flatMap((sector) => [
          ...(props.withLabelsLine === false
            ? []
            : [h.path([...sx(h, styles.labelLine), h.Attribute("d", sector.line)], [])]),
          h.text(
            [
              ...sx(h, styles.sectorLabel),
              h.Attribute("x", String(sector.label.x)),
              h.Attribute("y", String(sector.label.y)),
              h.Attribute("text-anchor", sector.label.anchor),
              h.Attribute("dominant-baseline", "central")
            ],
            [labelText(sector, props.labelsType ?? "value", props.valueFormatter)]
          )
        ])
      : []

    return h.div(
      [...getStyles("root", styles.root, chartVars(props, chartSize)), chartHover(h)],
      [
        h.svg(
          [
            ...sx(h, styles.svg),
            h.Attribute("width", String(box)),
            h.Attribute("height", String(box)),
            h.Attribute("viewBox", `0 0 ${box} ${box}`),
            h.Role("img")
          ],
          [
            ...laid.map((sector) =>
              h.path(
                [
                  ...sx(h, styles.segment),
                  h.Attribute("d", sector.path),
                  h.Style({ fill: themeColor(sector.cell.color) }),
                  h.Attribute("stroke-width", String(props.strokeWidth ?? 1)),
                  h.DataAttribute("segment", String(sector.index))
                ],
                []
              )
            ),
            ...labels,
            ...(props.chartLabel === undefined
              ? []
              : [
                  h.text(
                    [
                      ...getStyles("label", styles.label),
                      h.Attribute("x", "50%"),
                      h.Attribute("y", "50%"),
                      h.Attribute("text-anchor", "middle"),
                      h.Attribute("dominant-baseline", "middle")
                    ],
                    [String(props.chartLabel)]
                  )
                ])
          ]
        ),
        ...(withLegend ? [chartLegend(h, getStyles, items)] : []),
        ...tooltips
      ]
    )
  }

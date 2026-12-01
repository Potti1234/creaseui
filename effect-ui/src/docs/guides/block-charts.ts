import type { Html } from '@effect/ui/html'
import type { EChartsOption } from 'echarts/types/dist/shared'

import { EChart } from '#components'
import * as Chart from '../../behaviors/chart'
import { DocsMessage } from '../types'
import type { SerializedNode } from './tutorial-static'

// Demo series match the dashboard fixtures in src/demo/blocks.
const HOSTS = {
  activationSpark: 'tailwind-activation-spark',
  cohortConversion: 'tailwind-cohort-conversion',
  conversionSpark: 'tailwind-conversion-spark',
  executiveCustomers: 'tailwind-executive-customers',
  executiveRevenue: 'tailwind-executive-revenue',
  featuredVisitors: 'tailwind-featured-visitors',
  projectBurndown: 'tailwind-project-burndown',
  projectProgress: 'tailwind-project-progress',
  revenueSpark: 'tailwind-revenue-spark',
  serviceLatency: 'tailwind-service-latency',
  serviceRequests: 'tailwind-service-requests',
  sessionSpark: 'tailwind-session-spark',
} as const

const lineOption = (
  theme: Chart.ChartTheme,
  data: ReadonlyArray<number>,
  labels: ReadonlyArray<string>,
  name: string,
): EChartsOption => ({
  grid: Chart.compactGrid(),
  series: [
    {
      areaStyle: {
        color: Chart.areaGradient(theme.chart1, { from: 0.38, to: 0.03 }),
      },
      data: [...data],
      itemStyle: { color: theme.chart1 },
      lineStyle: { color: theme.chart1, width: 2 },
      name,
      showSymbol: false,
      smooth: 0.4,
      type: 'line',
    },
  ],
  tooltip: Chart.tooltipOptions(theme),
  xAxis: Chart.categoryAxis(theme, labels),
  yAxis: Chart.valueAxis(theme),
})

const barOption = (
  theme: Chart.ChartTheme,
  data: ReadonlyArray<number>,
  labels: ReadonlyArray<string>,
  name: string,
): EChartsOption => ({
  grid: Chart.compactGrid(),
  series: [
    {
      data: [...data],
      itemStyle: { borderRadius: 4, color: theme.chart2 },
      name,
      type: 'bar',
    },
  ],
  tooltip: Chart.tooltipOptions(theme),
  xAxis: Chart.categoryAxis(theme, labels, { boundaryGap: true }),
  yAxis: Chart.valueAxis(theme),
})

Chart.registerChart(HOSTS.executiveRevenue, theme =>
  lineOption(
    theme,
    [42, 48, 45, 57, 63, 68, 74, 82],
    ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8'],
    'Revenue',
  ),
)
Chart.registerChart(HOSTS.executiveCustomers, theme =>
  barOption(theme, [18, 26, 31, 39], ['W1', 'W2', 'W3', 'W4'], 'New accounts'),
)
Chart.registerChart(HOSTS.featuredVisitors, (theme): EChartsOption => ({
  grid: Chart.compactGrid({ bottom: 42 }),
  legend: Chart.legendOptions(theme),
  series: [
    {
      areaStyle: { color: Chart.colorWithOpacity(theme.chart1, 0.22) },
      data: [222, 360, 285, 520, 405, 590, 470, 635, 510, 680, 560, 735],
      itemStyle: { color: theme.chart1 },
      lineStyle: { color: theme.chart1, width: 2 },
      name: 'Desktop',
      showSymbol: false,
      smooth: 0.35,
      type: 'line',
    },
    {
      areaStyle: { color: Chart.colorWithOpacity(theme.chart2, 0.18) },
      data: [150, 230, 190, 340, 285, 390, 330, 455, 370, 480, 410, 520],
      itemStyle: { color: theme.chart2 },
      lineStyle: { color: theme.chart2, width: 2 },
      name: 'Mobile',
      showSymbol: false,
      smooth: 0.35,
      type: 'line',
    },
  ],
  tooltip: Chart.tooltipOptions(theme),
  xAxis: Chart.categoryAxis(theme, [
    'Apr 1',
    'Apr 15',
    'May 1',
    'May 15',
    'Jun 1',
    'Jun 15',
    'Jul 1',
    'Jul 15',
    'Aug 1',
    'Aug 15',
    'Sep 1',
    'Sep 15',
  ]),
  yAxis: Chart.valueAxis(theme, { showLabels: true }),
}))
Chart.registerChart(HOSTS.cohortConversion, theme =>
  lineOption(
    theme,
    [1.1, 1.3, 1.25, 1.48, 1.42, 1.61, 1.57, 1.67],
    ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
    'Conversion',
  ),
)
Chart.registerChart(HOSTS.projectBurndown, theme =>
  lineOption(
    theme,
    [120, 113, 96, 88, 75, 61, 47, 38],
    ['D1', 'D3', 'D5', 'D7', 'D9', 'D11', 'D13', 'D15'],
    'Remaining points',
  ),
)
Chart.registerChart(HOSTS.projectProgress, (theme): EChartsOption => ({
  series: [
    {
      data: [
        { itemStyle: { color: theme.chart1 }, name: 'Complete', value: 68 },
        {
          itemStyle: {
            color: Chart.colorWithOpacity(theme.mutedForeground, 0.12),
          },
          name: 'Remaining',
          value: 32,
        },
      ],
      label: { show: false },
      radius: ['56%', '78%'],
      silent: true,
      type: 'pie',
    },
  ],
  tooltip: Chart.tooltipOptions(theme, { trigger: 'item' }),
}))
Chart.registerChart(HOSTS.serviceRequests, theme =>
  lineOption(
    theme,
    [18, 22, 21, 25, 29, 27, 32, 28],
    ['00', '08', '16', '24', '32', '40', '48', '56'],
    'Requests',
  ),
)
Chart.registerChart(HOSTS.serviceLatency, theme =>
  barOption(
    theme,
    [120, 142, 184, 151],
    ['00', '15', '30', '45'],
    'P95 latency',
  ),
)

const sparkOption = (
  theme: Chart.ChartTheme,
  data: ReadonlyArray<number>,
  color: string,
): EChartsOption => ({
  grid: { bottom: 2, left: 2, right: 2, top: 2 },
  series: [
    {
      areaStyle: { color: Chart.colorWithOpacity(color, 0.16) },
      data: [...data],
      itemStyle: { color },
      lineStyle: { color, width: 1.5 },
      showSymbol: false,
      smooth: 0.5,
      type: 'line',
    },
  ],
  tooltip: { show: false },
  xAxis: { boundaryGap: false, show: false, type: 'category' },
  yAxis: { show: false, type: 'value' },
})

Chart.registerChart(HOSTS.revenueSpark, theme =>
  sparkOption(
    theme,
    [38, 42, 40, 48, 46, 55, 52, 61, 58, 66, 63, 74],
    theme.chart1,
  ),
)
Chart.registerChart(HOSTS.sessionSpark, theme =>
  sparkOption(
    theme,
    [30, 34, 32, 38, 36, 41, 39, 45, 44, 48, 46, 52],
    theme.chart2,
  ),
)
Chart.registerChart(HOSTS.conversionSpark, theme =>
  sparkOption(
    theme,
    [4.1, 3.9, 4.0, 3.7, 3.8, 3.6, 3.7, 3.5, 3.6, 3.4, 3.5, 3.4],
    theme.chart3,
  ),
)
Chart.registerChart(HOSTS.activationSpark, theme =>
  sparkOption(
    theme,
    [33, 35, 34, 36, 38, 37, 39, 40, 39, 41, 42, 44],
    theme.chart4,
  ),
)

const AREA_HOST = 'tailwind-block-chart-area'
const BAR_HOST = 'tailwind-block-chart-bar'
const LINE_HOST = 'tailwind-block-chart-line'
const PIE_HOST = 'tailwind-block-chart-pie'
const RADAR_HOST = 'tailwind-block-chart-radar'
const RADIAL_HOST = 'tailwind-block-chart-radial'

const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']

Chart.registerChart(AREA_HOST, (theme): EChartsOption => ({
  grid: Chart.compactGrid(),
  series: [
    {
      areaStyle: {
        color: Chart.areaGradient(theme.chart1, { from: 0.42, to: 0.03 }),
      },
      data: [186, 245, 218, 312, 286, 354],
      itemStyle: { color: theme.chart1 },
      lineStyle: { color: theme.chart1, width: 2 },
      name: 'Revenue',
      showSymbol: false,
      smooth: 0.4,
      type: 'line',
    },
  ],
  tooltip: Chart.tooltipOptions(theme),
  xAxis: Chart.categoryAxis(theme, MONTHS),
  yAxis: Chart.valueAxis(theme),
}))

Chart.registerChart(BAR_HOST, (theme): EChartsOption => ({
  grid: Chart.compactGrid(),
  series: [
    {
      data: [186, 305, 237, 273, 309, 354],
      itemStyle: { borderRadius: 4, color: theme.chart1 },
      name: 'Actual',
      type: 'bar',
    },
    {
      data: [210, 280, 260, 290, 300, 340],
      itemStyle: { borderRadius: 4, color: theme.chart2 },
      name: 'Target',
      type: 'bar',
    },
  ],
  tooltip: Chart.tooltipOptions(theme),
  xAxis: Chart.categoryAxis(theme, MONTHS, { boundaryGap: true }),
  yAxis: Chart.valueAxis(theme),
}))

Chart.registerChart(LINE_HOST, (theme): EChartsOption => ({
  grid: Chart.compactGrid({ bottom: 42 }),
  legend: Chart.legendOptions(theme),
  series: [
    {
      data: [142, 136, 158, 149, 172, 151],
      itemStyle: { color: theme.chart1 },
      lineStyle: { color: theme.chart1, width: 2 },
      name: 'API',
      showSymbol: false,
      smooth: 0.3,
      type: 'line',
    },
    {
      data: [98, 104, 101, 118, 109, 112],
      itemStyle: { color: theme.chart2 },
      lineStyle: { color: theme.chart2, width: 2 },
      name: 'Web',
      showSymbol: false,
      smooth: 0.3,
      type: 'line',
    },
  ],
  tooltip: Chart.tooltipOptions(theme),
  xAxis: Chart.categoryAxis(theme, MONTHS),
  yAxis: Chart.valueAxis(theme),
}))

Chart.registerChart(PIE_HOST, (theme): EChartsOption => ({
  legend: Chart.legendOptions(theme),
  series: [
    {
      data: [
        { itemStyle: { color: theme.chart1 }, name: 'Organic', value: 38 },
        { itemStyle: { color: theme.chart2 }, name: 'Paid', value: 27 },
        { itemStyle: { color: theme.chart3 }, name: 'Partner', value: 21 },
        { itemStyle: { color: theme.chart4 }, name: 'Direct', value: 14 },
      ],
      emphasis: { scaleSize: 4 },
      center: ['50%', '43%'],
      label: { show: false },
      radius: ['42%', '68%'],
      type: 'pie',
    },
  ],
  tooltip: Chart.tooltipOptions(theme, { trigger: 'item' }),
}))

Chart.registerChart(RADAR_HOST, (theme): EChartsOption => ({
  radar: {
    axisName: {
      color: theme.mutedForeground,
      fontFamily: theme.fontFamily,
      fontSize: 11,
    },
    indicator: [
      { max: 100, name: 'Quality' },
      { max: 100, name: 'Speed' },
      { max: 100, name: 'Reach' },
      { max: 100, name: 'Trust' },
      { max: 100, name: 'Value' },
    ],
    splitArea: { areaStyle: { color: ['transparent'] } },
    splitLine: { lineStyle: { color: theme.border } },
  },
  series: [
    {
      areaStyle: { color: Chart.colorWithOpacity(theme.chart1, 0.18) },
      data: [{ name: 'Current', value: [82, 71, 64, 88, 76] }],
      itemStyle: { color: theme.chart1 },
      lineStyle: { color: theme.chart1, width: 2 },
      symbolSize: 5,
      type: 'radar',
    },
  ],
  tooltip: Chart.tooltipOptions(theme, { trigger: 'item' }),
}))

Chart.registerChart(RADIAL_HOST, (theme): EChartsOption => ({
  angleAxis: { max: 100, show: false, startAngle: 90, type: 'value' },
  polar: { radius: ['28%', '92%'] },
  radiusAxis: {
    axisLabel: { show: false },
    axisLine: { show: false },
    axisTick: { show: false },
    data: ['Compute', 'Storage', 'Network', 'Support'],
    type: 'category',
  },
  series: [
    {
      backgroundStyle: {
        color: Chart.colorWithOpacity(theme.mutedForeground, 0.12),
      },
      barWidth: '62%',
      coordinateSystem: 'polar',
      data: [
        { itemStyle: { color: theme.chart1 }, value: 78 },
        { itemStyle: { color: theme.chart2 }, value: 64 },
        { itemStyle: { color: theme.chart3 }, value: 47 },
        { itemStyle: { color: theme.chart4 }, value: 83 },
      ],
      name: 'Budget used',
      roundCap: true,
      showBackground: true,
      type: 'bar',
    },
  ],
  tooltip: Chart.tooltipOptions(theme, { trigger: 'item' }),
}))

const hosts: Readonly<Record<string, string>> = {
  'Area chart of executive revenue trend': HOSTS.executiveRevenue,
  'Bar chart of new customer growth': HOSTS.executiveCustomers,
  'Area chart comparing desktop and mobile visitors for the last three months':
    HOSTS.featuredVisitors,
  'Area chart of weekly conversion rate': HOSTS.cohortConversion,
  'Area chart of remaining project story points': HOSTS.projectBurndown,
  'Donut chart showing 68 percent project completion': HOSTS.projectProgress,
  'Area chart of service request volume': HOSTS.serviceRequests,
  'Bar chart of service P95 latency': HOSTS.serviceLatency,
  'Sparkline of revenue over the last twelve periods': HOSTS.revenueSpark,
  'Sparkline of active sessions over the last twelve periods':
    HOSTS.sessionSpark,
  'Sparkline of conversion rate over the last twelve periods':
    HOSTS.conversionSpark,
  'Sparkline of activation rate over the last twelve periods':
    HOSTS.activationSpark,
  'Area chart of monthly recurring revenue': AREA_HOST,
  'Grouped bar chart comparing actual revenue with target': BAR_HOST,
  'Line chart comparing API and web latency': LINE_HOST,
  'Donut chart of acquisition channels': PIE_HOST,
  'Radar chart of product readiness dimensions': RADAR_HOST,
  'Radial bar chart of budget usage': RADIAL_HOST,
}

export const renderBlockChart = (
  h: Html.H<DocsMessage>,
  node: Exclude<SerializedNode, string>,
) => {
  if (node.attrs?.['data-slot'] !== 'echart-region') return
  const host = node.children?.find(
    child =>
      typeof child !== 'string' && child.attrs?.['data-slot'] === 'echart',
  )
  if (typeof host !== 'object') return
  const label = host.attrs?.['aria-label']
  const hostId = label === undefined ? undefined : hosts[label]
  if (hostId === undefined || label === undefined) return
  return EChart(h, {
    hostId,
    ariaLabel: label,
    accessibleAlternative: h.p.children(label),
    toMessage: () => DocsMessage.ChartEvent(),
    className: node.className ?? '',
    dataSize: host.attrs?.['data-size'] ?? 'dashboard',
  })
}

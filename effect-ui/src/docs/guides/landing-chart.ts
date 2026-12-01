import {
  areaGradient,
  categoryAxis,
  compactGrid,
  registerChart,
  shadcnTooltip,
  slotIds,
  updateAnimation,
  valueAxis,
} from '../../behaviors/chart'

export const LANDING_CHART_ID = 'landing-explore-chart'
export const LANDING_HERO_CHART_ID = 'landing-hero-chart'
export const LANDING_HERO_CHART_LABEL = 'Revenue trend for the last 6 months'

registerChart(LANDING_HERO_CHART_ID, theme => ({
  grid: compactGrid({ top: 8, bottom: 4 }),
  xAxis: {
    ...categoryAxis(theme, ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']),
    show: false,
  },
  yAxis: { ...valueAxis(theme), show: false },
  tooltip: shadcnTooltip(theme),
  series: [
    {
      id: 'revenue',
      name: 'Revenue',
      type: 'line',
      smooth: 0.4,
      showSymbol: false,
      lineStyle: { width: 2, color: theme.chart1 },
      itemStyle: { color: theme.chart1 },
      areaStyle: { color: areaGradient(theme.chart1) },
      data: [186, 305, 237, 173, 209, 274],
    },
  ],
}))

export const LANDING_CHART_DATA = {
  week: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    visitors: [184, 230, 195, 286, 312, 249, 340],
    signups: [62, 84, 71, 104, 117, 96, 128],
  },
  month: {
    labels: [
      'Jun 1',
      'Jun 5',
      'Jun 10',
      'Jun 15',
      'Jun 20',
      'Jun 25',
      'Jun 30',
    ],
    visitors: [820, 1140, 960, 1530, 1210, 1780, 2040],
    signups: [250, 390, 320, 570, 430, 680, 820],
  },
  quarter: {
    labels: ['Apr 1', 'Apr 15', 'May 1', 'May 15', 'Jun 1', 'Jun 15', 'Jun 30'],
    visitors: [2300, 2840, 2520, 3710, 3280, 4250, 4860],
    signups: [780, 940, 830, 1320, 1140, 1670, 1960],
  },
} as const
const CHART_SLOT_NAMES = slotIds(7)
registerChart(LANDING_CHART_ID, (theme, variant) => {
  const [period, series] = variant.split(':')
  const data =
    LANDING_CHART_DATA[period as keyof typeof LANDING_CHART_DATA] ??
    LANDING_CHART_DATA.month
  return {
    ...updateAnimation(),
    grid: compactGrid({ left: 8, right: 8, top: 18, bottom: 34 }),
    xAxis: categoryAxis(theme, CHART_SLOT_NAMES, {
      axisLabel: { formatter: (_name, index) => data.labels[index] ?? '' },
    }),
    yAxis: valueAxis(theme, { showLabels: true }),
    tooltip: shadcnTooltip(theme, {
      formatHeading: (_name, index) => data.labels[index] ?? '',
    }),
    series: [
      {
        id: 'visitors',
        name: 'Visitors',
        type: 'line' as const,
        smooth: 0.35,
        showSymbol: false,
        lineStyle: { width: 2, color: theme.chart1 },
        itemStyle: { color: theme.chart1 },
        areaStyle: { color: areaGradient(theme.chart1) },
        data: series === 'signups' ? [] : [...data.visitors],
      },
      {
        id: 'signups',
        name: 'Signups',
        type: 'line' as const,
        smooth: 0.35,
        showSymbol: false,
        lineStyle: { width: 2, color: theme.chart2 },
        itemStyle: { color: theme.chart2 },
        areaStyle: { color: areaGradient(theme.chart2) },
        data: series === 'visitors' ? [] : [...data.signups],
      },
    ],
  }
})

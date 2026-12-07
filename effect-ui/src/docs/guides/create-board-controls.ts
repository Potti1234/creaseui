import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import {
  AreaChart,
  Calendar,
  DropdownMenu,
  Icon,
  RadioGroup,
  Select,
} from '#components'
import { iconNodes as hugeicons } from '../../../../registry/icons/hugeicons/icon-nodes'
import { iconNodes as lucide } from '../../../../registry/icons/lucide/icon-nodes'
import { iconNodes as phosphor } from '../../../../registry/icons/phosphor/icon-nodes'
import { iconNodes as remixicon } from '../../../../registry/icons/remixicon/icon-nodes'
import { iconNodes as tabler } from '../../../../registry/icons/tabler/icon-nodes'
import { previewIconName } from '../../../../src/demo/preview-icon-names'
import { CheckboxBehavior } from '../../behaviors/checkbox'
import { hasIcon } from '../../behaviors/icon'
import { SliderBehavior } from '../../behaviors/slider'
import { SwitchBehavior } from '../../behaviors/switch'
import { DocsMessage } from '../types'
import type { SerializedNode } from './tutorial-static'

import './create-board.css'

export const payoutSliderId = 'payout-threshold-amount'
export const shadeSliderId = 'roller-shades-position'

type IconNode = readonly [
  string,
  Readonly<Record<string, string>>,
  readonly IconNode[],
]
type IconDefinition = {
  readonly width: number
  readonly height: number
  readonly nodes: readonly IconNode[]
}
const iconLibraries: Readonly<
  Record<string, Readonly<Record<string, IconDefinition>>>
> = {
  hugeicons,
  lucide,
  phosphor,
  remixicon,
  tabler,
}
type Element = Exclude<SerializedNode, string>
type H = Html.H<DocsMessage>

type BoardSelect = Readonly<{
  label: string
  options: readonly string[]
}>
const currencies = [
  'USD — United States Dollar',
  'EUR — Euro',
  'GBP — British Pound',
  'JPY — Japanese Yen',
]
export const boardSelects: Readonly<Record<string, BoardSelect>> = {
  'payout-threshold-currency-button': {
    label: 'Preferred Currency',
    options: currencies,
  },
  'preferences-currency-button': {
    label: 'Default Currency',
    options: currencies,
  },
  'transfer-funds-from-account-button': {
    label: 'From Account',
    options: [
      'Main Checking (··8402) — $12,450.00',
      'Business (··7731) — $8,920.00',
    ],
  },
  'transfer-funds-to-account-button': {
    label: 'To Account',
    options: [
      'High Yield Savings (··1192) — $42,100.00',
      'Investment (··3349) — $18,200.00',
    ],
  },
  'stock-performance-ticker-button': {
    label: 'Ticker',
    options: ['VOO', 'VIG', 'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA'],
  },
  'savings-targets-invest-type': {
    label: 'Order Type',
    options: ['Market Order', 'Limit Order', 'Stop Order'],
  },
}
const vooPrices = [412, 438, 395, 450, 420, 462]
const stockPrices = new Map<string, readonly number[]>([
  ['VOO', vooPrices],
  ['AAPL', [185, 210, 172, 198, 178, 215]],
  ['VIG', [164, 170, 167, 174, 178, 182]],
  ['MSFT', [393, 415, 418, 409, 430, 447]],
  ['GOOGL', [141, 146, 152, 165, 173, 181]],
  ['AMZN', [155, 169, 178, 183, 180, 193]],
  ['TSLA', [236, 199, 205, 176, 184, 197]],
])
export const boardMenuItems = (id: string): readonly string[] | undefined =>
  id.startsWith('recent-transactions-menu-')
    ? ['View details', 'Add note', 'Categorize', 'Dispute']
    : id === 'payments-account-options-trigger'
      ? ['Profile', 'Statements', 'Documents']
      : undefined

const chartElements = new Set([
  'svg',
  'defs',
  'g',
  'linearGradient',
  'stop',
  'rect',
  'circle',
  'line',
  'path',
  'text',
  'tspan',
  'title',
  'desc',
])
type ChartElement = {
  tag: string
  attrs: Record<string, string>
  children: readonly (string | ChartElement)[]
}
const previewCharts = new Map<string, ChartElement>()
const parseChart = (node: globalThis.Element): ChartElement => ({
  tag: node.localName,
  attrs: Object.fromEntries(
    [...node.attributes].map(attr => [attr.name, attr.value]),
  ),
  children: [...node.childNodes].flatMap<string | ChartElement>(child =>
    child instanceof globalThis.Element && chartElements.has(child.localName)
      ? [parseChart(child)]
      : child.nodeType === Node.TEXT_NODE
        ? [child.textContent ?? '']
        : [],
  ),
})
const renderChartElement = (
  h: H,
  chart: string | ChartElement,
): string | View.Content<DocsMessage, any> =>
  typeof chart === 'string'
    ? chart
    : h
        .el(chart.tag)
        .attrs(chart.attrs)
        .children(chart.children.map(child => renderChartElement(h, child)))

const renderCapturedChart = (h: H, source: string) => {
  let chart = previewCharts.get(source)
  if (chart === undefined) {
    const markup = decodeURIComponent(
      source.slice('data:image/svg+xml;charset=utf-8,'.length),
    )
    const svg = new DOMParser().parseFromString(
      markup,
      'image/svg+xml',
    ).documentElement
    if (svg.localName !== 'svg') return
    chart = parseChart(svg)
    previewCharts.set(source, chart)
  }
  return renderChartElement(h, chart)
}

const capturedIconName = (node: Element) => {
  for (const child of node.children ?? []) {
    if (typeof child === 'string') continue
    const source = child.attrs?.['src']
    const name = source?.match(
      /%23crease-preview-(?:lucide|hugeicons|tabler|phosphor|remixicon)-([\w-]+)%22/,
    )?.[1]
    if (name !== undefined) return name
  }
  return undefined
}

const previewIcon = (h: H, node: Element, library: string) => {
  if (!node.className?.startsWith('crease-preview-icon ')) return
  const capturedName = capturedIconName(node)
  if (capturedName === undefined) return
  const name = previewIconName(capturedName)
  const iconsFallback: Readonly<Record<string, IconDefinition>> = lucide
  const icons = iconLibraries[library] ?? iconsFallback
  const found = Object.hasOwn(icons, name) ? icons[name] : undefined
  const missing = found === undefined
  const icon = found ?? lucide['circle-question-mark']
  const render = ([tag, attrs, children]: IconNode): View.Content<
    DocsMessage,
    any
  > => h.el(tag).attrs(attrs).children(children.map(render))
  return h.span
    .class(node.className)
    .attrs(node.attrs ?? {})
    .children(
      h
        .el('svg')
        .attrs({
          class: `crease-preview-icon-${library} size-full`,
          viewBox: `0 0 ${icon.width} ${icon.height}`,
          'data-icon-missing': missing ? capturedName : undefined,
          'aria-hidden': 'true',
          focusable: 'false',
        })
        .children(icon.nodes.map(render)),
    )
}

export const renderCreateBoardControl = (
  h: H,
  node: Element,
  library: string,
) => {
  const attrs = node.attrs
  const date = attrs?.['data-create-calendar-selected']
  if (date !== undefined)
    return Calendar(h, {
      key: 'upcoming-payments',
      className: 'create-board-calendar',
      props: {
        today: attrs?.['data-create-calendar-today'] ?? date,
        value: date,
        locale: 'en-US',
      },
      onEmit: {
        Picked: ({ date }) => DocsMessage.SelectedCreateCalendarDay({ date }),
      },
    })
  if (attrs?.['aria-label'] === 'QR code placeholder')
    return h.img.class('size-40 bg-white').attrs({
      src: '/create-board-qr.svg',
      width: '160',
      height: '160',
      alt: 'QR code linking to the CreaseUI project',
    })

  const menuId = attrs?.['data-create-board-menu']
  if (menuId !== undefined) {
    const items = boardMenuItems(menuId)
    if (items !== undefined)
      return DropdownMenu(h, {
        key: menuId,
        trigger: h.button
          .class(node.className)
          .attrs(attrs ?? {})
          .children(
            Icon(h, {
              name: menuId.startsWith('recent-transactions-')
                ? 'ellipsis'
                : 'chevron-down',
              size: 'sm',
            }),
          ),
        props: {
          open: attrs?.['aria-expanded'] === 'true',
          items: items.map(label => ({ value: label, label })),
          align: 'end',
          sideOffset: 4,
          positionMethod: 'fixed',
          modal: false,
        },
        onEmit: {
          Picked: () => undefined,
          RequestedOpen: () =>
            DocsMessage.OpenedCreateBoardMenu({ id: menuId }),
          RequestedClose: () => DocsMessage.ClosedCreatePicker(),
          Settled: () => undefined,
          Highlighted: () => undefined,
          RequestedQuery: () => undefined,
        },
      })
  }

  const selectId = attrs?.['data-create-board-select']
  if (selectId !== undefined) {
    const select = boardSelects[selectId]
    if (select !== undefined)
      return Select(h, {
        key: selectId,
        className: 'w-full!',
        ariaLabel: select.label,
        props: {
          id: selectId,
          value: attrs?.['data-create-board-value'] ?? select.options[0],
          items: select.options.map(label => ({ value: label, label })),
          modal: false,
          positionMethod: 'fixed',
        },
        onEmit: {
          Picked: ({ value }) =>
            typeof value === 'string'
              ? DocsMessage.SelectedCreateCardOption({ id: selectId, value })
              : undefined,
          RequestedOpen: () => undefined,
          RequestedClose: () => undefined,
          Settled: () => undefined,
        },
      })
  }

  const ticker = attrs?.['data-create-stock-chart']
  if (ticker !== undefined)
    return AreaChart(h, {
      data: stockPrices.get(ticker) ?? vooPrices,
      className: 'h-50 w-full',
      height: '12.5rem',
      ariaLabel: `${ticker} six-month price history`,
    })
  const source = attrs?.['src']
  if (
    source?.startsWith('data:image/svg+xml;charset=utf-8,') &&
    source.includes('data-slot%3D%22chart%22')
  )
    return renderCapturedChart(h, source)

  if (attrs?.['data-create-receiving-method'] !== undefined) {
    return RadioGroup(h, {
      id: 'receiving-method-choice',
      ariaLabel: 'Receiving Method',
      className: 'md:grid-cols-2',
      props: { value: attrs['data-create-receiving-method'] },
      items: [
        { value: '0', label: 'Bank Transfer', description: 'SWIFT / IBAN' },
        { value: '1', label: 'PayPal', description: 'Instant Payout' },
      ],
      onEmit: {
        Picked: ({ value }) =>
          DocsMessage.ToggledCreateCheck({
            id: `receiving-method-choice-option-${value}`,
          }),
      },
    })
  }

  const id = attrs?.['data-slider-id']
  const value = attrs?.['data-create-slider-value']
  if (id !== undefined && value !== undefined) {
    const payout = id === payoutSliderId
    const thumb = node.children?.find(
      child =>
        typeof child !== 'string' &&
        child.attrs?.['data-slot'] === 'slider-thumb',
    )
    const label =
      typeof thumb === 'object' ? thumb.attrs?.['aria-label'] : undefined
    return SliderBehavior(h, {
      key: id,
      props: {
        value: Number(value),
        min: payout ? 50 : 0,
        max: payout ? 10000 : 100,
        step: payout ? 50 : 1,
        disabled: attrs?.['data-disabled'] !== undefined,
      },
      onEmit: {
        Moved: ({ value }) =>
          typeof value === 'number'
            ? DocsMessage.DraggedCreateSlider({ id, value })
            : undefined,
        Committed: () => undefined,
      },
      view: slider =>
        slider
          .root(
            h.div
              .class('min-w-0 flex-1')
              .attrs({ 'data-slot': 'slider', 'data-slider-id': id }),
          )
          .children(
            slider
              .control(
                h.div.class(
                  'relative flex h-1.5 w-full touch-none cursor-pointer items-center select-none before:absolute before:-inset-y-1 before:inset-x-0 data-disabled:cursor-not-allowed data-disabled:opacity-50',
                ),
              )
              .children(
                slider
                  .track(
                    h.div
                      .class(
                        'relative h-1.5 w-full overflow-hidden rounded-full bg-muted',
                      )
                      .attr('data-slot', 'slider-track'),
                  )
                  .children(
                    slider.indicator(
                      h.div
                        .class(
                          'absolute inset-y-0 left-(--slider-indicator-start) w-(--slider-indicator-size) bg-primary',
                        )
                        .attr('data-slot', 'slider-range'),
                    ),
                  ),
                slider.thumb({
                  element: h.span
                    .class(
                      'absolute top-1/2 left-(--slider-thumb-position) size-4 -translate-1/2 rounded-full border border-primary bg-background shadow-xs hover:ring-4 hover:ring-ring/50 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ring/50',
                    )
                    .attr('data-slot', 'slider-thumb'),
                  input: h.input.attrs({
                    id: `${id}-thumb`,
                    'aria-label': label,
                  }),
                }),
              ),
          ),
    })
  }

  const switchId = attrs?.['data-create-check']
  if (attrs?.['role'] === 'switch' && switchId !== undefined) {
    const thumb = node.children?.find(
      child =>
        typeof child !== 'string' &&
        child.attrs?.['data-slot'] === 'switch-thumb',
    )
    return SwitchBehavior(h, {
      props: { checked: attrs['aria-checked'] === 'true' },
      onToggle: () => DocsMessage.ToggledCreateCheck({ id: switchId }),
      view: parts =>
        parts
          .root(h.button.class(node.className).attrs(attrs))
          .children(
            parts.thumb(
              h.span
                .class(
                  typeof thumb === 'object'
                    ? thumb.className
                        ?.replace(' translate-x-[calc(100%-2px)]', '')
                        .replace(' translate-x-0', '')
                    : undefined,
                  'data-checked:translate-x-[calc(100%-2px)]',
                )
                .attr('data-slot', 'switch-thumb'),
            ),
          ),
    })
  }

  if (attrs?.['role'] === 'checkbox' && switchId !== undefined) {
    return CheckboxBehavior(h, {
      key: switchId,
      props: {
        id: switchId,
        checked: attrs['aria-checked'] === 'true',
        indeterminate: attrs['aria-checked'] === 'mixed',
      },
      onEmit: {
        Toggled: () => DocsMessage.ToggledCreateCheck({ id: switchId }),
      },
      view: checkbox =>
        checkbox.root(h.button.class(node.className).attrs(attrs)).children(
          checkbox.checked || checkbox.indeterminate
            ? checkbox
                .indicator(
                  h.span
                    .class('grid place-content-center')
                    .attr('data-slot', 'checkbox-indicator'),
                )
                .children(
                  Icon(h, {
                    name: checkbox.indeterminate ? 'minus' : 'check',
                    size: 'xs',
                  }),
                )
            : undefined,
        ),
    })
  }

  const icon = previewIcon(h, node, library)
  if (icon !== undefined) return icon
  const capturedGlyph =
    node.tag === 'img' &&
    source?.startsWith('data:image/svg+xml;charset=utf-8,')
      ? node.className?.match(/(?:^| )lucide-([\w-]+)(?= |$)/)?.[1]
      : undefined
  if (capturedGlyph !== undefined && hasIcon(capturedGlyph))
    return Icon(h, { name: capturedGlyph, className: node.className ?? '' })
  return undefined
}

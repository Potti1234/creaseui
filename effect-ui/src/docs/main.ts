import { Command } from '@effect/ui'
import type { Html as HtmlTypes } from '@effect/ui/html'
import { BrowserHost, Html, HtmlSubscription } from '@effect/ui/html'
import { Element as HtmlElement } from '@effect/ui/html/Html'
import { Effect, Layer, Option, Schema } from 'effect'

import { CodeBlock, Icon } from '#components'
import {
  behaviors,
  componentBehaviors,
  type BehaviorEntry,
} from '../../../src/docs/generated-behavior-docs'
import { LINT_RULE_GROUPS } from '../../../src/docs/lint/rules'
import { TUTORIAL_CHAPTERS } from '../../../src/docs/tutorial/chapter-meta'
import {
  DEFAULT_CONFIG,
  accentToken,
  chartToken,
  decodePreset,
  encodePreset,
  contrastRatio,
  fit,
  hexToToken,
  parsePresetInput,
  presetCss,
  presetRegistryJson,
  presetTokens,
  presets,
  rangeOf,
  shufflePreset,
  snapBase,
  snapChartColor,
  surfaceToken,
  tokenOklch,
  tokenToHex,
  type Config as CreateConfig,
  type Knob as CreateKnob,
} from '../../../src/demo/create-preset'
import { componentDocsPages } from './component-pages'
import { guides } from './guides'
import { behaviorDom } from './guides/behavior-static'
import { blockPreviewDom } from './guides/block-previews-static'
import { blockSourceText } from './guides/block-source-text'
import { blockCodeFileDom } from './guides/blocks-code-files-static'
import { blockCodeDom } from './guides/blocks-code-static'
import { blocksDom } from './guides/blocks-static'
import { createCanvasDom } from './guides/create-canvas-static'
import { createColorPopoverDom } from './guides/create-color-popovers-static'
import { createPickerPopoverDom } from './guides/create-picker-popovers-static'
import { createDom } from './guides/create-static'
import { createSectionDom } from './guides/create-sections-static'
import { tablePlaygroundDom } from './guides/table-playground-static'
import { guideDom } from './guides/guide-static'
import { LANDING_CHART_DATA } from './guides/landing-chart'
import { landingDom } from './guides/landing-static'
import type { SerializedNode } from './guides/tutorial-static'
import { renderSerialized } from './guides/tutorial'
import { pageMetadata } from './page-metadata'
import {
  DocsMessage,
  type DocsExampleImplementation,
  type DocsGuide,
} from './types'
import {
  catalogGroups,
  catalogOrder,
  catalogPath,
  componentPath,
  docsRenderer,
  docsRoute,
  rendererChoices,
  rendererPath,
} from './routes'
import '#theme'
import './create-board-generated.css'
import './table-playground-generated.css'
import './styles.css'

const location = new URL(window.location.href)
const route = docsRoute(location.pathname)
const guidePath = location.pathname.replace(/\/+$/, '')
const guide = guides[guidePath]
const isBlockPreview = guidePath.startsWith('/blocks/preview/')
const isBlocksGallery =
  guidePath === '/blocks' ||
  guidePath === '/blocks/sidebar' ||
  guidePath === '/blocks-stylex'
const isTablePlayground = guidePath === '/blocks-stylex/table'
const isHome = guidePath === '' || guidePath === '/'
const renderer = docsRenderer(import.meta.env.MODE)
const rendererIndex = rendererChoices.findIndex(
  choice => choice.value === renderer,
)
const otherRenderer =
  rendererChoices[(rendererIndex + 1) % rendererChoices.length] ??
  rendererChoices[0]
const otherRendererPath = rendererPath(location, renderer, otherRenderer.value)
if (
  route.tag === 'component' &&
  location.pathname !== componentPath(route.slug)
) {
  location.pathname = componentPath(route.slug)
  history.replaceState(history.state, '', location)
}

const pageTitle = isHome
  ? 'CreaseUI'
  : (guide?.title ?? (route.tag === 'component' ? route.title : 'Components'))
document.title = isHome
  ? 'CreaseUI for Effect UI'
  : `${pageTitle} · CreaseUI for Effect UI`

type DocHtml = HtmlTypes.H<DocsMessage>

type ExampleMetadata = Readonly<{
  title: string
  description?: string
  sectionId?: string
  heroOnly?: boolean
  keepIdsCanonical?: boolean
  previewClass?: string
  previewLayout?: 'full-bleed'
}>

type PageMetadata = Readonly<{
  slug: string
  title: string
  kind: 'helper' | 'submodel' | 'recipe'
  description: string
  architecture?: string
  usage?: string
  styling?: string
  accessibility?: string
  keyboard?: ReadonlyArray<readonly [string, string]>
  composition?: string
  sections?: ReadonlyArray<
    Readonly<{ id: string; title: string; description: string; code?: string }>
  >
  apiHref?: string
  apiDescription?: string
  examples: ReadonlyArray<ExampleMetadata>
}>

const metadataBySlug = pageMetadata as unknown as Record<string, PageMetadata>
const behaviorBySlug = new Map(behaviors.map(entry => [entry.slug, entry]))
const searchEntries = catalogOrder
  .map(({ slug, title }) => ({
    href: componentPath(slug),
    title,
    description: metadataBySlug[slug]?.description ?? '',
  }))
  .concat(
    behaviors
      .filter(entry => entry.kind === 'primitive')
      .map(entry => ({
        href: entry.docs,
        title: `${entry.title} (behavior)`,
        description: entry.description,
      })),
    LINT_RULE_GROUPS.flatMap(group =>
      group.rules.map(rule => ({
        href: `/docs/lint#${rule.id}`,
        title: `${rule.title} (lint)`,
        description: rule.summary,
      })),
    ),
    TUTORIAL_CHAPTERS.map(chapter => ({
      href:
        chapter.id === 'short'
          ? '/docs/tutorial'
          : `/docs/tutorial/${chapter.id}`,
      title: `${chapter.title} (tutorial)`,
      description: chapter.summary,
    })),
  )
  .sort((left, right) => left.title.localeCompare(right.title, 'en'))
const effectText = (value: string): string =>
  value.replaceAll('Foldkit', 'Effect UI').replaceAll('foldkit', 'effect-ui')

const createConfig = (code: string): CreateConfig =>
  Option.getOrElse(
    decodePreset(code) as unknown as Option.Option<CreateConfig>,
    () => DEFAULT_CONFIG,
  )
const updateCreateConfig = (
  code: string,
  patch: Partial<CreateConfig>,
): string => encodePreset({ ...createConfig(code), ...patch })
const createPresetName = (code: string): string | undefined =>
  presets.find(preset => encodePreset(preset.config) === code)?.name
const createFieldValue = (
  entries: readonly string[],
  id: string,
): string | undefined =>
  entries.find(entry => entry.startsWith(`${id}\0`))?.slice(id.length + 1)
const createDefaultChecks: Readonly<Record<string, string>> = {
  'preferences-public-statistics-control': 'true',
  'preferences-email-notifications-control': 'true',
  'kitchen-island-enabled-control': 'true',
  'notification-settings-transactions': 'true',
  'notification-settings-security': 'true',
  'notification-settings-goals': 'false',
  'notification-settings-market': 'false',
  'notification-settings-all': 'mixed',
  'receiving-method-choice-option-0': 'true',
  'receiving-method-choice-option-1': 'false',
}
const createFaqContent: Readonly<
  Record<string, readonly (readonly [string, string])[]>
> = {
  Billing: [
    [
      'How secure is my financial data with Ledger?',
      'What is the difference between Basic and Pro pricing tiers?',
    ],
    [
      'We use bank-level AES-256 encryption, SOC 2 Type II certified infrastructure, and never store your credentials. All connections use read-only access tokens. We are a SEC registered investment advisor.',
      'Basic includes budgeting, goal tracking, and up to 3 linked accounts. Pro adds unlimited accounts, dividend tracking, portfolio analysis, and priority support.',
    ],
    [
      'How do I connect my bank or investment accounts?',
      'How do I cancel my subscription?',
    ],
    [
      'Go to Settings > Linked Accounts and search for your institution. We support over 12,000 banks and brokerages via Plaid and MX.',
      'Go to Settings > Billing > Manage Plan and click Cancel. Your access continues until the end of your current billing period.',
    ],
    ['Can I export my data for tax purposes?', 'Do you offer a free trial?'],
    [
      'Yes. Navigate to Reports > Tax Export to download a CSV or PDF summary of your transactions, dividends, and capital gains for any tax year.',
      'Yes. All new accounts start with a 14-day Pro trial. No credit card required.',
    ],
  ],
  Goals: [
    [
      'How secure is my financial data with Ledger?',
      'How do I set up a custom financial goal?',
    ],
    [
      'We use bank-level AES-256 encryption, SOC 2 Type II certified infrastructure, and never store your credentials. All connections use read-only access tokens. We are a SEC registered investment advisor.',
      "Click New Goal from the Savings Targets card. Choose a category, set a target amount and date, and we'll calculate the monthly contribution needed.",
    ],
    [
      'How do I connect my bank or investment accounts?',
      'Can I track multiple goals at once?',
    ],
    [
      'Go to Settings > Linked Accounts and search for your institution. We support over 12,000 banks and brokerages via Plaid and MX.',
      'Yes. Pro accounts can track unlimited goals. Basic accounts support up to 3 active goals.',
    ],
    [
      'Can I export my data for tax purposes?',
      'How are monthly contributions calculated?',
    ],
    [
      'Yes. Navigate to Reports > Tax Export to download a CSV or PDF summary of your transactions, dividends, and capital gains for any tax year.',
      'We divide the remaining amount by the number of months until your target date, adjusted for your current savings rate and any auto-transfer schedules.',
    ],
  ],
}
const createKitchenSceneValues: Readonly<
  Record<string, readonly [number, number, number, number]>
> = {
  Cooking: [90, 70, 30, 0],
  Dining: [50, 40, 20, 60],
  Nightlight: [15, 20, 0, 80],
  Focus: [100, 85, 0, 0],
}
const createCardSelectOptions: Readonly<Record<string, readonly string[]>> = {
  'transfer-funds-from-account-button': [
    'Main Checking (··8402) — $12,450.00',
    'Business (··7731) — $8,920.00',
  ],
  'transfer-funds-to-account-button': [
    'High Yield Savings (··1192) — $42,100.00',
    'Investment (··3349) — $18,200.00',
  ],
  'payout-threshold-currency-button': [
    'USD — United States Dollar',
    'EUR — Euro',
    'GBP — British Pound',
    'JPY — Japanese Yen',
  ],
  'preferences-currency-button': [
    'USD — United States Dollar',
    'EUR — Euro',
    'GBP — British Pound',
    'JPY — Japanese Yen',
  ],
}
const updateCreateSelectTriggerChildren = (node: any, label: string): any => {
  if (typeof node === 'string') return node
  const children = (node.children ?? []).map((child: any) =>
    updateCreateSelectTriggerChildren(child, label),
  )
  if (node.attrs?.['data-slot'] === 'select-value')
    return { ...node, children: [label] }
  return { ...node, children }
}
const createCardSelectPopoverDom = (
  id: string,
  selected: string,
  x: number,
  y: number,
): readonly any[] => {
  const options = createCardSelectOptions[id] ?? []
  const height = options.length > 2 ? 136 : 72
  const width = 325
  const left = Math.max(8, x - width / 2)
  const below = y + 20
  const top = below + height > 884 ? Math.max(8, y - height - 20) : below
  return [
    {
      tag: 'button',
      attrs: {
        'data-create-card-select-close': 'true',
        'aria-label': 'Close select',
        style:
          'position: fixed; inset: 0px; z-index: 40; cursor: default; background: transparent; border: 0px;',
        type: 'button',
      },
      children: [],
    },
    {
      tag: 'div',
      className:
        'relative z-50 min-w-[8rem] overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md transition duration-200 ease-out motion-reduce:transition-none',
      attrs: {
        role: 'listbox',
        'aria-orientation': 'vertical',
        'aria-labelledby': id,
        'data-enter': '',
        'data-transition': '',
        'data-slot': 'select-content',
        id: `${id.replace(/-button$/, '')}-items`,
        tabindex: '0',
        'data-side': 'bottom',
        'data-align': 'start',
        'data-placement': 'bottom',
        style: `position: fixed; margin: 0px; left: ${String(left)}px; top: ${String(top)}px; width: ${String(width)}px;`,
      },
      children: [
        {
          tag: 'div',
          className: 'w-full scroll-my-1 p-1',
          children: options.map(option => ({
            tag: 'div',
            className:
              "group relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[active]:bg-accent data-[active]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",
            attrs: {
              role: 'option',
              'aria-selected': option === selected ? 'true' : 'false',
              ...(option === selected ? { 'data-selected': '' } : {}),
              'data-create-card-option': id,
              'data-create-card-value': option,
            },
            children: [
              {
                tag: 'span',
                className: `absolute right-2 flex size-3.5 items-center justify-center ${option === selected ? 'opacity-100' : 'opacity-0'}`,
                children: [
                  {
                    tag: 'img',
                    className: 'size-4 dark:invert',
                    attrs: {
                      src: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22black%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22%3E%3Cpath d=%22M20 6 9 17l-5-5%22/%3E%3C/svg%3E',
                      alt: '',
                      'aria-hidden': 'true',
                    },
                    children: [],
                  },
                ],
              },
              { tag: 'span', children: [option] },
            ],
          })),
        },
      ],
    },
  ]
}
const createCardMenuItems = (id: string): readonly string[] | undefined =>
  id.startsWith('recent-transactions-menu-')
    ? ['View details', 'Add note', 'Categorize', 'Dispute']
    : id === 'payments-account-options-trigger'
      ? ['Profile', 'Statements', 'Documents']
      : undefined
const createCardMenuPopoverDom = (
  id: string,
  x: number,
  y: number,
): readonly any[] => {
  const items = createCardMenuItems(id) ?? []
  const rightAligned = id.startsWith('recent-transactions-menu-')
  const width = 128
  const left = rightAligned ? x + 16 - width : x - 16
  const top = y + (rightAligned ? 24 : 26)
  return [
    {
      tag: 'button',
      attrs: {
        'data-create-card-select-close': 'true',
        'aria-label': 'Close menu',
        style:
          'position: fixed; inset: 0px; z-index: 40; cursor: default; background: transparent; border: 0px;',
        type: 'button',
      },
      children: [],
    },
    {
      tag: 'div',
      className: `absolute z-50 min-w-[8rem] overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md ${rightAligned ? 'right-0' : 'left-0'}`,
      attrs: {
        role: 'menu',
        'aria-orientation': 'vertical',
        'aria-labelledby': id,
        'data-slot': 'menu-content',
        style: `position: fixed; margin: 0px; left: ${String(left)}px; top: ${String(top)}px; width: ${String(width)}px;`,
      },
      children: [
        ...(rightAligned
          ? []
          : [
              {
                tag: 'div',
                className: 'px-2 py-1.5 text-sm font-medium',
                children: [],
              },
            ]),
        ...items.map((item, index) => ({
          tag: 'div',
          className:
            "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[active=true]:bg-accent data-[active=true]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          attrs: {
            role: 'menuitem',
            'data-active': index === 0 ? 'true' : 'false',
            tabindex: index === 0 ? '0' : '-1',
            'data-create-card-select-close': 'true',
          },
          children: [{ tag: 'span', className: 'flex-1', children: [item] }],
        })),
      ],
    },
  ]
}
const createSlug = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const createNodeText = (node: any): string => {
  if (typeof node === 'string') return node
  return (node.children ?? [])
    .map((child: any) => createNodeText(child))
    .join('')
}
const createStyleValues = new Set([
  'nova',
  'vega',
  'maia',
  'lyra',
  'mira',
  'luma',
  'sera',
  'rhea',
])
const createIconValues = new Set([
  'lucide',
  'hugeicons',
  'tabler',
  'phosphor',
  'remixicon',
])
const createPresetValues = new Set(presets.map(preset => preset.name))
const tokenPair = (token: string) =>
  token.endsWith('-foreground')
    ? token.slice(0, -'-foreground'.length)
    : undefined
const optionValue = <A>(option: Option.Option<A>): A | undefined =>
  Option.getOrElse(option, () => undefined)
const createSegmentFields: Readonly<Record<string, string>> = {
  Hover: 'hover',
  'Menu accent': 'menuAccent',
  'Menu color': 'menuColor',
  Controls: 'controlShape',
  Outlines: 'outlines',
  'Shadow style': 'shadowStyle',
  Relief: 'relief',
  Easing: 'easing',
}
const createOptionValue = (label: string) =>
  label.toLowerCase().replace(/\s+/g, '-')
const annotateCreateOptions = (
  node: any,
  field: string,
  config: CreateConfig,
): any => {
  if (typeof node === 'string') return node
  const onlyText =
    node.children?.length === 1 && typeof node.children[0] === 'string'
      ? node.children[0]
      : undefined
  const attrs = { ...(node.attrs ?? {}) }
  let className = node.className ?? ''
  if (
    node.tag === 'button' &&
    className.includes('rounded-md px-2 py-1 text-xs font-medium') &&
    onlyText !== undefined
  ) {
    const value = createOptionValue(onlyText)
    attrs['data-create-option-field'] = field
    attrs['data-create-option-value'] = value
    const selected =
      (config as unknown as Record<string, unknown>)[field] === value
    className = className
      .replace(' bg-foreground text-background', '')
      .replace(
        ' bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
        '',
      )
    className += selected
      ? ' bg-foreground text-background'
      : ' bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
  }
  return {
    ...node,
    className,
    attrs,
    children: (node.children ?? []).map((child: any) =>
      annotateCreateOptions(child, field, config),
    ),
  }
}
const createPickerFields: Readonly<Record<string, string>> = {
  base: 'base',
  font: 'font',
  heading: 'fontHeading',
}
const annotateCreatePickerOptions = (
  node: any,
  field: string,
  config: CreateConfig,
): any => {
  if (typeof node === 'string') return node
  const attrs = { ...(node.attrs ?? {}) }
  let className = node.className ?? ''
  let children = (node.children ?? []).map((child: any) =>
    annotateCreatePickerOptions(child, field, config),
  )
  if (
    node.tag === 'button' &&
    className.includes('flex min-h-10 w-full items-center rounded-md px-3')
  ) {
    const label = createNodeText(node)
    const value = createOptionValue(label)
    const selected =
      (config as unknown as Record<string, unknown>)[field] === value
    attrs['data-create-option-field'] = field
    attrs['data-create-option-value'] = value
    className = className.replace(' bg-accent text-accent-foreground', '')
    if (selected) className += ' bg-accent text-accent-foreground'
    children = children.filter((child: any) => child?.tag !== 'svg')
  }
  return { ...node, className, attrs, children }
}
const createTitleCase = (value: string) =>
  value
    .split('-')
    .map(part => `${part[0]?.toUpperCase() ?? ''}${part.slice(1)}`)
    .join(' ')
const updateCreatePickerTriggerChildren = (node: any, label: string): any => {
  if (typeof node === 'string') return node
  let children = (node.children ?? []).map((child: any) =>
    updateCreatePickerTriggerChildren(child, label),
  )
  if (
    node.tag === 'span' &&
    (node.className ?? '').includes('truncate text-[15px] font-semibold')
  )
    children = [label]
  return { ...node, children }
}
const createColorToken = (config: CreateConfig, target: string): string =>
  target === 'accent'
    ? accentToken(config)
    : target === 'surfaceLight'
      ? surfaceToken(config, 'light')
      : target === 'surfaceDark'
        ? surfaceToken(config, 'dark')
        : chartToken(config)
const createColorHex = (config: CreateConfig, target: string): string => {
  const token = createColorToken(config, target)
  return (
    optionValue(tokenToHex(token) as unknown as Option.Option<string>) ?? token
  )
}
const updateCreateColorTriggerChildren = (
  node: any,
  hex: string,
  token: string,
): any => {
  if (typeof node === 'string') return node
  let children = (node.children ?? []).map((child: any) =>
    updateCreateColorTriggerChildren(child, hex, token),
  )
  const attrs = { ...(node.attrs ?? {}) }
  if (
    node.tag === 'span' &&
    (node.className ?? '').includes(
      'truncate font-mono text-[15px] font-semibold',
    )
  )
    children = [hex]
  if (
    node.tag === 'span' &&
    (node.className ?? '').includes('ml-3 mb-0.5 size-5 rounded-md')
  )
    attrs.style = `background: ${token};`
  return { ...node, attrs, children }
}
const colorPercentage = (value: number) =>
  String(Number((value * 100).toFixed(2)))
const applyCreateColorChannelState = (
  attrs: Record<string, any>,
  hex: string,
) => {
  const [red, green, blue] = hexToRgbValues(hex)
  const [hue, saturation, value] = rgbToHsvValues(red, green, blue)
  if (attrs['data-slot'] === 'color-picker-area') {
    attrs['aria-valuenow'] = String(Math.round(saturation * 100))
    if (typeof attrs.style === 'string')
      attrs.style = attrs.style.replace(
        /background-color: [^;]+;/,
        `background-color: ${hsvToHex(hue, 1, 1)};`,
      )
  }
  if (attrs['data-slot'] === 'color-picker-hue')
    attrs['aria-valuenow'] = String(Math.round(hue))
  if (attrs['data-slot'] === 'color-picker-area-thumb') {
    attrs['aria-valuenow'] = String(Math.round(saturation * 100))
    attrs['aria-valuetext'] =
      `saturation ${Math.round(saturation * 100)}%, value ${Math.round(value * 100)}%`
    attrs.style = `position: absolute; inset-inline-start: ${colorPercentage(saturation)}%; top: ${colorPercentage(1 - value)}%; --area-x: ${String(saturation)}; --area-y: ${String(1 - value)}; background-color: ${hex}; box-shadow: 0 0 0 2px hsl(var(--background)), 0 1px 3px rgb(0 0 0 / 0.4);`
  }
  if (attrs['data-slot'] === 'color-picker-hue-thumb')
    attrs.style = `left: ${colorPercentage(hue / 360)}%;`
}
const transformCreateColorPopover = (
  node: any,
  target: string,
  config: CreateConfig,
  fieldValues: readonly string[],
): any => {
  if (typeof node === 'string') return node
  const attrs = { ...(node.attrs ?? {}) }
  const token = createColorToken(config, target)
  const hex = createColorHex(config, target)
  const format = createColorFormatValue(fieldValues, target)
  applyCreateColorChannelState(attrs, hex)
  if (attrs['data-slot'] === 'color-picker-format-select') {
    attrs['data-create-color-format'] = target
  }
  if (attrs['data-slot'] === 'color-picker-input') {
    attrs.value = createFormatColor(hex, format)
    attrs['data-create-color-target'] = target
  }
  if (
    attrs['data-slot'] === 'color-picker-area' ||
    attrs['data-slot'] === 'color-picker-hue'
  ) {
    attrs['data-create-color-target'] = target
    attrs['data-create-color-channel'] =
      attrs['data-slot'] === 'color-picker-area' ? 'area' : 'hue'
    attrs['data-create-picker-left'] = '290'
    attrs['data-create-picker-top'] = String(
      { accent: 254, surfaceLight: 340, surfaceDark: 426, chart: 424 }[
        target
      ] ?? 254,
    )
  }
  if (attrs['data-slot'] === 'color-picker-alpha')
    attrs.style = `background: linear-gradient(to right, transparent, ${token});`
  if (node.tag === 'option' && typeof attrs.value === 'string') {
    if (attrs.value === format) attrs.selected = ''
    else delete attrs.selected
  }
  return {
    ...node,
    attrs,
    children: (node.children ?? []).map((child: any) =>
      transformCreateColorPopover(child, target, config, fieldValues),
    ),
  }
}
const transformCreateTokenPopover = (
  node: any,
  token: string,
  value: string,
  top: number,
): any => {
  if (typeof node === 'string') return node
  const attrs = { ...(node.attrs ?? {}) }
  const hex =
    optionValue(tokenToHex(value) as unknown as Option.Option<string>) ?? value
  applyCreateColorChannelState(attrs, hex)
  if (attrs['data-slot'] === 'color-picker-input') {
    attrs.value = hex
    attrs['data-create-token-input'] = token
  }
  if (
    attrs['data-slot'] === 'color-picker-area' ||
    attrs['data-slot'] === 'color-picker-hue'
  ) {
    attrs['data-create-color-target'] = `token:${token}`
    attrs['data-create-color-channel'] =
      attrs['data-slot'] === 'color-picker-area' ? 'area' : 'hue'
    attrs['data-create-picker-left'] = '83'
    attrs['data-create-picker-top'] = String(Math.max(8, Math.round(top)))
  }
  if (attrs['data-slot'] === 'color-picker-alpha')
    attrs.style = `background: linear-gradient(to right, transparent, ${value});`
  if (attrs['data-slot'] === 'popover-content' && attrs.style !== undefined)
    attrs.style = attrs.style.replace(
      /left: [0-9.]+px; top: [0-9.]+px/,
      `left: 83px; top: ${Math.max(8, Math.round(top))}px`,
    )
  return {
    ...node,
    attrs,
    children: (node.children ?? []).map((child: any) =>
      transformCreateTokenPopover(child, token, value, top),
    ),
  }
}
const hexToRgbValues = (hex: string): readonly [number, number, number] => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
]
const rgbToHsvValues = (
  r: number,
  g: number,
  b: number,
): readonly [number, number, number] => {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const delta = max - min
  const hue =
    delta === 0
      ? 0
      : max === rn
        ? 60 * (((gn - bn) / delta) % 6)
        : max === gn
          ? 60 * ((bn - rn) / delta + 2)
          : 60 * ((rn - gn) / delta + 4)
  return [(hue + 360) % 360, max === 0 ? 0 : delta / max, max]
}
const hsvToHex = (hue: number, saturation: number, value: number): string => {
  const c = value * saturation
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1))
  const m = value - c
  const [r, g, b] =
    hue < 60
      ? [c, x, 0]
      : hue < 120
        ? [x, c, 0]
        : hue < 180
          ? [0, c, x]
          : hue < 240
            ? [0, x, c]
            : hue < 300
              ? [x, 0, c]
              : [c, 0, x]
  const channel = (part: number) =>
    Math.round((part + m) * 255)
      .toString(16)
      .padStart(2, '0')
  return `#${channel(r)}${channel(g)}${channel(b)}`
}
const rgbToHslValues = (
  r: number,
  g: number,
  b: number,
): readonly [number, number, number] => {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const lightness = (max + min) / 2
  const delta = max - min
  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1))
  const hue =
    delta === 0
      ? 0
      : max === rn
        ? 60 * (((gn - bn) / delta) % 6)
        : max === gn
          ? 60 * ((bn - rn) / delta + 2)
          : 60 * ((rn - gn) / delta + 4)
  return [(hue + 360) % 360, saturation * 100, lightness * 100]
}
const createFormatColor = (hex: string, format: string): string => {
  const [r, g, b] = hexToRgbValues(hex)
  if (format === 'rgb') return `rgb(${r}, ${g}, ${b})`
  if (format === 'hsl') {
    const [h, sat, l] = rgbToHslValues(r, g, b)
    return `hsl(${Math.round(h)}, ${Math.round(sat)}%, ${Math.round(l)}%)`
  }
  if (format === 'hsb') {
    const [h, sat, v] = rgbToHsvValues(r, g, b)
    return `hsb(${Math.round(h)}, ${Math.round(sat * 100)}%, ${Math.round(v * 100)}%)`
  }
  return hex
}
const hslToRgbValues = (
  hue: number,
  saturation: number,
  lightness: number,
): readonly [number, number, number] => {
  const sat = saturation / 100
  const light = lightness / 100
  const c = (1 - Math.abs(2 * light - 1)) * sat
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1))
  const m = light - c / 2
  const [r, g, b] =
    hue < 60
      ? [c, x, 0]
      : hue < 120
        ? [x, c, 0]
        : hue < 180
          ? [0, c, x]
          : hue < 240
            ? [0, x, c]
            : hue < 300
              ? [x, 0, c]
              : [c, 0, x]
  return [r, g, b].map(v => Math.round((v + m) * 255)) as [
    number,
    number,
    number,
  ]
}
const createColorHexInput = (value: string): string => {
  const trimmed = value.trim()
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase()
  const rgb = trimmed.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/)
  if (rgb) {
    const part = (v: string) => Number(v).toString(16).padStart(2, '0')
    return `#${part(rgb[1] ?? '0')}${part(rgb[2] ?? '0')}${part(rgb[3] ?? '0')}`
  }
  const cylindrical = trimmed.match(
    /^hs[bl]a?\(([\d.]+),\s*([\d.]+)%,\s*([\d.]+)%/,
  )
  if (cylindrical) {
    const hue = Number(cylindrical[1])
    const second = Number(cylindrical[2])
    const third = Number(cylindrical[3])
    const [r, g, b] = trimmed.startsWith('hsb')
      ? (() => {
          const hex = hsvToHex(hue, second / 100, third / 100)
          return hexToRgbValues(hex)
        })()
      : hslToRgbValues(hue, second, third)
    const part = (v: number) => v.toString(16).padStart(2, '0')
    return `#${part(r)}${part(g)}${part(b)}`
  }
  return trimmed
}
const createColorFormatValue = (
  entries: readonly string[],
  target: string,
): string => createFieldValue(entries, `color-format:${target}`) ?? 'hex'
const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const fitCreate = (knob: CreateKnob, value: number) => fit(rangeOf(knob), value)
const applyCreateColor = (
  config: CreateConfig,
  target: string,
  l: number,
  c: number,
  hue: number,
): CreateConfig => {
  if (target === 'accent')
    return {
      ...config,
      hue: fitCreate('hue', hue),
      chroma: fitCreate('chroma', c),
      lightness: fitCreate('lightness', l * 100),
    }
  if (target === 'surfaceLight')
    return {
      ...config,
      surfaceLightness: fitCreate('surfaceLightness', l * 100),
      surfaceSaturation: fitCreate('surfaceSaturation', c),
      base: snapBase(hue, c),
    }
  if (target === 'surfaceDark')
    return {
      ...config,
      surfaceLightnessDark: fitCreate('surfaceLightnessDark', l * 100),
      surfaceSaturation: fitCreate('surfaceSaturation', c),
      base: snapBase(hue, c),
    }
  return { ...config, chartColor: snapChartColor(hue, c) }
}
const patchCreateColorHex = (
  code: string,
  target: string,
  tokenScheme: string,
  nextHex: string,
): string | undefined => {
  if (target.startsWith('token:')) {
    const token = target.slice('token:'.length)
    const parsed = optionValue(
      hexToToken(nextHex) as unknown as Option.Option<string>,
    )
    if (parsed === undefined) return undefined
    const key = tokenScheme === 'dark' ? `dark:${token}` : token
    const current = createConfig(code)
    return encodePreset({
      ...current,
      overrides: { ...current.overrides, [key]: parsed },
    })
  }
  const parsedToken = optionValue(
    hexToToken(nextHex) as unknown as Option.Option<string>,
  )
  const parsedColor =
    parsedToken === undefined
      ? undefined
      : optionValue(
          tokenOklch(parsedToken) as unknown as Option.Option<
            readonly [number, number, number]
          >,
        )
  if (parsedColor === undefined) return undefined
  const [l, c, hue] = parsedColor
  return encodePreset(applyCreateColor(createConfig(code), target, l, c, hue))
}
const transformCreatePickerPopover = (
  node: any,
  picker: string,
  config: CreateConfig,
) =>
  annotateCreatePickerOptions(
    node,
    createPickerFields[picker] ?? picker,
    config,
  )
const updateCreateTokenChildren = (
  node: any,
  value: string,
  ratio: number | undefined,
): any => {
  if (typeof node === 'string') return node
  let children = (node.children ?? []).map((child: any) =>
    updateCreateTokenChildren(child, value, ratio),
  )
  let className = node.className ?? ''
  if (
    node.tag === 'span' &&
    className.includes('font-mono text-xs leading-tight text-muted-foreground')
  )
    children = [value]
  if (
    node.tag === 'span' &&
    className.includes('shrink-0 rounded px-1 py-0.5 text-xs font-semibold') &&
    ratio !== undefined
  ) {
    className = className
      .replace('bg-success/20 text-success', '')
      .replace('bg-warning/20 text-warning', '')
      .replace('bg-destructive/20 text-destructive', '')
    className +=
      ratio >= 4.5
        ? 'bg-success/20 text-success'
        : ratio >= 3
          ? 'bg-warning/20 text-warning'
          : 'bg-destructive/20 text-destructive'
    children = [ratio.toFixed(1)]
  }
  const attrs = { ...(node.attrs ?? {}) }
  if (attrs['data-slot'] === 'color-picker-swatch')
    attrs.style = `background: ${value};`
  return { ...node, className, attrs, children }
}

const createButtonKind = (text: string | undefined) =>
  text === 'Board'
    ? 'board'
    : text === 'Blocks'
      ? 'blocks'
      : text === 'Type'
        ? 'type'
        : text === 'Palette'
          ? 'palette'
          : text === 'Auto'
            ? 'auto'
            : text === 'Light'
              ? 'light'
              : text === 'Dark'
                ? 'dark'
                : undefined
const createSectionKind = (text: string | undefined) =>
  text === 'Tokens'
    ? 'tokens'
    : text === 'Themes'
      ? 'themes'
      : text === 'Color'
        ? 'color'
        : text === 'Shape'
          ? 'shape'
          : text === 'Type'
            ? 'type'
            : text === 'Motion'
              ? 'motion'
              : undefined
const createCalendarDateKey = (date: Date): string =>
  `${String(date.getFullYear())}-${String(date.getMonth() + 1)}-${String(date.getDate())}`
const createCalendarMonthName = (date: Date): string =>
  date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
const createCalendarDayName = (date: Date): string =>
  date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
const createCalendarParse = (key: string): Date => {
  const [year = 2026, month = 11, day = 29] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}
const createCalendarTodayKey = () => createCalendarDateKey(new Date())
const createCalendarShiftedKey = (key: string, offset: number): string => {
  const date = createCalendarParse(key)
  const day = date.getDate()
  date.setDate(1)
  date.setMonth(date.getMonth() + offset)
  const last = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  date.setDate(Math.min(day, last))
  return createCalendarDateKey(date)
}
const createCalendarWalk = (node: any, visit: (node: any) => void): void => {
  if (typeof node === 'string') return
  visit(node)
  for (const child of node.children ?? []) createCalendarWalk(child, visit)
}
const createCalendarChildren = (
  children: readonly any[],
  monthOffset: number,
  selectedDate: string,
  focusDate: string,
): readonly any[] => {
  const root = { children: [...children] }
  let heading: any
  let grid: any
  createCalendarWalk(root, node => {
    if (node.attrs?.id === 'upcoming-payments-calendar-heading') heading = node
    if (node.attrs?.id === 'upcoming-payments-calendar-grid') grid = node
    if (node.attrs?.['aria-label'] === 'Previous month')
      node.attrs = { ...node.attrs, 'data-create-calendar-nav': 'previous' }
    if (node.attrs?.['aria-label'] === 'Next month')
      node.attrs = { ...node.attrs, 'data-create-calendar-nav': 'next' }
  })
  if (heading === undefined || grid === undefined) return children
  const focus = createCalendarParse(focusDate)
  const visible = new Date(focus.getFullYear(), focus.getMonth(), 1)
  const label = createCalendarMonthName(visible)
  heading.children = (heading.children ?? []).map((child: any) =>
    typeof child === 'string' && /^\w+ \d{4}$/.test(child) ? label : child,
  )
  const rows = grid.children ?? []
  const rowTemplate = JSON.parse(JSON.stringify(rows[1]))
  const cellTemplate = JSON.parse(JSON.stringify(rowTemplate?.children?.[0]))
  if (rowTemplate === undefined || cellTemplate === undefined) return children
  const first = new Date(visible.getFullYear(), visible.getMonth(), 1)
  const start = new Date(first)
  start.setDate(first.getDate() - first.getDay())
  const today = createCalendarTodayKey()
  grid.attrs = {
    ...grid.attrs,
    'aria-label': `Calendar, ${label}`,
    'aria-activedescendant': `upcoming-payments-calendar-cell-${focusDate}`,
  }
  grid.children = [
    rows[0],
    ...Array.from({ length: 6 }, (_, rowIndex) => {
      const row = JSON.parse(JSON.stringify(rowTemplate))
      const rowStart = new Date(start)
      rowStart.setDate(start.getDate() + rowIndex * 7)
      row.attrs = {
        ...row.attrs,
        'aria-rowindex': String(rowIndex + 2),
        'aria-label': `Week of ${createCalendarDayName(rowStart).replace(/^\w+, /, '')}`,
      }
      row.children = Array.from({ length: 7 }, (_, columnIndex) => {
        const cell = JSON.parse(JSON.stringify(cellTemplate))
        const date = new Date(rowStart)
        date.setDate(rowStart.getDate() + columnIndex)
        const key = createCalendarDateKey(date)
        const selected = key === selectedDate
        cell.attrs = {
          ...cell.attrs,
          'aria-selected': selected ? 'true' : 'false',
          'aria-colindex': String(columnIndex + 1),
          id: `upcoming-payments-calendar-cell-${key}`,
          ...(key === today ? { 'data-today': '' } : {}),
          ...(selected ? { 'data-selected': '' } : {}),
        }
        const button = cell.children?.[0]
        if (button !== undefined && typeof button !== 'string') {
          button.attrs = {
            ...button.attrs,
            'aria-label': createCalendarDayName(date),
            'data-create-calendar-day': key,
          }
          button.children = [String(date.getDate())]
        }
        return cell
      })
      return row
    }),
  ]
  return root.children
}

const transformCreateNode = (
  node: any,
  canvas: string,
  scheme: string,
  section: string,
  config: CreateConfig,
  presetCode: string,
  presetCopied: boolean,
  presetInput: string,
  presetError: string,
  tokenScheme: string,
  openPicker: string,
  fieldValues: readonly string[],
  scene: string,
  assetType: string,
  checks: readonly string[],
  faqTab: number,
  faqOpen: number,
  shade: number,
  sliderValues: readonly string[],
  calendarMonthOffset: number,
  calendarSelected: string,
  calendarFocus: string,
): any => {
  if (typeof node === 'string') {
    const replacement = createFaqContent[
      ['General', 'Billing', 'Goals'][faqTab] ?? 'General'
    ]?.find(([source]) => source === node)?.[1]
    return replacement ?? node
  }
  const onlyText =
    node.children?.length === 1 && typeof node.children[0] === 'string'
      ? node.children[0]
      : undefined
  const weightedKind =
    node.tag === 'button'
      ? (node.className?.includes('font-medium') ?? false)
        ? createButtonKind(onlyText)
        : (node.className?.includes('font-semibold') ?? false)
          ? createSectionKind(onlyText)
          : undefined
      : undefined
  const kind = weightedKind
  const selected =
    kind !== undefined &&
    (kind === canvas ||
      kind === section ||
      (kind === scheme && ['auto', 'light', 'dark'].includes(kind)))
  let className = node.className ?? ''
  if (kind !== undefined) {
    className = className
      .replace(' bg-foreground text-background', '')
      .replace(' text-muted-foreground hover:text-foreground', '')
    className += selected
      ? ' bg-foreground text-background'
      : ' text-muted-foreground hover:text-foreground'
  }
  if (className.includes('create-board-theme')) {
    className = className
      .split(' ')
      .filter((part: string) => part !== 'light' && part !== 'dark')
      .join(' ')
    if (scheme !== 'auto') className += ` ${scheme}`
  }
  if (
    node.tag === 'button' &&
    className.includes('px-3 py-1 text-xs font-semibold') &&
    (onlyText === 'Light' || onlyText === 'Dark')
  ) {
    const tokenSelected = onlyText.toLowerCase() === tokenScheme
    className = className
      .replace(' bg-foreground text-background', '')
      .replace(' text-muted-foreground hover:text-foreground', '')
    className += tokenSelected
      ? ' bg-foreground text-background'
      : ' text-muted-foreground hover:text-foreground'
  }
  const selectedPreset = createPresetName(presetCode)
  const presetCard =
    node.tag === 'button' &&
    className.includes('flex-col gap-2 rounded-lg border') &&
    createPresetValues.has(createNodeText(node))
      ? createNodeText(node)
      : undefined
  if (presetCard !== undefined) {
    className = className
      .replace(' border-foreground/40 bg-accent', '')
      .replace(' border-border bg-muted/40 hover:bg-muted', '')
    className +=
      presetCard === selectedPreset
        ? ' border-foreground/40 bg-accent'
        : ' border-border bg-muted/40 hover:bg-muted'
  }
  const compactChoice =
    node.tag === 'button' &&
    className.includes('rounded-md px-2 py-1 text-xs font-medium') &&
    onlyText !== undefined
      ? onlyText.toLowerCase()
      : undefined
  if (
    compactChoice !== undefined &&
    (createStyleValues.has(compactChoice) ||
      createIconValues.has(compactChoice))
  ) {
    const choiceSelected =
      compactChoice === config.style || compactChoice === config.iconLibrary
    className = className
      .replace(' bg-foreground text-background', '')
      .replace(
        ' bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground',
        '',
      )
    className += choiceSelected
      ? ' bg-foreground text-background'
      : ' bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
  }
  const attrs = { ...(node.attrs ?? {}) }
  if (
    node.tag === 'div' &&
    className === 'bg-muted-foreground transition-all duration-300' &&
    attrs.style === 'height: 50%;'
  )
    attrs.style = `height: ${String(createFieldValue(sliderValues, 'roller-shades-position-thumb') ?? shade)}%;`
  if (
    attrs['data-slot'] === 'slider-range' &&
    typeof attrs.style === 'string' &&
    attrs.style.includes('width: 50%;')
  )
    attrs.style = attrs.style.replace(
      'width: 50%;',
      `width: ${String(createFieldValue(sliderValues, 'roller-shades-position-thumb') ?? shade)}%;`,
    )
  if (attrs.id === 'roller-shades-position-thumb') {
    const shadeValue = Number(createFieldValue(sliderValues, attrs.id) ?? shade)
    attrs['aria-valuenow'] = String(shadeValue)
    if (typeof attrs.style === 'string')
      attrs.style = attrs.style.replace(
        'left: 50%;',
        `left: ${String(shadeValue)}%;`,
      )
  }
  const kitchenValues = createKitchenSceneValues[scene] ?? [90, 70, 30, 0]
  const createSliderId = attrs.id?.match(
    /^(kitchen-island-(?:brightness|color-temp|volume|fade)|roller-shades-position)-thumb$/,
  )?.[1]
  if (createSliderId !== undefined) attrs['data-create-slider'] = attrs.id
  const kitchenControl = attrs.id?.match(
    /^kitchen-island-(brightness|color-temp|volume|fade)-thumb$/,
  )?.[1]
  if (kitchenControl !== undefined) {
    const controlIndex = ['brightness', 'color-temp', 'volume', 'fade'].indexOf(
      kitchenControl,
    )
    const value = Number(
      createFieldValue(sliderValues, attrs.id ?? '') ??
        kitchenValues[controlIndex] ??
        0,
    )
    attrs['aria-valuenow'] = String(value)
    if (typeof attrs.style === 'string')
      attrs.style = attrs.style.replace(
        /left: \d+%;/,
        `left: ${String(value)}%;`,
      )
  }
  const kitchenTrack = attrs['data-slider-track-id']?.match(
    /^kitchen-island-(brightness|color-temp|volume|fade)$/,
  )?.[1]
  if (kitchenTrack !== undefined) {
    const controlIndex = ['brightness', 'color-temp', 'volume', 'fade'].indexOf(
      kitchenTrack,
    )
    const value = Number(
      createFieldValue(sliderValues, `kitchen-island-${kitchenTrack}-thumb`) ??
        kitchenValues[controlIndex] ??
        0,
    )
    const firstChild = node.children?.[0]
    if (
      firstChild !== undefined &&
      typeof firstChild !== 'string' &&
      firstChild.attrs?.['data-slot'] === 'slider-range' &&
      typeof firstChild.attrs.style === 'string'
    )
      node = {
        ...node,
        children: [
          {
            ...firstChild,
            attrs: {
              ...firstChild.attrs,
              style: firstChild.attrs.style.replace(
                /width: \d+%;/,
                `width: ${String(value)}%;`,
              ),
            },
          },
          ...(node.children ?? []).slice(1),
        ],
      }
  }
  const faqPrefix = ['general', 'billing', 'goals'][faqTab] ?? 'general'
  const faqItemId = attrs.id?.match(/^faq-general-item-item-(\d+)-button$/)?.[1]
  if (faqItemId !== undefined) {
    const itemIndex = Number(faqItemId)
    const open = faqOpen === itemIndex
    attrs.id = `faq-${faqPrefix}-item-item-${faqItemId}-button`
    attrs['aria-controls'] = `faq-${faqPrefix}-item-item-${faqItemId}-panel`
    attrs['aria-expanded'] = open ? 'true' : 'false'
    attrs['data-create-faq-item'] = String(itemIndex)
    if (open) attrs['data-open'] = ''
    else delete attrs['data-open']
  }
  const disclosureIndex = attrs['data-disclosure-trigger']?.match(
    /^faq-general-item-item-(\d+)-button$/,
  )?.[1]
  if (disclosureIndex !== undefined) {
    const open = faqOpen === Number(disclosureIndex)
    attrs['data-disclosure-trigger'] =
      `faq-${faqPrefix}-item-item-${disclosureIndex}-button`
    if (open) attrs['data-disclosure-open'] = ''
    else delete attrs['data-disclosure-open']
    if (typeof attrs.style === 'string')
      attrs.style = open
        ? attrs.style.replace(
            'height: 0px;',
            'height: var(--crease-disclosure-height, auto);',
          )
        : attrs.style.replace(
            'height: var(--crease-disclosure-height, auto);',
            'height: 0px;',
          )
    node = { ...node, attrs }
    const firstChild = node.children?.[0]
    if (firstChild !== undefined && typeof firstChild !== 'string') {
      const childAttrs = { ...(firstChild.attrs ?? {}) }
      if (open) {
        delete childAttrs['aria-hidden']
        delete childAttrs.inert
      } else {
        childAttrs['aria-hidden'] = 'true'
        childAttrs.inert = ''
      }
      node = {
        ...node,
        children: [
          { ...firstChild, attrs: childAttrs },
          ...(node.children ?? []).slice(1),
        ],
      }
    }
  }
  const faqPanelIndex = attrs.id?.match(
    /^faq-general-item-item-(\d+)-panel$/,
  )?.[1]
  if (faqPanelIndex !== undefined) {
    const open = faqOpen === Number(faqPanelIndex)
    attrs.id = `faq-${faqPrefix}-item-item-${faqPanelIndex}-panel`
    if (open) attrs['data-open'] = ''
    else delete attrs['data-open']
  }
  if (className.includes('create-board-theme')) {
    attrs['data-crease-style'] = config.style
    attrs['data-icon-library'] = config.iconLibrary
  }
  if (
    node.tag === 'input' &&
    attrs.placeholder === 'Paste code or CreaseUI URL'
  )
    attrs.value = presetInput
  if (node.tag === 'input' && attrs.id === 'create-preset-input')
    attrs['data-create-preset-input'] = 'true'
  if (
    node.tag === 'div' &&
    className.includes('font-mono text-xs text-muted-foreground') &&
    createNodeText(node).startsWith('--preset ')
  ) {
    attrs['data-crease-style'] = config.style
    attrs['data-icon-library'] = config.iconLibrary
    node = { ...node, children: [`--preset ${presetCode}`] }
  }
  if (
    ['input', 'textarea', 'select'].includes(node.tag) &&
    typeof attrs.id === 'string' &&
    attrs.id !== 'create-preset-input'
  ) {
    attrs['data-create-field'] = attrs.id
    const fieldValue = createFieldValue(fieldValues, attrs.id)
    if (fieldValue !== undefined) attrs.value = fieldValue
  }
  if (node.tag === 'button' && onlyText !== undefined) {
    const toggleGroup = ['Cooking', 'Dining', 'Nightlight', 'Focus'].includes(
      onlyText,
    )
      ? 'scene'
      : ['Stocks', 'ETFs', 'REITs'].includes(onlyText)
        ? 'assetType'
        : ['Open', 'Half', 'Closed'].includes(onlyText)
          ? 'shade'
          : undefined
    if (toggleGroup !== undefined) {
      const current =
        toggleGroup === 'scene'
          ? scene
          : toggleGroup === 'assetType'
            ? assetType
            : shade === 0
              ? 'Open'
              : shade === 100
                ? 'Closed'
                : 'Half'
      attrs['data-create-toggle-group'] = toggleGroup
      attrs['data-create-toggle-value'] = onlyText
      attrs['aria-pressed'] = current === onlyText ? 'true' : 'false'
    }
  }
  if (
    node.tag === 'button' &&
    (attrs.role === 'switch' ||
      attrs.role === 'checkbox' ||
      attrs.role === 'radio') &&
    typeof attrs.id === 'string'
  ) {
    attrs['data-create-check'] = attrs.id
    const checked =
      createFieldValue(checks, attrs.id) ??
      createDefaultChecks[attrs.id] ??
      'false'
    attrs['aria-checked'] = checked
    attrs['aria-labelledby'] = `${attrs.id.replace(/-control$/, '')}-label`
    if (checked === 'true') attrs['data-checked'] = ''
    else delete attrs['data-checked']
    if (checked === 'mixed') attrs['data-indeterminate'] = ''
    else delete attrs['data-indeterminate']
  }
  const createFaqIndex = attrs.id?.match(/^faq-tabs-tab-(\d+)$/)?.[1]
  if (createFaqIndex !== undefined) {
    attrs['data-create-faq-tab'] = createFaqIndex
    attrs['aria-selected'] =
      Number(createFaqIndex) === faqTab ? 'true' : 'false'
  }
  const cardMenuItems =
    typeof attrs.id === 'string' ? createCardMenuItems(attrs.id) : undefined
  if (cardMenuItems !== undefined && typeof attrs.id === 'string') {
    attrs['data-create-card-select'] = attrs.id
    attrs['aria-expanded'] =
      openPicker === `menu:${attrs.id}` ? 'true' : 'false'
  }
  const cardSelectOptions =
    typeof attrs.id === 'string' ? createCardSelectOptions[attrs.id] : undefined
  if (cardSelectOptions !== undefined && typeof attrs.id === 'string') {
    attrs['data-create-card-select'] = attrs.id
    attrs['aria-expanded'] =
      openPicker === `select:${attrs.id}` ? 'true' : 'false'
  }
  const createActionText = node.tag === 'button' ? createNodeText(node) : ''
  if (
    createActionText === 'Apply Preset' ||
    createActionText === 'Shuffle' ||
    createActionText === 'Reset' ||
    createActionText === 'Copy Registry JSON' ||
    createActionText === 'Copied'
  )
    attrs['data-create-action'] = createActionText
  const triggerPicker =
    attrs.id === 'create-base-picker-button'
      ? 'base'
      : attrs.id === 'create-font-picker-button'
        ? 'font'
        : attrs.id === 'create-heading-picker-button'
          ? 'heading'
          : attrs.id === 'create-accent-picker-popover-button'
            ? 'accent'
            : attrs.id === 'create-surface-light-picker-popover-button'
              ? 'surfaceLight'
              : attrs.id === 'create-surface-dark-picker-popover-button'
                ? 'surfaceDark'
                : attrs.id === 'create-chart-picker-popover-button'
                  ? 'chart'
                  : undefined
  if (triggerPicker !== undefined)
    attrs['aria-expanded'] = triggerPicker === openPicker ? 'true' : 'false'
  const tokenTrigger = attrs.id?.match(
    /^create-token-(.+)-picker-popover-button$/,
  )?.[1]
  if (tokenTrigger !== undefined)
    attrs['aria-expanded'] =
      openPicker === `token:${tokenTrigger}` ? 'true' : 'false'
  if (
    createActionText === 'Copy Registry JSON' ||
    createActionText === 'Copied'
  )
    attrs['data-create-preset-code'] = presetCode
  let children = (node.children ?? []).map((child: any) =>
    transformCreateNode(
      child,
      canvas,
      scheme,
      section,
      config,
      presetCode,
      presetCopied,
      presetInput,
      presetError,
      tokenScheme,
      openPicker,
      fieldValues,
      scene,
      assetType,
      checks,
      faqTab,
      faqOpen,
      shade,
      sliderValues,
      calendarMonthOffset,
      calendarSelected,
      calendarFocus,
    ),
  )
  if (attrs.id === 'upcoming-payments-calendar')
    children = [
      ...createCalendarChildren(
        children,
        calendarMonthOffset,
        calendarSelected,
        createCalendarShiftedKey(calendarFocus, calendarMonthOffset),
      ),
    ]
  if (cardSelectOptions !== undefined && typeof attrs.id === 'string') {
    const selected =
      createFieldValue(fieldValues, attrs.id) ?? cardSelectOptions[0] ?? ''
    children = updateCreateSelectTriggerChildren(
      { children },
      selected,
    ).children
  }
  if (
    node.tag === 'div' &&
    className === 'mt-2 space-y-2' &&
    presetError !== ''
  )
    children = [
      ...children.slice(0, 2),
      {
        tag: 'p',
        className: 'text-xs text-destructive',
        children: [presetError],
      },
      ...children.slice(2),
    ]
  if (
    node.tag === 'button' &&
    presetCopied &&
    createNodeText(node) === 'Copy Registry JSON'
  )
    children = children.map(function replaceCopiedText(child: any): any {
      if (typeof child === 'string')
        return child === 'Copy Registry JSON' ? 'Copied' : child
      return {
        ...child,
        children: (child.children ?? []).map((nested: any) =>
          replaceCopiedText(nested),
        ),
      }
    })
  if (triggerPicker !== undefined) {
    if (
      ['accent', 'surfaceLight', 'surfaceDark', 'chart'].includes(triggerPicker)
    )
      children = updateCreateColorTriggerChildren(
        { children },
        createColorHex(config, triggerPicker),
        createColorToken(config, triggerPicker),
      ).children
    else {
      const triggerField = createPickerFields[triggerPicker] ?? triggerPicker
      const triggerValue = (config as unknown as Record<string, unknown>)[
        triggerField
      ]
      if (typeof triggerValue === 'string')
        children = updateCreatePickerTriggerChildren(
          { children },
          createTitleCase(triggerValue),
        ).children
    }
  }
  const customTokenCount = Object.keys(config.overrides).length
  if (
    node.tag === 'div' &&
    className === 'flex items-center justify-between gap-2' &&
    customTokenCount > 0
  )
    children = [
      ...children,
      {
        tag: 'button',
        className:
          'rounded-md border border-border px-2 py-1 text-xs font-semibold text-muted-foreground hover:bg-accent hover:text-accent-foreground',
        attrs: { type: 'button', 'data-create-tokens-clear': 'true' },
        children: [`Clear ${customTokenCount} custom`],
      },
    ]
  const segmentField = createSegmentFields[node.attrs?.['data-seg'] ?? '']
  if (segmentField !== undefined)
    children = annotateCreateOptions(
      { ...node, children },
      segmentField,
      config,
    ).children
  const rowKey = node.attrs?.['data-token']
  if (typeof rowKey === 'string') {
    const token = rowKey.replace(/^dark:/, '')
    const key = tokenScheme === 'dark' ? `dark:${token}` : token
    const effectiveTokens = presetTokens(
      config,
      tokenScheme === 'dark' ? 'dark' : 'light',
    )
    const value = effectiveTokens[token] ?? ''
    const pair = tokenPair(token)
    const ratio =
      pair === undefined
        ? undefined
        : optionValue(
            contrastRatio(
              value,
              effectiveTokens[pair] ?? '',
            ) as unknown as Option.Option<number>,
          )
    attrs['data-token'] = key
    const overridden = key in config.overrides
    className = className
      .replace('border-foreground/30 bg-accent', 'border-border bg-muted/40')
      .replace('border-border bg-muted/40', 'border-border bg-muted/40')
    if (overridden)
      className = className.replace(
        'border-border bg-muted/40',
        'border-foreground/30 bg-accent',
      )
    children = updateCreateTokenChildren(
      { ...node, children },
      value,
      ratio,
    ).children
    if (overridden)
      children = [
        ...children,
        {
          tag: 'button',
          className:
            'shrink-0 rounded bg-secondary px-1 py-0.5 text-xs font-semibold uppercase text-secondary-foreground transition-colors hover:bg-secondary/60',
          attrs: {
            type: 'button',
            title: `Reset ${token}`,
            'aria-label': `Reset ${token}`,
            'data-create-token-reset': token,
          },
          children: ['custom'],
        },
      ]
  }
  return {
    ...node,
    className,
    attrs,
    children,
  }
}
const createPageDom = (
  canvas: string,
  scheme: string,
  section: string,
  presetCode: string,
  presetCopied: boolean,
  presetInput: string,
  presetError: string,
  tokenScheme: string,
  openPicker: string,
  fieldValues: readonly string[],
  scene: string,
  assetType: string,
  checks: readonly string[],
  faqTab: number,
  faqOpen: number,
  shade: number,
  sliderValues: readonly string[],
  calendarMonthOffset: number,
  calendarSelected: string,
  calendarFocus: string,
) => {
  const config = createConfig(presetCode)
  return [
    createDom[0],
    canvas === 'board'
      ? createDom[1]
      : (createCanvasDom[canvas] ?? createDom[1]),
    section === 'tokens'
      ? createDom[2]
      : (createSectionDom[section] ?? createDom[2]),
  ].map(node =>
    transformCreateNode(
      node,
      canvas,
      scheme,
      section,
      config,
      presetCode,
      presetCopied,
      presetInput,
      presetError,
      tokenScheme,
      openPicker,
      fieldValues,
      scene,
      assetType,
      checks,
      faqTab,
      faqOpen,
      shade,
      sliderValues,
      calendarMonthOffset,
      calendarSelected,
      calendarFocus,
    ),
  )
}
const createThemeStyle = (presetCode: string) =>
  new HtmlElement('style').children(presetCss(createConfig(presetCode)))

const blockCategoryCount = (category: string) =>
  category === 'dashboards'
    ? 13
    : category === 'sidebars'
      ? 17
      : category === 'authentication'
        ? 2
        : category === 'tables'
          ? 2
          : 34
const blockCategoryMatches = (category: string, id: string) => {
  if (category === 'all') return true
  if (category === 'dashboards')
    return (
      id === 'dashboard-01' ||
      id === 'chart-analytics-dashboard' ||
      id.startsWith('creaseui-')
    )
  if (category === 'sidebars')
    return id.startsWith('sidebar-') || id === 'app-shell-01'
  if (category === 'authentication') return id.startsWith('login-')
  if (category === 'tables') return id.startsWith('tablecn')
  return true
}
const transformBlocksNode = (
  node: any,
  category: string,
  owner?: string,
  copyPath?: string,
  copied = false,
): any => {
  if (typeof node === 'string')
    return node.endsWith(' blocks · Tailwind')
      ? `${String(blockCategoryCount(category))} blocks · Tailwind`
      : node
  const onlyText =
    node.children?.length === 1 && typeof node.children[0] === 'string'
      ? node.children[0]
      : undefined
  const buttonCategory =
    onlyText === 'All blocks'
      ? 'all'
      : onlyText === 'Dashboards'
        ? 'dashboards'
        : onlyText === 'Sidebars'
          ? 'sidebars'
          : onlyText === 'Authentication'
            ? 'authentication'
            : onlyText === 'Tables'
              ? 'tables'
              : undefined
  const selected = buttonCategory === category
  const hasCodeFile = node.attrs?.['data-code-file'] !== undefined
  const isCopyButton =
    node.tag === 'button' && node.attrs?.title === 'Copy code'
  const copyAttrs =
    isCopyButton && owner !== undefined && copyPath !== undefined
      ? {
          'data-block-owner': owner,
          'data-copy-path': copyPath,
          ...(copied
            ? { title: 'Copied', 'aria-label': `${owner} source copied` }
            : {}),
        }
      : {}
  const copyChildren =
    isCopyButton && copied
      ? [
          {
            tag: 'img',
            className: 'lucide size-4 lucide-check',
            attrs: {
              src: 'data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%221em%22%20height%3D%221em%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20display%3D%22block%22%20aria-hidden%3D%22true%22%20class%3D%22lucide%20size-4%20lucide-check%22%20style%3D%22box-sizing%3A%20border-box%3B%20vertical-align%3A%20middle%3B%20flex-shrink%3A%200%3B%22%3E%3Cpath%20d%3D%22M20%206%209%2017l-5-5%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E',
              alt: '',
              width: '16',
              height: '16',
              'aria-hidden': 'true',
            },
            children: [],
          },
        ]
      : undefined
  return {
    ...node,
    ...(isCopyButton
      ? {
          attrs: {
            ...node.attrs,
            ...copyAttrs,
          },
          ...(copyChildren === undefined ? {} : { children: copyChildren }),
        }
      : {}),
    ...(hasCodeFile && owner !== undefined
      ? {
          attrs: {
            ...node.attrs,
            'data-block-owner': owner,
          },
        }
      : {}),
    ...(buttonCategory === undefined
      ? {}
      : {
          className:
            node.className
              .replace(' bg-foreground text-background', '')
              .replace(' text-muted-foreground hover:text-foreground', '')
              .replace(' bg-muted text-foreground', '') +
            (selected
              ? ' bg-muted text-foreground'
              : ' text-muted-foreground hover:text-foreground'),
          attrs: {
            ...node.attrs,
            ...(hasCodeFile && owner !== undefined
              ? { 'data-block-owner': owner }
              : {}),
            'aria-pressed': selected ? 'true' : 'false',
          },
        }),
    children: (copyChildren ?? node.children ?? []).map((child: any) =>
      transformBlocksNode(child, category, owner, copyPath, copied),
    ),
  }
}
const primaryBlockCodeFile = (node: any): string | undefined => {
  if (typeof node !== 'string') {
    const direct = node.attrs?.['data-code-file']
    if (direct !== undefined) return direct
    for (const child of node.children ?? []) {
      const found = primaryBlockCodeFile(child)
      if (found !== undefined) return found
    }
  }
  return undefined
}
const selectedBlockCodeFile = (
  entries: readonly string[],
  id: string,
): string | undefined =>
  entries.find(entry => entry.startsWith(`${id}\0`))?.slice(id.length + 1)
const visibleBlocksDom = (
  category: string,
  openBlockCodes: readonly string[],
  blockCodeFiles: readonly string[],
  copiedBlockCode: string,
) =>
  blocksDom
    .map(node => {
      const id =
        typeof node === 'string' ? undefined : node.attrs?.['data-block']
      const base = id === undefined ? node : (blockCodeDom[id] ?? node)
      const selected =
        id === undefined ? undefined : selectedBlockCodeFile(blockCodeFiles, id)
      const primary = primaryBlockCodeFile(base)
      const variant =
        id !== undefined &&
        selected !== undefined &&
        selected !== primary &&
        blockCodeFileDom[id]?.[selected] !== undefined
          ? blockCodeFileDom[id]?.[selected]
          : undefined
      const source =
        id !== undefined && openBlockCodes.includes(id)
          ? (variant ?? base)
          : node
      const currentPath = variant === undefined ? primary : selected
      const copied =
        id !== undefined &&
        currentPath !== undefined &&
        copiedBlockCode === `${id}\0${currentPath}`
      return transformBlocksNode(source, category, id, currentPath, copied)
    })
    .filter(
      node =>
        typeof node === 'string' ||
        node.tag !== 'section' ||
        blockCategoryMatches(category, node.attrs?.id ?? ''),
    )

const findSerializedSlot = (node: any, slot: string): any => {
  if (typeof node === 'string') return undefined
  if (node.attrs?.['data-slot'] === slot) return node
  for (const child of node.children ?? []) {
    const found = findSerializedSlot(child, slot)
    if (found !== undefined) return found
  }
  return undefined
}
const sidebarMobileDialog = (children: readonly any[], side: string): any => ({
  tag: 'dialog',
  className:
    'fixed inset-0 z-50 m-0 block h-full max-h-none w-full max-w-none overflow-visible border-0 bg-transparent p-0 text-inherit md:hidden',
  attrs: {
    'data-slot': 'sidebar-mobile-modal',
    'aria-label': 'Sidebar',
    id: 'sidebar-mobile-modal',
    open: '',
    style: 'position: fixed; inset: 0px; z-index: 2147483601;',
  },
  children: [
    {
      tag: 'aside',
      className: `fixed inset-y-0 z-50 flex w-(--sidebar-width-mobile) max-w-[calc(100vw-2rem)] flex-col bg-sidebar text-sidebar-foreground shadow-xl md:hidden ${side === 'right' ? 'right-0 border-l' : 'left-0 border-r'}`,
      attrs: { 'data-slot': 'sidebar-mobile' },
      children: [
        ...children,
        {
          tag: 'button',
          className:
            'absolute top-2 right-2 inline-flex size-8 items-center justify-center rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring md:hidden',
          attrs: {
            type: 'button',
            'aria-label': 'Close sidebar',
            'data-block-mobile-close': '',
          },
          children: [
            {
              tag: 'svg',
              className: 'lucide lucide-x',
              attrs: {
                xmlns: 'http://www.w3.org/2000/svg',
                viewBox: '0 0 24 24',
                width: '1em',
                height: '1em',
                fill: 'none',
                stroke: 'currentColor',
                'stroke-width': '2',
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round',
                display: 'block',
                'aria-hidden': 'true',
              },
              children: [
                { tag: 'path', attrs: { d: 'M18 6 6 18' }, children: [] },
                { tag: 'path', attrs: { d: 'm6 6 12 12' }, children: [] },
              ],
            },
          ],
        },
      ],
    },
    {
      tag: 'button',
      className: 'fixed inset-0 z-40 bg-black/50 md:hidden',
      attrs: {
        type: 'button',
        'aria-label': 'Close sidebar backdrop',
        'data-block-mobile-close': '',
      },
      children: [],
    },
  ],
})
const replaceBlockVersionLabel = (node: any, selected: string): any => {
  if (typeof node === 'string') return /^v\d/.test(node) ? `v${selected}` : node
  return {
    ...node,
    children: (node.children ?? []).map((child: any) =>
      replaceBlockVersionLabel(child, selected),
    ),
  }
}
const hasBlockVersionTrigger = (node: any): boolean => {
  if (typeof node === 'string') return false
  return (
    node.attrs?.id?.endsWith('version-switcher-trigger') === true ||
    (node.children ?? []).some((child: any) => hasBlockVersionTrigger(child))
  )
}
const blockVersionCheck = {
  tag: 'svg',
  className: 'lucide lucide-check ml-auto size-4',
  attrs: {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    width: '1em',
    height: '1em',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    display: 'block',
    'aria-hidden': 'true',
  },
  children: [{ tag: 'path', attrs: { d: 'M20 6 9 17l-5-5' }, children: [] }],
}
const blockVersionMenuItem = (version: string, selected: string): any => ({
  tag: 'div',
  className:
    "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[active=true]:bg-accent data-[active=true]:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  attrs: {
    role: 'menuitem',
    'data-active': version === selected ? 'true' : 'false',
    tabindex: version === selected ? '0' : '-1',
    'data-block-version': version,
  },
  children: [
    {
      tag: 'span',
      className: 'flex-1',
      attrs: {},
      children: [
        {
          tag: 'span',
          className: 'contents',
          attrs: {},
          children: [
            `v${version}`,
            ...(version === selected ? [blockVersionCheck] : []),
          ],
        },
      ],
    },
  ],
})
const blockVersionMenu = (triggerId: string, selected: string): any => ({
  tag: 'div',
  className:
    'absolute z-50 min-w-[8rem] overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md top-full mt-1 left-0',
  attrs: {
    role: 'menu',
    'aria-label': 'Select documentation version',
    'data-slot': 'dropdown-menu-content',
    id: triggerId.replace('trigger', 'content'),
    tabindex: '-1',
    style: `position: fixed; position-anchor: --${triggerId.replace('-trigger', '-menu')}; left: anchor(left); top: calc(0.25rem + anchor(bottom)); width: max-content; height: max-content; max-width: calc(-8px + 100vw); position-try: flip-block; max-height: calc(-8px + 100vh); overflow-y: auto;`,
  },
  children: ['1.0.1', '1.1.0-alpha', '2.0.0-beta1'].map(version =>
    blockVersionMenuItem(version, selected),
  ),
})
const replaceCollapsibleChevron = (node: any, open: boolean): any => {
  if (typeof node === 'string') return node
  const isChevron = node.className?.includes('lucide-chevron-right') === true
  return {
    ...node,
    ...(isChevron
      ? {
          className: open
            ? node.className.includes('rotate-90')
              ? node.className
              : `${node.className} rotate-90`
            : node.className.replace(' rotate-90', ''),
        }
      : {}),
    children: (node.children ?? []).map((child: any) =>
      replaceCollapsibleChevron(child, open),
    ),
  }
}
const hasSelectedBlockRow = (node: any): boolean => {
  if (typeof node === 'string') return false
  return (
    node.attrs?.['data-block-row-selected'] === 'true' ||
    (node.children ?? []).some((child: any) => hasSelectedBlockRow(child))
  )
}
const transformBlockPreviewNode = (
  node: any,
  collapsed: boolean,
  collapsible: string,
  mobileOpen: boolean,
  versionMenuOpen: boolean,
  selectedVersion: string,
  collapsibleToggles: readonly string[],
  delivery: string,
  selectedRows: readonly string[],
  sortColumn: string,
  sortDirection: string,
): any => {
  if (typeof node === 'string') {
    if (delivery === 'express')
      return node.replaceAll('$8.00', '$12.00').replaceAll('$268.40', '$272.40')
    if (delivery === 'pickup')
      return node.replaceAll('$8.00', '$0.00').replaceAll('$268.40', '$260.40')
    if (node === '0 of 8 rows selected.')
      return `${String(selectedRows.length)} of 8 rows selected.`
    return node
  }
  const attrs = { ...(node.attrs ?? {}) }
  if (node.tag === 'th') {
    const text = serializedNodeText(node)
    const sortKey =
      text === 'Header' ? 'header' : text === 'Target' ? 'target' : undefined
    if (sortKey !== undefined)
      attrs['aria-sort'] = sortColumn === sortKey ? sortDirection : 'none'
  }
  if (node.tag === 'button') {
    const text = serializedNodeText(node)
    if (text === 'Header' || text === 'Target')
      attrs['data-block-sort'] = text === 'Header' ? 'header' : 'target'
  }
  if (attrs['data-slot'] === 'sidebar-wrapper')
    attrs.style =
      '--sidebar-width:16rem;--sidebar-width-mobile:18rem;--sidebar-width-icon:3rem;'
  const isVersionTrigger =
    attrs.id?.endsWith('version-switcher-trigger') === true
  if (isVersionTrigger) {
    attrs['aria-haspopup'] = 'menu'
    attrs['aria-expanded'] = versionMenuOpen ? 'true' : 'false'
    attrs['aria-controls'] = attrs.id.replace('trigger', 'content')
    attrs.style = `anchor-name: --${attrs.id.replace('-trigger', '-menu')};`
    attrs['data-block-version-trigger'] = ''
    if (versionMenuOpen) attrs['data-open'] = ''
    else delete attrs['data-open']
  }
  let children = node.children ?? []
  if (attrs['data-slot'] === 'sidebar') {
    attrs['data-state'] = collapsed ? 'collapsed' : 'expanded'
    attrs['data-collapsible'] = collapsed ? collapsible : ''
    if (mobileOpen) {
      const inner = children
        .map((child: any) => findSerializedSlot(child, 'sidebar-inner'))
        .find((child: any) => child !== undefined)
      children = [
        sidebarMobileDialog(
          inner?.children ?? [],
          attrs['data-side'] ?? 'left',
        ),
        ...children,
      ]
    }
  }
  const rowMatch = attrs['aria-label']?.match(/^Select row (\d+)$/)
  const allRows = attrs['aria-label'] === 'Select all rows on this page'
  if (rowMatch !== null && rowMatch !== undefined) {
    const rowId = rowMatch[1] ?? ''
    const selected = selectedRows.includes(rowId)
    attrs['data-block-table-row'] = rowId
    attrs['aria-checked'] = selected ? 'true' : 'false'
    attrs['data-block-row-selected'] = selected ? 'true' : 'false'
    if (selected) attrs['data-checked'] = ''
    else delete attrs['data-checked']
  }
  if (allRows) {
    const pageRows = ['1', '2', '3', '4', '5']
    const selected = pageRows.every(row => selectedRows.includes(row))
    attrs['data-block-table-row'] = 'all'
    attrs['aria-checked'] = selected ? 'true' : 'false'
    attrs['data-block-row-selected'] = selected ? 'true' : 'false'
    if (selected) attrs['data-checked'] = ''
    else delete attrs['data-checked']
  }
  const deliveryMatch = attrs.id?.match(/^checkout-delivery-option-(\d)$/)
  if (deliveryMatch !== null && deliveryMatch !== undefined) {
    const values = ['standard', 'express', 'pickup']
    const value = values[Number(deliveryMatch[1] ?? 0)] ?? 'standard'
    attrs['data-block-delivery'] = value
    if (value === delivery) {
      attrs['data-checked'] = ''
      attrs['data-active'] = ''
      attrs.tabindex = '0'
    } else {
      delete attrs['data-checked']
      delete attrs['data-active']
      attrs.tabindex = '-1'
    }
  }
  const collapsibleTrigger = attrs['data-slot'] === 'collapsible-trigger'
  const collapsibleContent = attrs['data-slot'] === 'collapsible-content'
  let collapsibleOpen = false
  if (collapsibleTrigger || collapsibleContent) {
    const triggerId = collapsibleTrigger
      ? attrs.id
      : (attrs.id ?? '').replace(/-panel$/, '-button')
    const initialOpen = attrs['data-open'] !== undefined
    collapsibleOpen = collapsibleToggles.includes(triggerId)
      ? !initialOpen
      : initialOpen
    if (collapsibleOpen) attrs['data-open'] = ''
    else delete attrs['data-open']
    if (collapsibleTrigger) {
      attrs['aria-expanded'] = collapsibleOpen ? 'true' : 'false'
      attrs['data-block-collapsible'] = triggerId
    }
  }
  let transformedChildren = children.map((child: any) =>
    transformBlockPreviewNode(
      child,
      collapsed,
      collapsible,
      mobileOpen,
      versionMenuOpen,
      selectedVersion,
      collapsibleToggles,
      delivery,
      selectedRows,
      sortColumn,
      sortDirection,
    ),
  )
  if (collapsibleTrigger)
    transformedChildren = transformedChildren.map((child: any) =>
      replaceCollapsibleChevron(child, collapsibleOpen),
    )
  if (
    versionMenuOpen &&
    attrs['data-slot'] === 'dropdown-menu' &&
    hasBlockVersionTrigger(node)
  ) {
    const triggerId = findSerializedSlot(node, 'dropdown-menu-trigger')?.attrs
      ?.id
    transformedChildren = [
      ...transformedChildren,
      blockVersionMenu(
        triggerId ?? 'sidebar-01-version-switcher-trigger',
        selectedVersion,
      ),
    ]
  }
  if (isVersionTrigger)
    transformedChildren = transformedChildren.map((child: any) =>
      replaceBlockVersionLabel(child, selectedVersion),
    )
  if (node.tag === 'tr' && transformedChildren.some(hasSelectedBlockRow)) {
    attrs['data-selected'] = ''
    if (
      typeof node.className === 'string' &&
      !node.className.includes('bg-muted/50')
    )
      node = { ...node, className: `${node.className} bg-muted/50` }
  }
  return {
    ...node,
    attrs,
    children: transformedChildren,
  }
}
const blockPreviewSidebarCollapsible = (path: string) =>
  path.includes('sidebar-07') ||
  path.includes('sidebar-09') ||
  path.includes('sidebar-16')
    ? 'icon'
    : 'offcanvas'
const fixDashboardPageSizeNode = (node: any): any => {
  if (typeof node === 'string') return node
  const isPageSize = node.attrs?.id === 'data-table-document-sections-page-size'
  return {
    ...node,
    children: (node.children ?? []).map((child: any) => {
      const fixed = fixDashboardPageSizeNode(child)
      if (isPageSize && typeof fixed !== 'string' && fixed.tag === 'option') {
        const attrs = { ...(fixed.attrs ?? {}) }
        if (attrs.value === '10') attrs.selected = ''
        else delete attrs.selected
        return { ...fixed, attrs }
      }
      return fixed
    }),
  }
}
const hasDashboardRowControl = (node: any): boolean => {
  if (typeof node === 'string') return false
  const marker = node.attrs?.['data-block-table-row']
  return (
    (marker !== undefined && marker !== 'all') ||
    (node.children ?? []).some((child: any) => hasDashboardRowControl(child))
  )
}
const dashboardRowValues: Readonly<Record<string, number>> = {
  'Cover page': 18,
  'Table of contents': 29,
  'Executive summary': 10,
  'Technical approach': 27,
  Design: 2,
  Capabilities: 20,
  'Integration plan': 19,
  Appendix: 12,
}
const dashboardRowHeader = (text: string) =>
  Object.keys(dashboardRowValues).find(header => text.startsWith(header))
const sortDashboardRowsNode = (
  node: any,
  column: string,
  direction: string,
): any => {
  if (typeof node === 'string') return node
  const children = (node.children ?? []).map((child: any) =>
    sortDashboardRowsNode(child, column, direction),
  )
  if (node.tag === 'tbody' && column !== '') {
    const rows = children.filter((child: any) => child.tag === 'tr')
    const others = children.filter((child: any) => child.tag !== 'tr')
    const sorted = [...rows].sort((left: any, right: any) => {
      const leftText = serializedNodeText(left)
      const rightText = serializedNodeText(right)
      const leftHeader = dashboardRowHeader(leftText) ?? ''
      const rightHeader = dashboardRowHeader(rightText) ?? ''
      const result =
        column === 'target'
          ? (dashboardRowValues[leftHeader] ?? 0) -
            (dashboardRowValues[rightHeader] ?? 0)
          : leftHeader.localeCompare(rightHeader)
      return direction === 'descending' ? -result : result
    })
    return { ...node, children: [...sorted, ...others] }
  }
  return { ...node, children }
}
const transformDashboardPaginationNode = (
  node: any,
  pageSize: number,
  page: number,
  counter: { row: number },
): any => {
  if (typeof node === 'string') {
    if (node.startsWith('Page 1 of'))
      return `Page ${String(page)} of ${String(Math.ceil(8 / pageSize))}`
    return node
  }
  if (node.tag === 'tr' && hasDashboardRowControl(node)) {
    counter.row += 1
    const start = (page - 1) * pageSize + 1
    const end = page * pageSize
    if (counter.row < start || counter.row > end) return undefined
  }
  const attrs = { ...(node.attrs ?? {}) }
  if (attrs['aria-label'] === 'Go to previous page') {
    attrs['data-block-pagination'] = 'previous'
    if (page === 1) attrs.disabled = ''
    else delete attrs.disabled
  }
  if (attrs['aria-label'] === 'Go to next page') {
    attrs['data-block-pagination'] = 'next'
    if (page >= Math.ceil(8 / pageSize)) attrs.disabled = ''
    else delete attrs.disabled
  }
  const isPageSize = attrs.id === 'data-table-document-sections-page-size'
  const children = (node.children ?? [])
    .map((child: any) => {
      const fixed = transformDashboardPaginationNode(
        child,
        pageSize,
        page,
        counter,
      )
      if (
        isPageSize &&
        typeof fixed !== 'string' &&
        fixed !== undefined &&
        fixed.tag === 'option'
      ) {
        const optionAttrs = { ...(fixed.attrs ?? {}) }
        if (optionAttrs.value === String(pageSize)) optionAttrs.selected = ''
        else delete optionAttrs.selected
        return { ...fixed, attrs: optionAttrs }
      }
      return fixed
    })
    .filter((child: any) => child !== undefined)
  return { ...node, attrs, children }
}
const serializedNodeText = (node: any): string =>
  typeof node === 'string'
    ? node
    : (node.children ?? [])
        .map((child: any) => serializedNodeText(child))
        .join('')
const inboxFilterButton = (node: any): string | undefined => {
  if (node.tag !== 'button' || node.attrs?.['data-variant'] === undefined)
    return undefined
  const text = serializedNodeText(node)
  return text === 'All'
    ? 'all'
    : text === 'Unread'
      ? 'unread'
      : text === 'Starred'
        ? 'starred'
        : undefined
}
const inboxRowVisible = (text: string, filter: string) => {
  const unread =
    text.includes('Re: Q4 restock forecast') ||
    text.includes('Deploy finished: storefront v2.31') ||
    text.includes('Question about the trade program')
  const starred =
    text.includes('Re: Q4 restock forecast') ||
    text.includes('Question about the trade program')
  return filter === 'unread' ? unread : filter === 'starred' ? starred : true
}
const inboxButtonClass = (className: string, selected: boolean) =>
  selected
    ? className.replace(
        'hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-accent-foreground dark:hover:bg-muted/50',
        'bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
      )
    : className.replace(
        'bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
        'hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-accent-foreground dark:hover:bg-muted/50',
      )
const transformInboxFilterNode = (node: any, filter: string): any => {
  if (typeof node === 'string') return node
  if (node.tag === 'tr' && !inboxRowVisible(serializedNodeText(node), filter))
    return undefined
  const buttonFilter = inboxFilterButton(node)
  const attrs = { ...(node.attrs ?? {}) }
  let className = node.className
  if (buttonFilter !== undefined) {
    const selected = buttonFilter === filter
    attrs['data-block-mail-filter'] = buttonFilter
    attrs['data-variant'] = selected ? 'secondary' : 'ghost'
    if (typeof className === 'string')
      className = inboxButtonClass(className, selected)
  }
  return {
    ...node,
    ...(className === node.className ? {} : { className }),
    attrs,
    children: (node.children ?? [])
      .map((child: any) => transformInboxFilterNode(child, filter))
      .filter((child: any) => child !== undefined),
  }
}
const inboxThreads: Readonly<Record<string, any>> = {
  nora: {
    sender: 'Nora Patel',
    email: 'nora@lumen.supply',
    monogram: 'NP',
    subject: 'Re: Q4 restock forecast',
    receivedDetail: 'Today · 9:41 AM · to me',
    reply: 'Reply to Nora…',
    messages: [
      'Forecast file is attached — the supplier moved the fleece line up two weeks, so the October window is tighter than we planned.',
      'I can hold the current allocation if the ops team confirms the extra dock time by Thursday.',
    ],
  },
  ops: {
    sender: 'Ops Bot',
    email: 'ops@atlas.dev',
    monogram: 'OB',
    subject: 'Deploy finished: storefront v2.31',
    receivedDetail: 'Today · 9:12 AM · to me',
    reply: 'Reply to Ops…',
    messages: [
      'Storefront v2.31 deployed to production at 09:08 — all 42 checks passed.',
      'Canary traffic is holding at 10%. The rollback window stays open until noon.',
    ],
  },
  kofi: {
    sender: 'Kofi Mensah',
    email: 'kofi@adlergoods.com',
    monogram: 'KM',
    subject: 'Invoice #2184 paid',
    receivedDetail: 'Yesterday · 4:22 PM · to me',
    reply: 'Reply to Kofi…',
    messages: [
      'Invoice #2184 for $2,184.00 was paid this afternoon — the receipt is attached.',
      'The order moved to fulfillment and the packing slip went to the warehouse.',
    ],
  },
  priya: {
    sender: 'Priya Nair',
    email: 'priya@fieldnotes.co',
    monogram: 'PN',
    subject: 'Question about the trade program',
    receivedDetail: 'Yesterday · 11:03 AM · to me',
    reply: 'Reply to Priya…',
    messages: [
      'Do we still get the Q4 tier pricing if we split the order across two warehouses?',
      'Happy to send the purchase order today if the terms hold.',
    ],
  },
  liam: {
    sender: 'Liam Ortiz',
    email: 'liam@depotline.io',
    monogram: 'LO',
    subject: 'Dock schedule for October',
    receivedDetail: 'Monday · 8:15 AM · to me',
    reply: 'Reply to Liam…',
    messages: [
      'Dock 2 is reserved October 6–9 for the fleece delivery.',
      'Can you confirm the truck count? The depot needs it by Friday.',
    ],
  },
}
const inboxThreadBySubject = (text: string) =>
  Object.entries(inboxThreads).find(
    ([, thread]) => thread.subject === text,
  )?.[0]
const replaceInboxDetailText = (value: string, thread: any) => {
  const nora = inboxThreads.nora
  if (value === nora.sender) return thread.sender
  if (value === nora.email) return thread.email
  if (value === nora.monogram) return thread.monogram
  if (value === nora.subject) return thread.subject
  if (value === nora.receivedDetail) return thread.receivedDetail
  if (value === nora.reply) return thread.reply
  if (value === nora.messages[0]) return thread.messages[0]
  if (value === nora.messages[1]) return thread.messages[1]
  return value
}
const transformInboxThreadNode = (
  node: any,
  selected: string,
  inTable = false,
): any => {
  const thread = inboxThreads[selected] ?? inboxThreads.nora
  if (typeof node === 'string')
    return inTable ? node : replaceInboxDetailText(node, thread)
  const nowInTable = inTable || node.attrs?.['data-slot'] === 'table-container'
  const attrs = { ...(node.attrs ?? {}) }
  let className = node.className
  if (nowInTable && node.tag === 'button') {
    const id = inboxThreadBySubject(serializedNodeText(node))
    if (id !== undefined) {
      const isSelected = id === selected
      attrs['data-block-mail-thread'] = id
      attrs['data-variant'] = isSelected ? 'secondary' : 'ghost'
      if (typeof className === 'string')
        className = inboxButtonClass(className, isSelected)
    }
  }
  if (!nowInTable && typeof attrs.placeholder === 'string')
    attrs.placeholder = replaceInboxDetailText(attrs.placeholder, thread)
  return {
    ...node,
    ...(className === node.className ? {} : { className }),
    attrs,
    children: (node.children ?? []).map((child: any) =>
      transformInboxThreadNode(child, selected, nowInTable),
    ),
  }
}
const catalogProducts = [
  { format: 'Template', name: 'Studio Portfolio' },
  { format: 'Template', name: 'Field Notes Blog' },
  { format: 'Icon set', name: 'Waypoint · 420 icons' },
  { format: 'Icon set', name: 'Meridian · 260 icons' },
  { format: 'Font', name: 'Copper Sans family' },
  { format: 'Font', name: 'Ledger Mono' },
  { format: 'Template', name: 'Atlas Docs theme' },
  { format: 'Preset', name: 'Ember chart presets' },
]
const catalogKinds: Readonly<Record<string, string>> = {
  all: 'All',
  Template: 'Templates',
  'Icon set': 'Icon sets',
  Font: 'Fonts',
  Preset: 'Presets',
}
const catalogProduct = (text: string) =>
  catalogProducts.find(product => text.includes(product.name))
const catalogVisible = (product: any, kind: string, query: string) => {
  const normalized = query.trim().toLowerCase()
  return (
    (kind === 'all' || product.format === kind) &&
    (normalized === '' ||
      product.name.toLowerCase().includes(normalized) ||
      product.format.toLowerCase().includes(normalized))
  )
}
const catalogSearchIcon = {
  tag: 'svg',
  className: 'lucide lucide-search size-5 shrink-0',
  attrs: {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  },
  children: [
    { tag: 'path', attrs: { d: 'm21 21-4.34-4.34' }, children: [] },
    { tag: 'circle', attrs: { cx: '11', cy: '11', r: '8' }, children: [] },
  ],
}
const catalogEmptyNode = (query: string) => ({
  tag: 'div',
  className:
    'flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border-dashed p-6 text-center text-balance md:p-12',
  attrs: { 'data-slot': 'empty' },
  children: [
    {
      tag: 'div',
      className:
        "mb-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6",
      attrs: { 'data-slot': 'empty-icon', 'data-variant': 'icon' },
      children: [catalogSearchIcon],
    },
    {
      tag: 'div',
      className: 'flex max-w-sm flex-col items-center gap-2 text-center',
      attrs: { 'data-slot': 'empty-header' },
      children: [
        {
          tag: 'h2',
          className: 'text-lg font-medium tracking-tight',
          attrs: { 'data-slot': 'empty-title' },
          children: ['No assets match'],
        },
        {
          tag: 'div',
          className:
            'text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
          attrs: { 'data-slot': 'empty-description' },
          children: [
            `Nothing matches "${query}". Try a different search or clear the filter.`,
          ],
        },
      ],
    },
    {
      tag: 'div',
      className:
        'flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance',
      attrs: { 'data-slot': 'empty-content' },
      children: [
        {
          tag: 'button',
          className: `group/button inline-flex shrink-0 items-center justify-center rounded-md border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px data-[disabled]:pointer-events-none data-[disabled]:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50 h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2`,
          attrs: {
            'data-slot': 'button',
            'data-state': 'idle',
            'data-variant': 'outline',
            'data-size': 'default',
            type: 'button',
            tabindex: '0',
            'data-block-catalog-clear': '',
          },
          children: ['Clear search'],
        },
      ],
    },
  ],
})
const transformCardGridNode = (node: any, kind: string, query: string): any => {
  if (typeof node === 'string') return node
  const attrs = { ...(node.attrs ?? {}) }
  let className = node.className
  if (attrs.id === 'catalog-search') attrs.value = query
  const text = serializedNodeText(node)
  if (node.tag === 'button') {
    const catalogKind = Object.entries(catalogKinds).find(
      ([, label]) => label === text,
    )?.[0]
    if (catalogKind !== undefined) {
      const selected = catalogKind === kind
      attrs['data-block-catalog-kind'] = catalogKind
      attrs['data-variant'] = selected ? 'secondary' : 'ghost'
      if (typeof className === 'string')
        className = inboxButtonClass(className, selected)
    }
  }
  const children = (node.children ?? [])
    .map((child: any) => {
      const transformed = transformCardGridNode(child, kind, query)
      if (
        transformed !== undefined &&
        typeof transformed !== 'string' &&
        transformed.attrs?.['data-slot'] === 'card'
      ) {
        const product = catalogProduct(serializedNodeText(transformed))
        if (product !== undefined && !catalogVisible(product, kind, query))
          return undefined
      }
      return transformed
    })
    .filter((child: any) => child !== undefined)
  if (
    typeof className === 'string' &&
    className.includes('grid-cols-1') &&
    className.includes('min-[700px]') &&
    !children.some(
      (child: any) =>
        typeof child !== 'string' && child.attrs?.['data-slot'] === 'card',
    )
  )
    return catalogEmptyNode(query)
  return {
    ...node,
    ...(className === node.className ? {} : { className }),
    attrs,
    children,
  }
}
const kanbanDefaultLanes = ['Backlog', 'In progress', 'Review', 'Done']
const kanbanLaneFromLabel = (label: string) =>
  kanbanDefaultLanes.find(lane => label === `Reorder ${lane} column`)
const kanbanBorder =
  'border: 2px dashed color-mix(in oklab, var(--primary) 60%, transparent); border-radius: var(--radius-xl);'
const transformKanbanNode = (
  node: any,
  order: readonly string[],
  moving: string,
): any => {
  if (typeof node === 'string') return node
  const attrs = { ...(node.attrs ?? {}) }
  const label = attrs['aria-label']
  if (node.attrs?.role === 'group' && kanbanDefaultLanes.includes(label)) {
    attrs.style =
      moving === label
        ? kanbanBorder
        : 'border: 2px dashed transparent; border-radius: var(--radius-xl);'
  }
  if (node.tag === 'button' && typeof label === 'string') {
    const lane = kanbanLaneFromLabel(label)
    if (lane !== undefined) {
      attrs['data-block-kanban-lane'] = lane
      attrs['aria-pressed'] = moving === lane ? 'true' : 'false'
    }
  }
  const children = (node.children ?? []).map((child: any) =>
    transformKanbanNode(child, order, moving),
  )
  const groups = children.filter(
    (child: any) =>
      typeof child !== 'string' &&
      child.attrs?.role === 'group' &&
      kanbanDefaultLanes.includes(child.attrs?.['aria-label']),
  )
  if (groups.length >= 2) {
    const position = new Map(order.map((lane, index) => [lane, index]))
    children.sort((left: any, right: any) => {
      const leftLane = left.attrs?.['aria-label']
      const rightLane = right.attrs?.['aria-label']
      if (!kanbanDefaultLanes.includes(leftLane)) return 0
      if (!kanbanDefaultLanes.includes(rightLane)) return 0
      return (position.get(leftLane) ?? 0) - (position.get(rightLane) ?? 0)
    })
  }
  return { ...node, attrs, children }
}
const kanbanLiveNode = (announcement: string) => ({
  tag: 'div',
  className: 'min-w-0',
  attrs: {
    'aria-live': 'assertive',
    style:
      'clip: rect(0px, 0px, 0px, 0px); height: 1px; margin: -1px; overflow: hidden; position: absolute; white-space: nowrap; width: 1px;',
  },
  children: announcement === '' ? [] : [announcement],
})
const checkoutFieldNames = [
  'email',
  'phoneNumber',
  'firstName',
  'lastName',
  'address',
  'city',
  'postal',
  'card',
  'expiry',
  'cvc',
  'country',
]
const checkoutFields = (encoded: string): Record<string, string> => {
  try {
    return JSON.parse(encoded) as Record<string, string>
  } catch {
    return {}
  }
}
const transformCheckoutNode = (node: any, encoded: string): any => {
  if (typeof node === 'string') return node
  const fields = checkoutFields(encoded)
  const attrs = { ...(node.attrs ?? {}) }
  const id = attrs.id
  const name =
    typeof id === 'string' && id.startsWith('checkout-')
      ? id.slice('checkout-'.length)
      : undefined
  if (name !== undefined && checkoutFieldNames.includes(name)) {
    attrs['data-block-checkout-field'] = name
    if (node.tag === 'input') attrs.value = fields[name] ?? ''
  }
  const children = (node.children ?? []).map((child: any) => {
    const transformed = transformCheckoutNode(child, encoded)
    if (
      name === 'country' &&
      transformed !== undefined &&
      typeof transformed !== 'string' &&
      transformed.tag === 'option'
    ) {
      const optionAttrs = { ...(transformed.attrs ?? {}) }
      if (optionAttrs.value === (fields.country ?? 'us'))
        optionAttrs.selected = ''
      else delete optionAttrs.selected
      return { ...transformed, attrs: optionAttrs }
    }
    return transformed
  })
  return { ...node, attrs, children }
}
const transformTableDirectionNode = (node: any, rtl: boolean): any => {
  if (typeof node === 'string') {
    if (node === 'LTR' || node === 'RTL') return rtl ? 'RTL' : 'LTR'
    return node
  }
  const attrs = { ...(node.attrs ?? {}) }
  if (
    node.className === 'flex h-full w-full flex-col gap-2.5 p-1' ||
    node.className === 'relative flex h-dvh w-full flex-col gap-2 p-1'
  )
    attrs.dir = rtl ? 'rtl' : 'ltr'
  if (node.tag === 'button' && attrs['aria-label'] !== undefined) {
    const label = attrs['aria-label']
    if (label === 'Switch to RTL layout' || label === 'Switch to LTR layout') {
      attrs['aria-label'] = rtl
        ? 'Switch to LTR layout'
        : 'Switch to RTL layout'
      attrs['data-block-table-direction'] = ''
    }
    if (label === 'LTR' || label === 'RTL') {
      attrs['aria-label'] = rtl ? 'RTL' : 'LTR'
      attrs['data-block-table-direction'] = ''
    }
  }
  return {
    ...node,
    attrs,
    children: (node.children ?? []).map((child: any) =>
      transformTableDirectionNode(child, rtl),
    ),
  }
}
const transformBlockPreviewDom = (
  nodes: readonly any[],
  path: string,
  collapsed: boolean,
  mobileOpen: boolean,
  versionMenuOpen: boolean,
  selectedVersion: string,
  collapsibleToggles: readonly string[],
  delivery: string,
  selectedRows: readonly string[],
  pageSize: number,
  page: number,
  sortColumn: string,
  sortDirection: string,
  catalogKind: string,
  catalogQuery: string,
  kanbanOrder: readonly string[],
  kanbanMoving: string,
  kanbanAnnouncement: string,
  checkoutFieldsEncoded: string,
  tableRtl: boolean,
  mailFilter: string,
  mailThread: string,
) =>
  nodes.flatMap(node => {
    const transformed = transformBlockPreviewNode(
      node,
      collapsed,
      blockPreviewSidebarCollapsible(path),
      mobileOpen,
      versionMenuOpen,
      selectedVersion,
      collapsibleToggles,
      delivery,
      selectedRows,
      sortColumn,
      sortDirection,
    )
    if (path.includes('dashboard-01'))
      return transformDashboardPaginationNode(
        sortDashboardRowsNode(transformed, sortColumn, sortDirection),
        pageSize,
        page,
        { row: 0 },
      )
    if (path.includes('kanban-board'))
      return [
        transformKanbanNode(transformed, kanbanOrder, kanbanMoving),
        kanbanLiveNode(kanbanAnnouncement),
      ]
    if (path.includes('tablecn'))
      return transformTableDirectionNode(transformed, tableRtl)
    if (path.includes('checkout-form'))
      return transformCheckoutNode(transformed, checkoutFieldsEncoded)
    if (path.includes('card-grid'))
      return transformCardGridNode(transformed, catalogKind, catalogQuery)
    return path.includes('inbox-table')
      ? transformInboxThreadNode(
          transformInboxFilterNode(transformed, mailFilter),
          mailThread,
        )
      : transformed
  })

const slugify = (value: string) => value.toLowerCase().replaceAll(' ', '-')

const docsMain = (h: DocHtml, className = '') =>
  h.main
    .class(`docs-main${className === '' ? '' : ` ${className}`}`)
    .attrs({ id: 'docs-main', tabindex: '-1' })

const guideLinks = [
  { href: '/docs/getting-started', label: 'Get Started' },
  { href: '/docs/theming', label: 'Theming' },
  { href: '/docs/lint', label: 'Lint rules' },
  { href: '/docs/tutorial', label: 'Tutorial' },
]

const componentLink = (
  h: DocHtml,
  { title, slug }: (typeof catalogOrder)[number],
) =>
  h.a
    .class('docs-nav-link')
    .attrs({
      href: componentPath(slug),
      'aria-current':
        route.tag === 'component' && route.slug === slug ? 'page' : undefined,
    })
    .children(title)

const groupedEntries = (query: string) => {
  const terms = query.trim().toLowerCase().split(/\s+/)
  return catalogGroups.flatMap(group => {
    const entries = group.entries.filter(({ title, slug }) =>
      terms.every(
        term => title.toLowerCase().includes(term) || slug.includes(term),
      ),
    )
    return entries.length === 0 ? [] : [{ ...group, entries }]
  })
}

const behaviorLinks = (h: DocHtml) => {
  const primitives = behaviors
    .filter(entry => entry.kind === 'primitive')
    .slice()
    .sort((left, right) => left.title.localeCompare(right.title, 'en'))
  return h.div.class('docs-nav-group').children(
    h.h2.class('docs-nav-group-title').children('Behaviors'),
    h.ul.children(
      h.li.key('all-behaviors').children(
        h.a
          .class('docs-nav-link')
          .attrs({
            href: '/docs/behaviors',
            'aria-current':
              guidePath === '/docs/behaviors' ? 'page' : undefined,
          })
          .children('All Behaviors'),
      ),
      primitives.map(entry =>
        h.li.key(entry.slug).children(
          h.a
            .class('docs-nav-link')
            .attrs({
              href: entry.docs,
              'aria-current': guidePath === entry.docs ? 'page' : undefined,
            })
            .children(entry.title),
        ),
      ),
    ),
  )
}

const sidebar = (
  h: DocHtml,
  query: string,
  groups: ReturnType<typeof groupedEntries>,
) =>
  h.nav
    .class('docs-component-nav')
    .attr('aria-label', 'Documentation')
    .children(
      h.div.class('docs-nav-group').children(
        h.ul.children(
          guideLinks.map(({ href, label }) =>
            h.li.key(href).children(
              h.a
                .class('docs-nav-link')
                .attrs({
                  href,
                  'aria-current': guidePath === href ? 'page' : undefined,
                })
                .children(label),
            ),
          ),
        ),
      ),
      groups.map(({ label, entries }) =>
        h.div
          .key(label)
          .class('docs-nav-group')
          .children(
            h.h2.class('docs-nav-group-title').children(label),
            h.ul.children(
              entries.map(entry =>
                h.li.key(entry.slug).children(componentLink(h, entry)),
              ),
            ),
          ),
      ),
      behaviorLinks(h),
      groups.length === 0
        ? h.p
            .attr('role', 'status')
            .children('No components match your search.')
        : undefined,
    )

const docsHeader = (
  h: DocHtml,
  dark: boolean,
  query: string,
  groups: ReturnType<typeof groupedEntries>,
) =>
  h.header.class('docs-header').children(
    h.div.class('docs-frame', 'docs-header-content').children(
      h.a.class('docs-brand').attr('href', '/').children('crease/ui'),
      h.nav
        .class('docs-global-nav')
        .attr('aria-label', 'Documentation')
        .children(
          [
            [
              '/docs/getting-started',
              'Docs',
              guidePath.startsWith('/docs'),
            ] as const,
            ['/create', 'Create', guidePath === '/create'] as const,
            [
              '/charts/area',
              'Charts',
              guidePath.startsWith('/charts'),
            ] as const,
            ['/blocks', 'Blocks', guidePath.startsWith('/blocks')] as const,
          ].map(([href, label, active]) =>
            h.a
              .attrs({
                href,
                'aria-current': active ? 'page' : undefined,
              })
              .children(label),
          ),
        ),
      h.div.class('docs-header-actions').children(
        h.button
          .class('docs-search-trigger')
          .attrs({
            type: 'button',
            'aria-label': 'Search documentation',
          })
          .on('click', () => DocsMessage.OpenedSearch())
          .children(
            Icon(h, { name: 'search', size: 'sm' }),
            h.span.class('docs-search-label').children('Search docs…'),
            h.kbd.children('Ctrl/⌘ K'),
          ),
        h.a
          .class('docs-renderer-link')
          .attrs({
            href: otherRendererPath ?? location.href,
            'aria-label': `View this page in ${otherRenderer.label}`,
          })
          .children(
            h.span.class('docs-renderer-label').children(otherRenderer.label),
            Icon(h, { name: 'arrow-up-right', size: 'sm' }),
          ),
        h.a
          .class('docs-github-link')
          .attrs({
            href: 'https://github.com/Potti1234/creaseui',
            target: '_blank',
            rel: 'noreferrer',
            'aria-label': 'GitHub repository',
            title: 'GitHub repository',
          })
          .children(Icon(h, { name: 'github', size: 'sm' })),
        h.button
          .class('docs-theme-toggle')
          .attrs({
            type: 'button',
            'aria-label': dark
              ? 'Switch to light theme'
              : 'Switch to dark theme',
            title: dark ? 'Switch to light theme' : 'Switch to dark theme',
          })
          .on('click', () => {
            window.localStorage.setItem(
              'creaseui-effect-docs-theme',
              dark ? 'light' : 'dark',
            )
            return DocsMessage.ToggledTheme()
          })
          .children(Icon(h, { name: dark ? 'sun' : 'moon', size: 'sm' })),
        h.details
          .class('docs-mobile-nav')
          .children(
            h.summary
              .attr('aria-label', 'Browse docs')
              .children(Icon(h, { name: 'menu', size: 'sm' })),
            sidebar(h, query, groups),
          ),
      ),
    ),
  )

const catalog = (h: DocHtml, groups: ReturnType<typeof groupedEntries>) =>
  docsMain(h).children(
    h.h1.children('Components'),
    h.p
      .class('docs-description')
      .children('Browse CreaseUI components for Effect UI.'),
    groups.map(({ label, entries }) =>
      h.section
        .key(label)
        .class('docs-category')
        .children(
          h.h2.children(label),
          h.ul
            .class('docs-directory')
            .children(
              entries.map(entry =>
                h.li.key(entry.slug).children(componentLink(h, entry)),
              ),
            ),
        ),
    ),
    groups.length === 0
      ? h.p.children('No components match your search.')
      : undefined,
  )

const sectionHeading = (h: DocHtml, id: string, title: string) =>
  h.h2.class('docs-section-heading').children(
    title,
    h.a
      .class('docs-heading-link')
      .attrs({ href: `#${id}`, 'aria-label': `Link to ${title}` })
      .children('#'),
  )

const codePanel = (
  h: DocHtml,
  id: string,
  code: string,
  language = 'typescript',
) => {
  const inputId = `${id}-toggle`
  return h.div.class('docs-code-panel').children(
    h.input.class('docs-code-checkbox').attrs({
      id: inputId,
      type: 'checkbox',
    }),
    h.div.class('docs-code-clip').children(
      CodeBlock(h, {
        id: `${id}-code`,
        language,
        languageLabel: false,
        props: { code },
        width: '100%',
        container: 'section',
      }),
    ),
    h.label
      .class('docs-code-expander')
      .attrs({ for: inputId })
      .children(
        h.span.class('docs-view-code').children('View Code'),
        h.span.class('docs-hide-code').children('Hide Code'),
      ),
  )
}

const exampleCardWithSource = (
  h: DocHtml,
  slug: string,
  meta: ExampleMetadata,
  index: number,
  instance: 'hero' | 'section',
  implementation: DocsExampleImplementation,
) => {
  const idPrefix = `docs-${slug}-${String(index)}-${instance}`
  return h.div
    .class('docs-example-card')
    .attr('data-layout', meta.previewLayout)
    .children(
      h.div
        .class('docs-example-stage', meta.previewClass)
        .attr('data-example-preview', '')
        .children(
          implementation.view(h, { exampleIndex: index, instance, idPrefix }),
        ),
      codePanel(
        h,
        idPrefix,
        `// ${metadataBySlug[slug]?.title ?? slug} — ${implementation.title}\n${implementation.source}`,
      ),
    )
}

const behaviorListFor = (h: DocHtml, slug: string) => {
  const keys = componentBehaviors[slug]?.[renderer] ?? []
  const related = keys.flatMap(key => {
    const entry = behaviorBySlug.get(key)
    return entry?.kind === 'primitive' ? [entry] : []
  })
  return related.length === 0
    ? h.p.class('docs-muted').children('No shared behaviors.')
    : h.ul
        .class('docs-compact-list')
        .children(
          related.map(entry =>
            h.li
              .key(entry.slug)
              .children(
                h.a
                  .class('docs-inline-link')
                  .attr('href', entry.docs)
                  .children(entry.title),
                h.span.class('docs-muted').children(` ${entry.description}`),
              ),
          ),
        )
}

const implementationSections = (h: DocHtml, slug: string) => {
  const entries = behaviors.filter(entry => entry.owner === slug)
  if (entries.length === 0) return undefined
  return h.section
    .attr('id', 'implementation')
    .class('docs-section')
    .children(
      sectionHeading(h, 'implementation', 'Implementation'),
      entries.map((entry: BehaviorEntry) =>
        h.article
          .key(entry.slug)
          .class('docs-implementation-entry')
          .children(
            h.h3.children(entry.title),
            h.p.class('docs-muted').children(entry.description),
            h.a
              .class('docs-inline-link')
              .attr(
                'href',
                `https://github.com/Potti1234/creaseui/blob/codex/effect-ui-port/effect-ui/src/behaviors/${entry.slug}.ts`,
              )
              .children('View implementation source'),
          ),
      ),
    )
}

const migrationNotice = (h: DocHtml, missing: number, expected: number) =>
  missing === 0
    ? undefined
    : h.div
        .class('docs-pending')
        .children(
          h.p.children(
            `${String(missing)} of ${String(expected)} live examples for this page are still awaiting their Effect UI port.`,
          ),
        )

const component = (h: DocHtml, slug: string, title: string) => {
  const metadata = metadataBySlug[slug]
  const docs = componentDocsPages[slug]
  const entries = (metadata?.examples ?? []).map((meta, index) => {
    const implementation = docs?.examples[index]
    return {
      meta,
      index,
      implementation:
        implementation?.title === meta.title ? implementation : undefined,
    }
  })
  const missing = entries.filter(
    entry => entry.implementation === undefined,
  ).length
  const visibleEntries = entries.filter(entry => entry.meta.heroOnly !== true)
  const heroEntry =
    entries.find(entry => entry.meta.heroOnly === true) ?? entries[0]
  const index = catalogOrder.findIndex(entry => entry.slug === slug)
  const previous = catalogOrder[index - 1]
  const next = catalogOrder[index + 1]
  const pageLink = (entry: typeof previous, relation: string) =>
    entry === undefined
      ? undefined
      : h.a
          .attrs({ href: componentPath(entry.slug), rel: relation })
          .children(
            h.span.children(relation === 'prev' ? 'Previous' : 'Next'),
            entry.title,
          )

  if (metadata === undefined) {
    return docsMain(h).children(
      h.h1.children(title),
      h.div
        .class('docs-pending')
        .children(h.p.children('Metadata for this component is missing.')),
    )
  }

  const hasImplementation = behaviors.some(entry => entry.owner === slug)
  const toc = [
    ['architecture', 'Architecture'],
    ['behaviors', 'Behaviors'],
    ...(hasImplementation
      ? [['implementation', 'Implementation'] as const]
      : []),
    ['installation', 'Installation'],
    ['usage', 'Usage'],
    ...(metadata.sections ?? []).map(
      section => [section.id, section.title] as const,
    ),
    ['composition', 'Composition'],
    ...visibleEntries.map(({ meta, index: exampleIndex }) => {
      const baseId = meta.sectionId ?? slugify(meta.title)
      const id = visibleEntries.some(
        (entry, index) =>
          index !== exampleIndex &&
          (entry.meta.sectionId ?? slugify(entry.meta.title)) === baseId,
      )
        ? `${baseId}-${String(exampleIndex)}`
        : baseId
      return [id, meta.title] as const
    }),
    ...(metadata.styling === undefined
      ? []
      : [['styling', 'Styling'] as const]),
    ...(metadata.keyboard === undefined
      ? []
      : [['keyboard-interaction', 'Keyboard'] as const]),
    ...(metadata.accessibility === undefined
      ? []
      : [['accessibility', 'Accessibility'] as const]),
    ['api-reference', 'API Reference'],
  ]

  const usage =
    docs?.usage ??
    `// Effect UI usage documentation for ${title} is being migrated.\n// The live examples below are the authoritative reference.`

  return h.div.class('docs-component-grid').children(
    docsMain(h).children(
      h.nav
        .class('docs-breadcrumb')
        .attr('aria-label', 'Breadcrumb')
        .children(
          h.a.attr('href', '/docs/getting-started').children('Docs'),
          h.span.attr('aria-hidden', 'true').children('/'),
          h.a.attr('href', catalogPath).children('Components'),
          h.span.attr('aria-hidden', 'true').children('/'),
          h.span.attr('aria-current', 'page').children(title),
        ),
      h.header.class('docs-page-header').children(
        h.h1.children(title),
        h.p
          .class('docs-description')
          .children(effectText(metadata.description)),
        h.div.class('docs-page-meta').children(
          h.span
            .class('docs-kind-badge')
            .children(
              metadata.kind === 'helper'
                ? 'Stateless helper'
                : metadata.kind === 'submodel'
                  ? 'Stateful submodel'
                  : 'Composed recipe',
            ),
          h.span.class('docs-muted').children('Installed as source'),
          h.a
            .class('docs-inline-link')
            .attr(
              'href',
              metadata.apiHref?.includes('foldkit.dev') === true
                ? 'https://github.com/Effect-TS/ui'
                : (metadata.apiHref ?? 'https://github.com/Effect-TS/ui'),
            )
            .children(effectText(metadata.apiDescription ?? 'API reference')),
          h.a
            .class('docs-inline-link')
            .attr(
              'href',
              `https://github.com/Potti1234/creaseui/blob/codex/effect-ui-port/effect-ui/src/ui/${slug}.ts`,
            )
            .children('Source'),
        ),
      ),
      migrationNotice(h, missing, entries.length),
      heroEntry?.implementation === undefined
        ? undefined
        : h.div
            .class('docs-hero')
            .children(
              exampleCardWithSource(
                h,
                slug,
                heroEntry.meta,
                heroEntry.index,
                'hero',
                heroEntry.implementation,
              ),
            ),
      h.section
        .attr('id', 'architecture')
        .class('docs-architecture')
        .children(
          h.div.children(
            h.h2.children('How it fits Effect UI'),
            h.p
              .class('docs-muted')
              .children(
                effectText(
                  metadata.architecture ??
                    'Architecture documentation is pending.',
                ),
              ),
          ),
          h.code.children(metadata.kind),
        ),
      h.section
        .attr('id', 'behaviors')
        .class('docs-section')
        .children(
          sectionHeading(h, 'behaviors', 'Behaviors'),
          behaviorListFor(h, slug),
        ),
      implementationSections(h, slug),
      h.section
        .attr('id', 'installation')
        .class('docs-section')
        .children(
          sectionHeading(h, 'installation', 'Installation'),
          h.p
            .class('docs-muted')
            .children(
              'CLI (npm / pnpm / yarn / bun) · Manual: copy the registry-owned source into your app',
            ),
          codePanel(
            h,
            `docs-${slug}-installation`,
            `npx shadcn@latest add @crease-effect/effect-${slug}`,
            'bash',
          ),
        ),
      h.section
        .attr('id', 'usage')
        .class('docs-section')
        .children(
          sectionHeading(h, 'usage', 'Usage'),
          codePanel(h, `docs-${slug}-usage`, usage),
        ),
      (metadata.sections ?? []).map(section =>
        h.section
          .key(section.id)
          .attr('id', section.id)
          .class('docs-section')
          .children(
            sectionHeading(h, section.id, section.title),
            h.p.class('docs-muted').children(effectText(section.description)),
            section.code === undefined
              ? undefined
              : codePanel(h, `docs-${slug}-${section.id}`, section.code),
          ),
      ),
      (docs?.composition ?? metadata.composition)
        ? h.section
            .attr('id', 'composition')
            .class('docs-section')
            .children(
              sectionHeading(h, 'composition', 'Composition'),
              codePanel(
                h,
                `docs-${slug}-composition`,
                docs?.composition ?? metadata.composition ?? '',
              ),
            )
        : undefined,
      visibleEntries.map(({ meta, index: exampleIndex, implementation }) => {
        const baseId = meta.sectionId ?? slugify(meta.title)
        const id = visibleEntries.some(
          (entry, index) =>
            index !== exampleIndex &&
            (entry.meta.sectionId ?? slugify(entry.meta.title)) === baseId,
        )
          ? `${baseId}-${String(exampleIndex)}`
          : baseId
        return h.section
          .key(id)
          .attr('id', id)
          .class('docs-section', 'docs-example-section')
          .children(
            sectionHeading(h, id, meta.title),
            meta.description === undefined
              ? undefined
              : h.p
                  .class('docs-example-description')
                  .children(effectText(meta.description)),
            implementation === undefined
              ? h.div
                  .class('docs-pending')
                  .children(
                    h.p.children('This live Effect UI example is pending.'),
                  )
              : exampleCardWithSource(
                  h,
                  slug,
                  meta,
                  exampleIndex,
                  'section',
                  implementation,
                ),
          )
      }),
      metadata.styling === undefined
        ? undefined
        : h.section
            .attr('id', 'styling')
            .class('docs-section')
            .children(
              sectionHeading(h, 'styling', 'Styling'),
              h.p.class('docs-muted').children(effectText(metadata.styling)),
            ),
      metadata.keyboard === undefined
        ? undefined
        : h.section
            .attr('id', 'keyboard-interaction')
            .class('docs-section')
            .children(
              sectionHeading(h, 'keyboard-interaction', 'Keyboard interaction'),
              h.dl
                .class('docs-keyboard-list')
                .children(
                  metadata.keyboard.map(([key, behavior]) =>
                    h.div
                      .key(key)
                      .children(h.dt.children(key), h.dd.children(behavior)),
                  ),
                ),
            ),
      metadata.accessibility === undefined
        ? undefined
        : h.section
            .attr('id', 'accessibility')
            .class('docs-section')
            .children(
              sectionHeading(h, 'accessibility', 'Accessibility'),
              h.p
                .class('docs-muted')
                .children(effectText(metadata.accessibility)),
            ),
      h.section
        .attr('id', 'api-reference')
        .class('docs-section')
        .children(
          sectionHeading(h, 'api-reference', 'API Reference'),
          docs?.apiEntries === undefined || docs.apiEntries.length === 0
            ? h.p
                .class('docs-muted')
                .children(
                  'Accurate Effect UI API entries are being generated for this component.',
                )
            : h.div.class('docs-api-table').children(
                docs.apiEntries.map(entry =>
                  h.div
                    .key(entry.name)
                    .class('docs-api-entry')
                    .children(
                      h.h3.children(entry.name),
                      h.p.class('docs-muted').children(entry.kind),
                      h.pre.children(h.code.children(entry.signature)),
                    ),
                ),
              ),
        ),
      h.nav
        .class('docs-pager')
        .attr('aria-label', 'Adjacent components')
        .children(pageLink(previous, 'prev'), pageLink(next, 'next')),
    ),
    h.aside
      .class('docs-toc')
      .children(
        h.nav
          .attr('aria-label', 'On this page')
          .children(
            h.p.class('docs-toc-title').children('On this page'),
            h.ul.children(
              toc.map(([id, label]) =>
                h.li
                  .key(id)
                  .children(h.a.attr('href', `#${id}`).children(label)),
              ),
            ),
          ),
      ),
  )
}

const guidePage = (
  h: DocHtml,
  { title, description, toc, view }: DocsGuide,
) => {
  const content = docsMain(h, 'guide-main').children(
    h.h1.children(title),
    description === undefined
      ? undefined
      : h.p.class('docs-description').children(description),
    h.div.class('docs-article').children(view(h)),
  )
  return toc === undefined
    ? content
    : h.div
        .class('docs-component-grid')
        .children(
          content,
          h.aside
            .class('docs-toc')
            .children(
              h.nav
                .attr('aria-label', 'On this page')
                .children(
                  h.p.class('docs-toc-title').children('On this page'),
                  h.ul.children(
                    toc.map(([id, label]) =>
                      h.li
                        .key(id)
                        .children(h.a.attr('href', `#${id}`).children(label)),
                    ),
                  ),
                ),
            ),
        )
}

const tutorialPage = (h: DocHtml, guide: DocsGuide) =>
  docsMain(h, 'guide-main tutorial-main').children(
    h.header
      .class('tutorial-breadcrumb')
      .children(
        h.a.attr('href', '/docs/getting-started').children('Docs'),
        h.span.attr('aria-hidden', 'true').children('/'),
        h.span.attr('aria-current', 'page').children('Tutorial'),
      ),
    h.span
      .class('tutorial-intro')
      .children(
        'The condensed overview — the full fifteen-chapter guide walks through every step.',
      ),
    h.div.class('tutorial-shell').children(guide.view(h)),
  )

const notFound = (h: DocHtml) =>
  docsMain(h).children(
    h.h1.children('Page not found'),
    h.p.children(h.a.attr('href', catalogPath).children('Browse components')),
  )

const searchDialog = (h: DocHtml, query: string) => {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const results = searchEntries.filter(({ title, description, href }) =>
    terms.every(
      term =>
        title.toLowerCase().includes(term) ||
        description.toLowerCase().includes(term) ||
        href.toLowerCase().includes(term),
    ),
  )
  return h.div.class('docs-search-backdrop').children(
    h.div
      .class('docs-search-dialog')
      .attrs({
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': 'Search documentation',
      })
      .children(
        h.div
          .class('docs-search-heading')
          .children(
            h.div.children(
              h.h2.children('Search documentation'),
              h.p.children('Find a component by name or what it does.'),
            ),
            h.button
              .class('docs-search-close')
              .attrs({ type: 'button', 'aria-label': 'Close search' })
              .on('click', DocsMessage.ClosedSearch())
              .children('×'),
          ),
        h.div.class('docs-search-bar').children(
          Icon(h, { name: 'search', size: 'sm' }),
          h.input
            .class('docs-search-input')
            .attrs({
              type: 'search',
              placeholder: 'Search documentation…',
              'aria-label': 'Search documentation pages',
            })
            .value(query)
            .on('input', ({ value }) =>
              DocsMessage.SearchFiltered({ query: value }),
            ),
        ),
        h.div.class('docs-search-results').children(
          results.map(entry =>
            h.a
              .key(entry.href)
              .class('docs-search-result')
              .attr('href', entry.href)
              .children(
                Icon(h, { name: 'book-open', size: 'sm' }),
                h.span
                  .class('docs-search-result-copy')
                  .children(
                    h.span
                      .class('docs-search-result-title')
                      .children(entry.title),
                    h.span
                      .class('docs-search-result-description')
                      .children(entry.description),
                  ),
              ),
          ),
          results.length === 0
            ? h.p
                .class('docs-search-empty')
                .children('No documentation pages found. Try another search.')
            : undefined,
        ),
        h.div
          .class('docs-search-help')
          .children(
            h.span.children('Arrow keys to navigate'),
            h.span.children('Enter to open'),
            h.span.children('Esc to close'),
          ),
      ),
  )
}

const initialDark = (() => {
  try {
    const stored = window.localStorage.getItem('creaseui-effect-docs-theme')
    if (stored === 'dark') return true
    if (stored === 'light') return false
  } catch {
    // Ignore unavailable storage and use the system preference.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
})()

const landingApps = [
  {
    value: 'dashboard',
    label: 'Dashboard',
    block: 'dashboard-01',
    description: 'The whole picture, in one place.',
  },
  {
    value: 'inbox',
    label: 'Inbox',
    block: 'creaseui-inbox-table',
    description: 'A calmer place for the next conversation.',
  },
  {
    value: 'kanban',
    label: 'Kanban',
    block: 'creaseui-kanban-board',
    description: 'Give your next project a little structure.',
  },
  {
    value: 'checkout',
    label: 'Checkout',
    block: 'creaseui-checkout-form',
    description: 'Every detail, from the cart to confirmation.',
  },
] as const
const landingPreviewUrl = (block: string) =>
  `/blocks/preview/tailwind--${block}?preset=c4zqDt05ZlSWiDVrBQBe4Aa&appearance=light`
type LandingDemoState = Readonly<{
  showcase: string
  projectName: string
  notifications: boolean
  dialogOpen: boolean
  events: readonly string[]
  sortDescending: boolean
  formEmail: string
  formStatus: string
  playgroundDialogOpen: boolean
  chartPeriod: string
  chartSeries: string
  copiedInstall: boolean
  framework: string | null
  command: string | null
  dateRange: { readonly start: string; readonly end: string } | null
  dark: boolean
}>
const landingEventRow = (event: string, active: boolean): SerializedNode => ({
  tag: 'li',
  className: 'flex items-center gap-3 font-mono text-[11px]',
  attrs: {},
  children: [
    {
      tag: 'span',
      className: `size-1 rounded-full ${active ? 'bg-emerald-400' : 'bg-zinc-700'}`,
      attrs: {},
      children: [],
    },
    {
      tag: 'span',
      className: active ? 'text-zinc-200' : 'text-zinc-400',
      attrs: {},
      children: [event],
    },
  ],
})
type LandingDialogOptions = Readonly<{
  id: 'landing-state-dialog' | 'landing-playground-dialog'
  title: string
  description: string
  content: readonly SerializedNode[]
  closeLabel: string
  playground?: boolean
}>
const landingDialogDom = (
  options: LandingDialogOptions,
): readonly SerializedNode[] => [
  {
    tag: 'div',
    className:
      'fixed inset-0 z-50 bg-black/50 transition duration-200 ease-out motion-reduce:transition-none data-[closed]:opacity-0',
    attrs: {
      style: 'min-height: 100vh;',
      'data-landing-dialog-close': '',
      ...(options.playground === true
        ? { 'data-landing-playground-close': '' }
        : {}),
    },
    children: [],
  },
  {
    tag: 'div',
    className:
      'bg-background relative z-50 grid w-full max-w-[calc(100%-2rem)] gap-4 rounded-lg border p-6 shadow-lg outline-none sm:max-w-lg transition duration-200 ease-out motion-reduce:transition-none data-[closed]:opacity-0 data-[closed]:scale-95',
    attrs: {
      'data-foldkit-dialog-initial-focus': '',
      tabindex: '-1',
      'data-slot': 'dialog-content',
      id: `${options.id}-panel`,
    },
    children: [
      {
        tag: 'div',
        className: 'flex flex-col gap-2 text-center sm:text-left',
        attrs: { 'data-slot': 'dialog-header' },
        children: [
          {
            tag: 'h2',
            className: 'text-lg leading-none font-semibold',
            attrs: {
              'data-slot': 'dialog-title',
              id: `${options.id}-dialog-title`,
            },
            children: [options.title],
          },
          {
            tag: 'p',
            className: 'text-muted-foreground text-sm',
            attrs: {
              'data-slot': 'dialog-description',
              id: `${options.id}-dialog-description`,
            },
            children: [options.description],
          },
        ],
      },
      ...options.content,
      {
        tag: 'div',
        className: 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
        attrs: { 'data-slot': 'dialog-footer' },
        children: [
          {
            tag: 'button',
            className:
              'h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground',
            attrs: {
              type: 'button',
              'data-landing-dialog-close': '',
              ...(options.playground === true
                ? { 'data-landing-playground-close': '' }
                : {}),
            },
            children: [options.closeLabel],
          },
        ],
      },
      {
        tag: 'button',
        className:
          'ring-offset-background focus:ring-ring absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden cursor-pointer',
        attrs: {
          'data-slot': 'dialog-close',
          'aria-label': 'Close',
          type: 'button',
          'data-landing-dialog-close': '',
          ...(options.playground === true
            ? { 'data-landing-playground-close': '' }
            : {}),
        },
        children: [
          {
            tag: 'svg',
            className: 'size-4',
            attrs: {
              xmlns: 'http://www.w3.org/2000/svg',
              viewBox: '0 0 24 24',
              fill: 'none',
              stroke: 'currentColor',
              'stroke-width': '2',
              'stroke-linecap': 'round',
              'stroke-linejoin': 'round',
              'aria-hidden': 'true',
            },
            children: [
              {
                tag: 'path',
                attrs: { d: 'M18 6 6 18' },
                children: [],
              },
              {
                tag: 'path',
                attrs: { d: 'm6 6 12 12' },
                children: [],
              },
            ],
          },
        ],
      },
    ],
  },
]
const replaceInspectorValue = (
  children: readonly SerializedNode[],
  key: string,
  value: string,
): readonly SerializedNode[] => {
  const keyIndex = children.findIndex(
    child =>
      typeof child !== 'string' &&
      child.children?.length === 1 &&
      child.children[0] === key,
  )
  if (keyIndex < 0) return children
  const valueNode = children[keyIndex + 1]
  if (typeof valueNode === 'string') return children
  return children.map((child, index) =>
    index === keyIndex + 1 && typeof child !== 'string'
      ? { ...child, children: [value] }
      : child,
  )
}

const landingText = (node: SerializedNode): string =>
  typeof node === 'string'
    ? node
    : (node.children ?? []).map(landingText).join('')
const landingHasNodeId = (node: SerializedNode, id: string): boolean =>
  typeof node !== 'string' &&
  (node.attrs?.id === id ||
    (node.children ?? []).some(child => landingHasNodeId(child, id)))
const replaceClassEnding = (
  className: string,
  from: string,
  to: string,
): string =>
  className.endsWith(from)
    ? `${className.slice(0, className.length - from.length)}${to}`
    : className
const pressedLandingClass = (
  className: string,
  active: boolean,
  selected: string,
  idle: string,
): string =>
  active
    ? replaceClassEnding(
        replaceClassEnding(className, selected, selected),
        idle,
        selected,
      )
    : replaceClassEnding(
        replaceClassEnding(className, idle, idle),
        selected,
        idle,
      )
const landingChartTableRow = (
  label: string,
  visitors: number,
  signups: number,
): SerializedNode => ({
  tag: 'tr',
  className: '',
  attrs: {},
  children: [label, String(visitors), String(signups)].map(value => ({
    tag: 'td',
    className: '',
    attrs: {},
    children: [value],
  })),
})

const transformLandingNode = (
  node: SerializedNode,
  state: LandingDemoState,
): SerializedNode => {
  if (typeof node === 'string') return node
  const selected =
    landingApps.find(app => app.value === state.showcase) ?? landingApps[0]
  const attrs = { ...(node.attrs ?? {}) }
  const tabMatch = attrs.id?.match(/^landing-showcase-tab-(\d)$/)
  if (tabMatch !== null && tabMatch !== undefined) {
    const app = landingApps[Number(tabMatch[1] ?? 0)] ?? landingApps[0]
    const active = app.value === selected.value
    if (active) attrs['data-selected'] = ''
    else delete attrs['data-selected']
    attrs.tabindex = active ? '0' : '-1'
  }
  if (
    node.tag === 'iframe' &&
    attrs.title?.endsWith('application preview') === true
  ) {
    attrs.src = landingPreviewUrl(selected.block)
    attrs.title = `${selected.label} application preview`
  }
  if (node.tag === 'a' && attrs.href?.startsWith('/blocks#') === true)
    attrs.href = `/blocks#${selected.block}`
  if (
    node.tag === 'a' &&
    attrs.href?.startsWith('/blocks/preview/tailwind--') === true
  )
    attrs.href = landingPreviewUrl(selected.block)
  let children = (node.children ?? []).map(child =>
    transformLandingNode(child, state),
  )
  if (node.attrs?.id === 'landing-project-name') attrs.value = state.projectName
  if (node.attrs?.id === 'landing-state-notifications-control') {
    if (state.notifications) attrs['data-checked'] = ''
    else delete attrs['data-checked']
  }
  if (
    node.attrs?.['data-slot'] === 'switch-thumb' &&
    typeof node.className === 'string'
  ) {
    const thumbClass = state.notifications
      ? 'translate-x-[calc(100%-2px)]'
      : 'translate-x-0'
    return {
      ...node,
      attrs,
      className: node.className.replace(
        /translate-x-(?:\[calc\(100%-2px\)\]|0)/,
        thumbClass,
      ),
      children,
    }
  }
  if (node.attrs?.['data-model-inspector'] !== undefined) {
    children = children.map(child => {
      if (typeof child === 'string') return child
      if (
        typeof child.children?.[0] !== 'string' &&
        child.children?.[0]?.children?.[0] === '  projectName:'
      )
        return {
          ...child,
          children: replaceInspectorValue(
            child.children,
            '  projectName:',
            JSON.stringify(state.projectName),
          ),
        }
      if (
        typeof child.children?.[0] !== 'string' &&
        child.children?.[0]?.children?.[0] === '  notifications:'
      )
        return {
          ...child,
          children: replaceInspectorValue(
            child.children,
            '  notifications:',
            String(state.notifications),
          ),
        }
      if (
        typeof child.children?.[0] !== 'string' &&
        child.children?.[0]?.children?.[0] === '  dialog.isOpen:'
      )
        return {
          ...child,
          children: replaceInspectorValue(
            child.children,
            '  dialog.isOpen:',
            String(state.dialogOpen),
          ),
        }
      return child
    })
  }
  if (node.attrs?.['data-event-log'] !== undefined)
    children = state.events.map((event, index) =>
      landingEventRow(event, index === 0),
    )
  if (node.attrs?.['aria-label'] === 'Email validation demo')
    attrs.novalidate = ''
  if (node.attrs?.id === 'landing-form-email') {
    attrs.value = state.formEmail
    if (state.formStatus === 'error') attrs['aria-invalid'] = 'true'
    else delete attrs['aria-invalid']
  }
  if (node.attrs?.id === 'landing-email-feedback') {
    children = [
      state.formStatus === 'error'
        ? 'Enter a valid email address.'
        : state.formStatus === 'success'
          ? 'Looks good. You’re ready to go.'
          : 'Try a valid address, or an incomplete one.',
    ]
    return {
      ...node,
      attrs,
      className:
        state.formStatus === 'error'
          ? 'text-xs text-destructive'
          : state.formStatus === 'success'
            ? 'text-xs text-emerald-700 dark:text-emerald-400'
            : 'text-xs text-muted-foreground',
      children,
    }
  }
  if (
    node.tag === 'th' &&
    node.className === 'text-right' &&
    node.children?.some(
      child =>
        typeof child !== 'string' &&
        child.attrs?.['aria-label'] === 'Sort projects by members',
    )
  )
    attrs['aria-sort'] = state.sortDescending ? 'descending' : 'ascending'
  if (node.attrs?.['data-slot'] === 'table-body') {
    const rows = children.filter(
      (
        child,
      ): child is SerializedNode & { children: readonly SerializedNode[] } =>
        typeof child !== 'string' && child.tag === 'tr',
    )
    const rowValue = (row: SerializedNode) => {
      if (typeof row === 'string' || row.children === undefined) return 0
      const cell = row.children[1]
      if (
        cell === undefined ||
        typeof cell === 'string' ||
        cell.children === undefined
      )
        return 0
      return Number(cell.children[0] ?? 0)
    }
    children = [...rows].sort((a, b) =>
      state.sortDescending
        ? rowValue(b) - rowValue(a)
        : rowValue(a) - rowValue(b),
    )
  }
  if (
    node.attrs?.['aria-label'] === 'Sort projects by members' &&
    node.children !== undefined
  ) {
    const content = node.children[0]
    if (
      content !== undefined &&
      typeof content !== 'string' &&
      content.children !== undefined
    ) {
      const nextContentChildren = content.children.map(child => {
        if (typeof child === 'string' || child.tag !== 'img') return child
        const path = state.sortDescending
          ? '<path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path>'
          : '<path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path>'
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="oklch(0.145 0 0)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" display="block" aria-hidden="true" class="lucide ${state.sortDescending ? 'lucide-arrow-down' : 'lucide-arrow-up'} size-4" style="box-sizing: border-box; vertical-align: middle; flex-shrink: 0;">${path}</svg>`
        return {
          ...child,
          className: `lucide ${state.sortDescending ? 'lucide-arrow-down' : 'lucide-arrow-up'} size-4`,
          attrs: {
            ...child.attrs,
            src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
          },
        }
      })
      return {
        ...node,
        attrs,
        children: [
          { ...content, children: nextContentChildren } as SerializedNode,
        ],
      }
    }
  }
  if (node.attrs?.id === 'landing-state-dialog') {
    if (state.dialogOpen) {
      attrs['aria-labelledby'] = 'landing-state-dialog-dialog-title'
      attrs['aria-describedby'] = 'landing-state-dialog-dialog-description'
      attrs['aria-modal'] = 'true'
      attrs['data-open'] = ''
      attrs.open = ''
      attrs.style =
        'width: 100%; height: 100%; max-width: 100%; max-height: 100%; padding: 0px; border-width: medium; border-style: none; border-color: currentcolor; border-image: none; background: transparent; position: fixed; inset: 0px; z-index: 2147483601;'
      children = [
        ...landingDialogDom({
          id: 'landing-state-dialog',
          title: state.projectName.trim() || 'Your project',
          description:
            'This dialog is part of your model, too. Press Escape to close it and watch the state change.',
          content: [
            {
              tag: 'pre',
              className: 'rounded-lg bg-muted p-4 font-mono text-xs',
              attrs: {},
              children: ['dialog.isOpen: true'],
            },
          ],
          closeLabel: 'Back to the model',
        }),
      ]
    } else {
      delete attrs['data-open']
      delete attrs.open
      delete attrs['aria-modal']
      children = []
    }
  }
  if (node.attrs?.id === 'landing-playground-dialog') {
    if (state.playgroundDialogOpen) {
      attrs['aria-labelledby'] = 'landing-playground-dialog-dialog-title'
      attrs['aria-describedby'] = 'landing-playground-dialog-dialog-description'
      attrs['aria-modal'] = 'true'
      attrs['data-open'] = ''
      attrs.open = ''
      attrs.style =
        'width: 100%; height: 100%; max-width: 100%; max-height: 100%; padding: 0px; border-width: medium; border-style: none; border-color: currentcolor; border-image: none; background: transparent; position: fixed; inset: 0px; z-index: 2147483601;'
      children = [
        ...landingDialogDom({
          id: 'landing-playground-dialog',
          title: 'A little room to focus.',
          description:
            'The rest of the page can wait. Your keyboard focus stays here until you close the dialog.',
          content: [
            {
              tag: 'div',
              className: 'grid gap-2',
              attrs: { 'data-slot': 'input-field', 'data-state': 'valid' },
              children: [
                {
                  tag: 'label',
                  className:
                    'flex items-center gap-2 text-sm leading-none font-medium select-none',
                  attrs: {
                    'data-slot': 'input-label',
                    for: 'landing-dialog-note',
                  },
                  children: ['A read-only example'],
                },
                {
                  tag: 'input',
                  className:
                    'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-8 w-full min-w-0 rounded-md border bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',
                  attrs: {
                    'data-readonly': '',
                    'data-slot': 'input',
                    id: 'landing-dialog-note',
                    type: 'text',
                    readonly: '',
                    value: 'Hello from crease/ui',
                  },
                  children: [],
                },
              ],
            },
          ],
          closeLabel: 'Done',
          playground: true,
        }),
      ]
    } else {
      delete attrs['data-open']
      delete attrs.open
      delete attrs['aria-modal']
      children = []
    }
  }
  if (
    node.tag === 'button' &&
    node.children?.length === 1 &&
    typeof node.children[0] === 'string'
  ) {
    const text = node.children[0]
    if (text === '7 days' || text === '30 days' || text === '90 days') {
      const period =
        text === '7 days' ? 'week' : text === '30 days' ? 'month' : 'quarter'
      const active = state.chartPeriod === period
      attrs['aria-pressed'] = String(active)
      return {
        ...node,
        attrs,
        className: pressedLandingClass(
          node.className ?? '',
          active,
          'bg-background text-foreground shadow-sm',
          'text-foreground/75 hover:text-foreground',
        ),
        children,
      }
    }
    if (text === 'Both series' || text === 'Visitors' || text === 'Signups') {
      const series =
        text === 'Both series'
          ? 'both'
          : text === 'Visitors'
            ? 'visitors'
            : 'signups'
      const active = state.chartSeries === series
      attrs['aria-pressed'] = String(active)
      return {
        ...node,
        attrs,
        className: pressedLandingClass(
          node.className ?? '',
          active,
          'bg-muted text-foreground',
          'text-foreground/75 hover:bg-muted/50',
        ),
        children,
      }
    }
  }
  if (
    node.tag === 'p' &&
    node.className === 'text-sm text-muted-foreground' &&
    (node.children?.[0] === 'Total visitors' ||
      node.children?.[0] === 'Total signups')
  )
    children = [
      state.chartSeries === 'signups' ? 'Total signups' : 'Total visitors',
    ]
  if (
    node.tag === 'p' &&
    node.className?.includes('mt-2 text-3xl font-semibold tracking-tight') ===
      true
  ) {
    const data =
      LANDING_CHART_DATA[
        state.chartPeriod as keyof typeof LANDING_CHART_DATA
      ] ?? LANDING_CHART_DATA.month
    const values =
      state.chartSeries === 'signups' ? data.signups : data.visitors
    children = [
      values.reduce((sum, value) => sum + value, 0).toLocaleString('en-US'),
    ]
  }
  if (node.attrs?.['data-slot'] === 'echart-region') {
    const days =
      state.chartPeriod === 'week'
        ? '7'
        : state.chartPeriod === 'month'
          ? '30'
          : '90'
    attrs['data-landing-chart-variant'] =
      `${state.chartPeriod}:${state.chartSeries}`
    attrs['data-landing-chart-label'] = `Visitors and signups over ${days} days`
  }
  if (
    node.tag === 'div' &&
    node.attrs?.['data-slot'] === 'echart-accessible-alternative'
  ) {
    const data =
      LANDING_CHART_DATA[
        state.chartPeriod as keyof typeof LANDING_CHART_DATA
      ] ?? LANDING_CHART_DATA.month
    const table = children[0]
    if (
      table !== undefined &&
      typeof table !== 'string' &&
      table.children !== undefined
    ) {
      const nextTableChildren = table.children.map(sectionNode => {
        if (typeof sectionNode === 'string' || sectionNode.tag !== 'tbody')
          return sectionNode
        return {
          ...sectionNode,
          children: data.labels.map((label, index) =>
            landingChartTableRow(
              label,
              data.visitors[index] ?? 0,
              data.signups[index] ?? 0,
            ),
          ),
        }
      })
      children = [{ ...table, children: nextTableChildren } as SerializedNode]
    }
  }
  if (
    node.attrs?.['aria-label'] === 'Copy install command' ||
    node.attrs?.['aria-label'] === 'Install command copied'
  ) {
    attrs['aria-label'] = state.copiedInstall
      ? 'Install command copied'
      : 'Copy install command'
    const content = children[0]
    if (
      content !== undefined &&
      typeof content !== 'string' &&
      content.children !== undefined
    ) {
      const nextContentChildren = content.children.map(child => {
        if (typeof child === 'string' || child.tag !== 'img') return child
        const paths = state.copiedInstall
          ? '<path d="M20 6 9 17l-5-5"></path>'
          : '<rect height="14" rx="2" ry="2" width="14" x="8" y="8"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>'
        const iconName = state.copiedInstall ? 'check' : 'copy'
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="oklch(0.145 0 0)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" display="block" aria-hidden="true" class="lucide lucide-${iconName} size-4" style="box-sizing: border-box; vertical-align: middle; flex-shrink: 0;">${paths}</svg>`
        return {
          ...child,
          className: `lucide lucide-${iconName} size-4`,
          attrs: {
            ...child.attrs,
            src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
          },
        }
      })
      children = [
        { ...content, children: nextContentChildren } as SerializedNode,
      ]
    }
  }
  if (
    node.attrs?.['data-slot'] === 'command' &&
    landingText(node).includes('Search frameworks') === false &&
    node.children?.some(
      child =>
        typeof child !== 'string' &&
        child.attrs?.id === 'landing-framework-input-wrapper',
    ) === true
  )
    attrs['data-landing-framework-value'] = state.framework ?? ''
  if (
    node.tag === 'p' &&
    node.className === 'text-xs text-muted-foreground' &&
    (node.children?.[0] === 'Try typing “Effect UI”.' ||
      (typeof node.children?.[0] === 'string' &&
        node.children[0].endsWith(' selected.')))
  )
    children = [
      state.framework === null
        ? 'Try typing “Effect UI”.'
        : `${state.framework} selected.`,
    ]
  if (
    node.attrs?.['data-slot'] === 'command' &&
    node.children?.some(
      child =>
        typeof child !== 'string' &&
        child.children?.some(
          grandchild =>
            typeof grandchild !== 'string' &&
            grandchild.attrs?.id === 'landing-command-input',
        ) === true,
    ) === true
  )
    attrs['data-landing-command-value'] = state.command ?? ''
  if (
    node.tag === 'p' &&
    node.className === 'text-xs text-muted-foreground' &&
    (node.children?.[0] === 'Search, then use the arrow keys and Enter.' ||
      node.children?.[0] === 'Create project' ||
      node.children?.[0] === 'Invite a teammate' ||
      node.children?.[0] === 'Open settings' ||
      node.children?.[0] === 'View documentation')
  )
    children = [state.command ?? 'Search, then use the arrow keys and Enter.']
  if (
    node.attrs?.['data-slot'] === 'field' &&
    landingHasNodeId(node, 'landing-date-range-popover-button')
  )
    attrs['data-landing-date-range'] =
      state.dateRange === null ? '' : JSON.stringify(state.dateRange)
  if (node.attrs?.['data-slot'] === 'map')
    attrs['data-landing-map-theme'] = state.dark ? 'dark' : 'light'
  const labels = landingApps.map(app => app.label)
  const descriptions = landingApps.map(app => app.description)
  if (
    node.tag === 'span' &&
    node.className?.includes('text-xs font-medium text-foreground/80') ===
      true &&
    children.length === 1 &&
    typeof children[0] === 'string' &&
    labels.includes(children[0] as any)
  )
    children = [selected.label]
  if (
    node.tag === 'p' &&
    node.className === 'text-sm text-muted-foreground' &&
    children.length === 1 &&
    typeof children[0] === 'string' &&
    descriptions.includes(children[0] as any)
  )
    children = [selected.description]
  return { ...node, attrs, children }
}
const transformLandingDom = (state: LandingDemoState) =>
  landingDom.map(node => transformLandingNode(node, state))

const LANDING_INSTALL =
  'npx --yes shadcn@latest add Potti1234/creaseui/button --yes'
const CopyLandingInstall = Command.make(
  'CopyLandingInstall',
  { args: {}, mode: 'switch' },
  () =>
    Effect.tryPromise(() =>
      navigator.clipboard.writeText(LANDING_INSTALL),
    ).pipe(
      Effect.match({
        onSuccess: () =>
          DocsMessage.CompletedLandingCopyInstall({ success: true }),
        onFailure: () =>
          DocsMessage.CompletedLandingCopyInstall({ success: false }),
      }),
    ),
)
const ClearLandingCopyInstall = Command.make(
  'ClearLandingCopyInstall',
  { args: {}, mode: 'switch' },
  () =>
    Effect.as(
      Effect.sleep('2 seconds'),
      DocsMessage.ClearedLandingCopyInstall(),
    ),
)
const CopyBlockCode = Command.make(
  'CopyBlockCode',
  {
    args: { id: Schema.String, path: Schema.String },
    mode: 'switch',
  },
  ({ id, path }) =>
    Effect.tryPromise(() =>
      navigator.clipboard.writeText(blockSourceText[path] ?? ''),
    ).pipe(
      Effect.match({
        onSuccess: () =>
          DocsMessage.CopiedBlockCode({ id, path, copied: true }),
        onFailure: () =>
          DocsMessage.CopiedBlockCode({ id, path, copied: false }),
      }),
    ),
)
const ResetCopiedBlockCode = Command.make(
  'ResetCopiedBlockCode',
  { args: {}, mode: 'switch' },
  () => Effect.as(Effect.sleep('2 seconds'), DocsMessage.ResetBlockCodeCopy()),
)
const CopyCreatePreset = Command.make(
  'CopyCreatePreset',
  { args: { code: Schema.String }, mode: 'switch' },
  ({ code }) =>
    Effect.tryPromise(() =>
      navigator.clipboard.writeText(presetRegistryJson(createConfig(code))),
    ).pipe(
      Effect.match({
        onSuccess: () => DocsMessage.CopiedCreatePreset({ copied: true }),
        onFailure: () => DocsMessage.CopiedCreatePreset({ copied: false }),
      }),
    ),
)
const ResetCopiedCreatePreset = Command.make(
  'ResetCopiedCreatePreset',
  { args: {}, mode: 'switch' },
  () =>
    Effect.as(Effect.sleep('2 seconds'), DocsMessage.ResetCreatePresetCopy()),
)

const Docs = Html.component({
  name: 'CreaseEffectDocs',
  model: Schema.Struct({
    query: Schema.String,
    dark: Schema.Boolean,
    searchOpen: Schema.Boolean,
    search: Schema.String,
    blockCategory: Schema.String,
    blockPreviewSidebarCollapsed: Schema.Boolean,
    blockPreviewSidebarMobileOpen: Schema.Boolean,
    blockVersionMenuOpen: Schema.Boolean,
    blockSelectedVersion: Schema.String,
    blockCollapsibleToggles: Schema.Array(Schema.String),
    blockDelivery: Schema.String,
    blockSelectedRows: Schema.Array(Schema.String),
    blockPageSize: Schema.Number,
    blockPage: Schema.Number,
    blockSortColumn: Schema.String,
    blockSortDirection: Schema.String,
    blockCatalogKind: Schema.String,
    blockCatalogQuery: Schema.String,
    blockKanbanOrder: Schema.Array(Schema.String),
    blockKanbanOriginalOrder: Schema.Array(Schema.String),
    blockKanbanMoving: Schema.String,
    blockKanbanAnnouncement: Schema.String,
    blockCheckoutFields: Schema.String,
    blockTableRtl: Schema.Boolean,
    blockMailFilter: Schema.String,
    blockMailThread: Schema.String,
    openBlockCodes: Schema.Array(Schema.String),
    blockCodeFiles: Schema.Array(Schema.String),
    copiedBlockCode: Schema.String,
    createCanvas: Schema.String,
    createScheme: Schema.String,
    createSection: Schema.String,
    createPresetCode: Schema.String,
    createPresetCopied: Schema.Boolean,
    createPresetInput: Schema.String,
    createPresetError: Schema.String,
    createTokenScheme: Schema.String,
    createOpenPicker: Schema.String,
    createTokenPickerY: Schema.Number,
    createFieldValues: Schema.Array(Schema.String),
    createScene: Schema.String,
    createAssetType: Schema.String,
    createChecks: Schema.Array(Schema.String),
    createFaqTab: Schema.Number,
    createFaqOpen: Schema.Number,
    createShade: Schema.Number,
    createSliderValues: Schema.Array(Schema.String),
    createCalendarMonthOffset: Schema.Number,
    createCalendarSelected: Schema.String,
    createCalendarFocus: Schema.String,
    createCardSelectX: Schema.Number,
    createCardSelectY: Schema.Number,
    chartVariants: Schema.Array(Schema.String),
    chartOpenSelect: Schema.String,
    landingShowcase: Schema.String,
    landingProjectName: Schema.String,
    landingNotifications: Schema.Boolean,
    landingStateDialogOpen: Schema.Boolean,
    landingEvents: Schema.Array(Schema.String),
    landingSortDescending: Schema.Boolean,
    landingFormEmail: Schema.String,
    landingFormStatus: Schema.String,
    landingPlaygroundDialogOpen: Schema.Boolean,
    landingChartPeriod: Schema.String,
    landingChartSeries: Schema.String,
    landingCopiedInstall: Schema.Boolean,
    landingFramework: Schema.NullOr(Schema.String),
    landingCommand: Schema.NullOr(Schema.String),
    landingDateRange: Schema.NullOr(
      Schema.Struct({ start: Schema.String, end: Schema.String }),
    ),
  }),
  message: DocsMessage,
}).make({
  init: () => ({
    query: '',
    dark: initialDark,
    searchOpen: false,
    search: '',
    blockCategory: 'all',
    blockPreviewSidebarCollapsed: false,
    blockPreviewSidebarMobileOpen: false,
    blockVersionMenuOpen: false,
    blockSelectedVersion: '1.0.1',
    blockCollapsibleToggles: [],
    blockDelivery: 'standard',
    blockSelectedRows: [],
    blockPageSize: 10,
    blockPage: 1,
    blockSortColumn: '',
    blockSortDirection: 'ascending',
    blockCatalogKind: 'all',
    blockCatalogQuery: '',
    blockKanbanOrder: ['Backlog', 'In progress', 'Review', 'Done'],
    blockKanbanOriginalOrder: [],
    blockKanbanMoving: '',
    blockKanbanAnnouncement: '',
    blockCheckoutFields: '{}',
    blockTableRtl: false,
    blockMailFilter: 'all',
    blockMailThread: 'nora',
    openBlockCodes: [],
    blockCodeFiles: [],
    copiedBlockCode: '',
    createCanvas: 'board',
    createScheme: 'auto',
    createSection: 'tokens',
    createPresetCode: encodePreset(DEFAULT_CONFIG),
    createPresetCopied: false,
    createPresetInput: encodePreset(DEFAULT_CONFIG),
    createPresetError: '',
    createTokenScheme: 'light',
    createOpenPicker: '',
    createTokenPickerY: 337,
    createFieldValues: [],
    createScene: 'Cooking',
    createAssetType: 'ETFs',
    createChecks: [],
    createFaqTab: 0,
    createFaqOpen: 0,
    createShade: 50,
    createSliderValues: [],
    createCalendarMonthOffset: 0,
    createCalendarSelected: createCalendarTodayKey(),
    createCalendarFocus: createCalendarTodayKey(),
    createCardSelectX: 0,
    createCardSelectY: 0,
    chartVariants: [],
    chartOpenSelect: '',
    landingShowcase: 'dashboard',
    landingProjectName: 'My next project',
    landingNotifications: true,
    landingStateDialogOpen: false,
    landingEvents: ['Initialized'],
    landingSortDescending: true,
    landingFormEmail: '',
    landingFormStatus: 'idle',
    landingPlaygroundDialogOpen: false,
    landingChartPeriod: 'month',
    landingChartSeries: 'both',
    landingCopiedInstall: false,
    landingFramework: null,
    landingCommand: null,
    landingDateRange: null,
  }),
  update: {
    Filtered: ($, { query }) => $.evolve({ query }),
    SearchFiltered: ($, { query }) => $.evolve({ search: query }),
    SelectedBlockCategory: ($, { category }) =>
      $.evolve({ blockCategory: category }),
    ToggledBlockPreviewSidebar: $ =>
      $.evolve({
        blockPreviewSidebarCollapsed: current => !current,
      }),
    ToggledBlockPreviewMobileSidebar: $ =>
      $.evolve({
        blockPreviewSidebarMobileOpen: current => !current,
      }),
    ClosedBlockPreviewMobileSidebar: $ =>
      $.evolve({ blockPreviewSidebarMobileOpen: false }),
    ToggledBlockVersionMenu: $ =>
      $.evolve({ blockVersionMenuOpen: current => !current }),
    SelectedBlockVersion: ($, { value }) =>
      $.evolve({ blockSelectedVersion: value, blockVersionMenuOpen: false }),
    ToggledBlockCollapsible: ($, { id }) =>
      $.evolve({
        blockCollapsibleToggles: entries =>
          entries.includes(id)
            ? entries.filter(entry => entry !== id)
            : [...entries, id],
      }),
    SelectedBlockDelivery: ($, { value }) => $.evolve({ blockDelivery: value }),
    ToggledBlockTableRow: ($, { id }) =>
      $.evolve({
        blockSelectedRows: rows =>
          id === 'all'
            ? ['1', '2', '3', '4', '5'].every(row => rows.includes(row))
              ? []
              : ['1', '2', '3', '4', '5']
            : rows.includes(id)
              ? rows.filter(row => row !== id)
              : [...rows, id],
      }),
    ChangedBlockPageSize: ($, { value }) =>
      $.evolve({ blockPageSize: Number(value), blockPage: 1 }),
    ClickedBlockPagination: ($, { direction }) =>
      $.evolve({
        blockPage: page =>
          direction === 'next'
            ? Math.min(page + 1, Math.ceil(8 / $.model.blockPageSize))
            : Math.max(page - 1, 1),
      }),
    ClickedBlockSort: ($, { column }) =>
      $.evolve({
        blockSortColumn: column,
        blockSortDirection:
          $.model.blockSortColumn === column &&
          $.model.blockSortDirection === 'ascending'
            ? 'descending'
            : 'ascending',
        blockPage: 1,
      }),
    ChangedBlockCatalogQuery: ($, { value }) =>
      $.evolve({ blockCatalogQuery: value }),
    SelectedBlockCatalogKind: ($, { value }) =>
      $.evolve({ blockCatalogKind: value }),
    ClickedBlockCatalogClear: $ =>
      $.evolve({ blockCatalogQuery: '', blockCatalogKind: 'all' }),
    ClickedBlockKanbanLane: ($, { lane }) => {
      if ($.model.blockKanbanMoving === lane)
        return $.evolve({
          blockKanbanMoving: '',
          blockKanbanAnnouncement: `Dropped ${lane} at position ${String($.model.blockKanbanOrder.indexOf(lane) + 1)} of 4.`,
        })
      return $.evolve({
        blockKanbanMoving: lane,
        blockKanbanOriginalOrder: $.model.blockKanbanOrder,
        blockKanbanAnnouncement: `Picked up ${lane}, position ${String($.model.blockKanbanOrder.indexOf(lane) + 1)} of 4.`,
      })
    },
    KeyedBlockKanbanLane: ($, { key }) => {
      const moving = $.model.blockKanbanMoving
      if (moving === '') return $
      if (key === 'ArrowLeft' || key === 'ArrowRight') {
        const order = [...$.model.blockKanbanOrder]
        const from = order.indexOf(moving)
        const to = key === 'ArrowLeft' ? from - 1 : from + 1
        if (from < 0 || to < 0 || to >= order.length) return $
        order.splice(from, 1)
        order.splice(to, 0, moving)
        return $.evolve({
          blockKanbanOrder: order,
          blockKanbanAnnouncement: `${moving}, position ${String(to + 1)} of 4.`,
        })
      }
      if (key === ' ' || key === 'Enter')
        return $.evolve({
          blockKanbanMoving: '',
          blockKanbanAnnouncement: `Dropped ${moving} at position ${String($.model.blockKanbanOrder.indexOf(moving) + 1)} of 4.`,
        })
      if (key === 'Escape')
        return $.evolve({
          blockKanbanMoving: '',
          blockKanbanOrder: $.model.blockKanbanOriginalOrder,
          blockKanbanAnnouncement: `Cancelled moving ${moving}.`,
        })
      return $
    },
    ChangedBlockCheckoutField: ($, { name, value }) => {
      const fields = checkoutFields($.model.blockCheckoutFields)
      fields[name] = value
      return $.evolve({ blockCheckoutFields: JSON.stringify(fields) })
    },
    ToggledBlockTableDirection: $ => $.evolve({ blockTableRtl: rtl => !rtl }),
    SelectedBlockMailFilter: ($, { value }) =>
      $.evolve({ blockMailFilter: value }),
    SelectedBlockMailThread: ($, { value }) =>
      $.evolve({ blockMailThread: value }),
    ToggledBlockCode: ($, { id }) =>
      $.evolve({
        openBlockCodes: ids =>
          ids.includes(id) ? ids.filter(open => open !== id) : [...ids, id],
      }),
    SelectedBlockCodeFile: ($, { id, path }) =>
      $.evolve({
        blockCodeFiles: entries => [
          ...entries.filter(entry => !entry.startsWith(`${id}\0`)),
          `${id}\0${path}`,
        ],
      }),
    RequestedBlockCodeCopy: ($, { id, path }) =>
      $.run(CopyBlockCode.make({ id, path })),
    CopiedBlockCode: ($, { id, path, copied }) =>
      copied
        ? $.evolve({ copiedBlockCode: `${id}\0${path}` }).run(
            ResetCopiedBlockCode.make({}),
          )
        : $,
    ResetBlockCodeCopy: $ => $.evolve({ copiedBlockCode: '' }),
    SelectedCreateCanvas: ($, { canvas }) => $.evolve({ createCanvas: canvas }),
    SelectedCreateScheme: ($, { scheme }) => $.evolve({ createScheme: scheme }),
    SelectedCreateSection: ($, { section }) =>
      $.evolve({ createSection: section }),
    SelectedCreateTokenScheme: ($, { scheme }) =>
      $.evolve({ createTokenScheme: scheme }),
    SelectedCreatePreset: ($, { name }) => {
      const preset = presets.find(entry => entry.name === name)
      return preset === undefined
        ? $
        : $.evolve({
            createPresetCode: encodePreset(preset.config),
            createPresetInput: encodePreset(preset.config),
            createPresetError: '',
            createScheme: () => preset.scheme ?? 'auto',
          })
    },
    SelectedCreateStyle: ($, { style }) =>
      $.evolve({
        createPresetCode: code => updateCreateConfig(code, { style }),
        createPresetInput: code => updateCreateConfig(code, { style }),
        createPresetError: '',
      }),
    SelectedCreateIconLibrary: ($, { iconLibrary }) =>
      $.evolve({
        createPresetCode: code => updateCreateConfig(code, { iconLibrary }),
        createPresetInput: code => updateCreateConfig(code, { iconLibrary }),
        createPresetError: '',
      }),
    ClickedCreateCalendarNavigation: ($, { direction }) =>
      $.evolve({
        createCalendarFocus: current =>
          createCalendarShiftedKey(current, direction === 'previous' ? -1 : 1),
      }),
    SelectedCreateCalendarDay: ($, { date }) =>
      $.evolve({
        createCalendarSelected: date,
        createCalendarFocus: date,
      }),
    ToggledCreateCardSelect: ($, { id, x, y }) =>
      $.evolve({
        createOpenPicker: current => {
          const key =
            createCardMenuItems(id) !== undefined
              ? `menu:${id}`
              : `select:${id}`
          return current === key ? '' : key
        },
        createCardSelectX: x,
        createCardSelectY: y,
      }),
    SelectedCreateCardOption: ($, { id, value }) =>
      $.evolve({
        createOpenPicker: '',
        createFieldValues: entries => [
          ...entries.filter(entry => !entry.startsWith(`${id}\0`)),
          `${id}\0${value}`,
        ],
      }),
    ClosedCreateCardSelect: $ => $.evolve({ createOpenPicker: '' }),
    ToggledCreatePicker: ($, { picker }) =>
      $.evolve({
        createOpenPicker: current => (current === picker ? '' : picker),
      }),
    SelectedCreateOption: ($, { field, value }) =>
      $.evolve({
        createOpenPicker: '',
        createPresetCode: code =>
          updateCreateConfig(code, {
            [field]: value,
          } as Partial<CreateConfig>),
        createPresetInput: code =>
          updateCreateConfig(code, {
            [field]: value,
          } as Partial<CreateConfig>),
        createPresetError: '',
      }),
    ClickedCreateShuffle: $ => {
      const shuffled = encodePreset(shufflePreset())
      return $.evolve({
        createPresetCode: shuffled,
        createPresetInput: shuffled,
        createPresetCopied: false,
        createPresetError: '',
      })
    },
    ClickedCreateReset: $ =>
      $.evolve({
        createPresetCode: encodePreset(DEFAULT_CONFIG),
        createPresetInput: encodePreset(DEFAULT_CONFIG),
        createPresetCopied: false,
        createPresetError: '',
      }),
    PressedCreateSliderKey: ($, { id, key }) => {
      const currentOf = (entries: readonly string[]) => {
        if (id === 'roller-shades-position-thumb')
          return Number(createFieldValue(entries, id) ?? $.model.createShade)
        const control = id.match(
          /^kitchen-island-(brightness|color-temp|volume|fade)-thumb$/,
        )?.[1]
        const sceneValues = createKitchenSceneValues[$.model.createScene] ?? [
          90, 70, 30, 0,
        ]
        const index = ['brightness', 'color-temp', 'volume', 'fade'].indexOf(
          control ?? '',
        )
        return Number(createFieldValue(entries, id) ?? sceneValues[index] ?? 0)
      }
      const delta =
        key === 'ArrowRight' || key === 'ArrowUp'
          ? 1
          : key === 'ArrowLeft' || key === 'ArrowDown'
            ? -1
            : undefined
      const next =
        key === 'Home'
          ? 0
          : key === 'End'
            ? 100
            : delta === undefined
              ? undefined
              : Math.max(
                  0,
                  Math.min(100, currentOf($.model.createSliderValues) + delta),
                )
      if (next === undefined) return $.evolve({})
      return $.evolve({
        createSliderValues: entries => [
          ...entries.filter(entry => !entry.startsWith(`${id}\0`)),
          `${id}\0${String(next)}`,
        ],
      })
    },
    DraggedCreateSlider: ($, { id, value }) =>
      $.evolve({
        createSliderValues: entries => [
          ...entries.filter(entry => !entry.startsWith(`${id}\0`)),
          `${id}\0${String(Math.max(0, Math.min(100, Math.round(value))))}`,
        ],
      }),
    ClickedCreateFaqItem: ($, { index }) =>
      $.evolve({ createFaqOpen: $.model.createFaqOpen === index ? -1 : index }),
    SelectedCreateFaqTab: ($, { index }) =>
      $.evolve({ createFaqTab: index, createFaqOpen: 0 }),
    ToggledCreateCheck: ($, { id }) => {
      const notificationIds = [
        'notification-settings-transactions',
        'notification-settings-security',
        'notification-settings-goals',
        'notification-settings-market',
      ]
      const currentOf = (entries: readonly string[], key: string) =>
        createFieldValue(entries, key) ?? createDefaultChecks[key] ?? 'false'
      const currentEntries = $.model.createChecks
      if (id.startsWith('receiving-method-choice-option-')) {
        const selected = id.endsWith('-0') ? '0' : '1'
        return $.evolve({
          createChecks: [
            `receiving-method-choice-option-0\0${selected === '0' ? 'true' : 'false'}`,
            `receiving-method-choice-option-1\0${selected === '1' ? 'true' : 'false'}`,
          ],
        })
      }
      const values = Object.fromEntries(
        notificationIds.map(key => [key, currentOf(currentEntries, key)]),
      )
      const nextValues = { ...values }
      if (id === 'notification-settings-all') {
        const allOn = notificationIds.every(key => values[key] === 'true')
        for (const key of notificationIds)
          nextValues[key] = allOn ? 'false' : 'true'
      } else if (id in nextValues)
        nextValues[id] = nextValues[id] === 'true' ? 'false' : 'true'
      else
        return $.evolve({
          createChecks: entries => [
            ...entries.filter(entry => !entry.startsWith(`${id}\0`)),
            `${id}\0${currentOf(entries, id) === 'true' ? 'false' : 'true'}`,
          ],
        })
      const allCount = notificationIds.filter(
        key => nextValues[key] === 'true',
      ).length
      nextValues['notification-settings-all'] =
        allCount === notificationIds.length
          ? 'true'
          : allCount === 0
            ? 'false'
            : 'mixed'
      const entries = Object.entries(nextValues).map(
        ([key, value]) => `${key}\0${value}`,
      )
      return $.evolve({ createChecks: entries })
    },
    SelectedCreateToggle: ($, { group, value }) =>
      $.evolve(
        group === 'scene'
          ? {
              createScene: value,
              createSliderValues: (entries: readonly string[]) =>
                entries.filter(entry => !entry.startsWith('kitchen-island-')),
            }
          : group === 'assetType'
            ? { createAssetType: value }
            : {
                createShade:
                  value === 'Open' ? 0 : value === 'Closed' ? 100 : 50,
              },
      ),
    ChangedCreateField: ($, { id, value }) =>
      $.evolve({
        createFieldValues: entries => [
          ...entries.filter(entry => !entry.startsWith(`${id}\0`)),
          `${id}\0${value}`,
        ],
      }),
    PickedCreateColorChannel: ($, { target, channel, xRatio, yRatio }) => {
      if (channel !== 'area' && channel !== 'hue') return $
      const isToken = target.startsWith('token:')
      const token = isToken ? target.slice('token:'.length) : ''
      const config = createConfig($.model.createPresetCode)
      const currentHex = isToken
        ? (optionValue(
            tokenToHex(
              presetTokens(
                config,
                $.model.createTokenScheme === 'dark' ? 'dark' : 'light',
              )[token] ?? '',
            ) as unknown as Option.Option<string>,
          ) ?? '#000000')
        : createColorHex(config, target)
      const [red, green, blue] = hexToRgbValues(currentHex)
      const [hue, saturation, value] = rgbToHsvValues(red, green, blue)
      const nextHex = hsvToHex(
        channel === 'hue' ? clamp01(xRatio) * 360 : hue,
        channel === 'area' ? clamp01(xRatio) : saturation,
        channel === 'area' ? 1 - clamp01(yRatio) : value,
      )
      const patched = patchCreateColorHex(
        $.model.createPresetCode,
        target,
        $.model.createTokenScheme,
        nextHex,
      )
      return patched === undefined
        ? $
        : $.evolve({
            createPresetCode: patched,
            createPresetInput: patched,
            createPresetError: '',
          })
    },
    ChangedCreateColorFormat: ($, { target, value }) =>
      $.evolve({
        createFieldValues: entries => [
          ...entries.filter(
            entry => !entry.startsWith(`color-format:${target}\0`),
          ),
          `color-format:${target}\0${value}`,
        ],
      }),
    ToggledCreateTokenPicker: ($, { token, y }) =>
      $.evolve({
        createOpenPicker: current =>
          current === `token:${token}` ? '' : `token:${token}`,
        createTokenPickerY: y - 16,
      }),
    ChangedCreateTokenColor: ($, { token, value }) => {
      const parsed = optionValue(
        hexToToken(
          createColorHexInput(value),
        ) as unknown as Option.Option<string>,
      )
      if (parsed === undefined) return $
      const patch = (code: string) => {
        const config = createConfig(code)
        const key =
          $.model.createTokenScheme === 'dark' ? `dark:${token}` : token
        return encodePreset({
          ...config,
          overrides: { ...config.overrides, [key]: parsed },
        })
      }
      return $.evolve({
        createPresetCode: patch,
        createPresetInput: patch,
        createPresetError: '',
      })
    },
    ClearedCreateTokens: $ => {
      const patch = (code: string) => {
        const config = createConfig(code)
        return encodePreset({ ...config, overrides: {} })
      }
      return $.evolve({
        createPresetCode: patch,
        createPresetInput: patch,
        createPresetError: '',
      })
    },
    ClearedCreateToken: ($, { token }) => {
      const patch = (code: string) => {
        const config = createConfig(code)
        const key =
          $.model.createTokenScheme === 'dark' ? `dark:${token}` : token
        const overrides = { ...config.overrides }
        delete overrides[key]
        return encodePreset({ ...config, overrides })
      }
      return $.evolve({
        createPresetCode: patch,
        createPresetInput: patch,
        createPresetError: '',
      })
    },
    ChangedCreateColor: ($, { target, value }) => {
      const token = optionValue(
        hexToToken(value) as unknown as Option.Option<string>,
      )
      const parsed =
        token === undefined
          ? undefined
          : optionValue(
              tokenOklch(token) as unknown as Option.Option<
                readonly [number, number, number]
              >,
            )
      if (parsed === undefined) return $
      const [l, c, hue] = parsed
      const patch = (code: string) =>
        encodePreset(applyCreateColor(createConfig(code), target, l, c, hue))
      return $.evolve({
        createPresetCode: patch,
        createPresetInput: patch,
        createPresetError: '',
      })
    },
    ChangedCreatePresetInput: ($, { value }) =>
      $.evolve({ createPresetInput: value, createPresetError: '' }),
    AppliedCreatePresetInput: $ => {
      const parsed = parsePresetInput($.model.createPresetInput)
      return Option.match(parsed as unknown as Option.Option<CreateConfig>, {
        onNone: () =>
          $.evolve({
            createPresetError:
              'Enter a valid CreaseUI preset code, URL, or --preset flag.',
          }),
        onSome: decoded =>
          $.evolve({
            createPresetCode: encodePreset(decoded),
            createPresetInput: encodePreset(decoded),
            createPresetError: '',
          }),
      })
    },
    RequestedCreatePresetCopy: ($, { code }) =>
      $.run(CopyCreatePreset.make({ code })),
    CopiedCreatePreset: ($, { copied }) =>
      copied
        ? $.evolve({ createPresetCopied: true }).run(
            ResetCopiedCreatePreset.make({}),
          )
        : $,
    ResetCreatePresetCopy: $ => $.evolve({ createPresetCopied: false }),
    ToggledTheme: $ => $.evolve({ dark: value => !value }),
    SelectedTheme: ($, { dark }) => $.evolve({ dark }),
    OpenedSearch: $ => $.evolve({ searchOpen: true }),
    ClosedSearch: $ => $.evolve({ searchOpen: false }),
    ChartEvent: $ => $,
    SelectedLandingShowcase: ($, { value }) =>
      $.evolve({ landingShowcase: value }),
    ChangedLandingProjectName: ($, { value }) =>
      $.evolve({
        landingProjectName: value,
        landingEvents: events => ['ChangedProjectName', ...events].slice(0, 4),
      }),
    ToggledLandingNotifications: $ =>
      $.evolve({
        landingNotifications: enabled => !enabled,
        landingEvents: events =>
          ['ToggledNotifications', ...events].slice(0, 4),
      }),
    OpenedLandingStateDialog: $ =>
      $.evolve({
        landingStateDialogOpen: true,
        landingEvents: events => ['OpenedDialog', ...events].slice(0, 4),
      }),
    ClosedLandingStateDialog: $ =>
      $.evolve({
        landingStateDialogOpen: false,
        landingEvents: events => ['ClosedDialog', ...events].slice(0, 4),
      }),
    ResetLandingStateDemo: $ =>
      $.evolve({
        landingProjectName: 'My next project',
        landingNotifications: true,
        landingEvents: ['ResetDemo'],
      }),
    ToggledLandingSort: $ =>
      $.evolve({ landingSortDescending: descending => !descending }),
    ChangedLandingFormEmail: ($, { value }) =>
      $.evolve({ landingFormEmail: value, landingFormStatus: 'idle' }),
    SubmittedLandingForm: $ =>
      $.evolve({
        landingFormStatus: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          $.model.landingFormEmail.trim(),
        )
          ? 'success'
          : 'error',
      }),
    OpenedLandingPlaygroundDialog: $ =>
      $.evolve({ landingPlaygroundDialogOpen: true }),
    ClosedLandingPlaygroundDialog: $ =>
      $.evolve({ landingPlaygroundDialogOpen: false }),
    SelectedLandingChartPeriod: ($, { value }) =>
      $.evolve({ landingChartPeriod: value }),
    SelectedLandingChartSeries: ($, { value }) =>
      $.evolve({ landingChartSeries: value }),
    ClickedLandingCopyInstall: $ => $.run(CopyLandingInstall.make({})),
    CompletedLandingCopyInstall: ($, { success }) =>
      success
        ? $.evolve({ landingCopiedInstall: true }).run(
            ClearLandingCopyInstall.make({}),
          )
        : $,
    ClearedLandingCopyInstall: $ => $.evolve({ landingCopiedInstall: false }),
    PickedLandingFramework: ($, { value }) =>
      $.evolve({ landingFramework: value }),
    PickedLandingCommand: ($, { value }) => $.evolve({ landingCommand: value }),
    PickedLandingDateRange: ($, { value }) =>
      $.evolve({ landingDateRange: value }),
    SelectedChartVariant: ($, { hostId, variant }) =>
      $.evolve({
        chartOpenSelect: '',
        chartVariants: entries => [
          ...entries.filter(entry => !entry.startsWith(`${hostId}\0`)),
          `${hostId}\0${variant}`,
        ],
      }),
    ToggledChartSelect: ($, { hostId }) =>
      $.evolve({
        chartOpenSelect: current => (current === hostId ? '' : hostId),
      }),
  },
  subscriptions: () => [
    HtmlSubscription.shortcuts([
      {
        key: 'k',
        mod: true,
        whileTyping: true,
        message: DocsMessage.OpenedSearch(),
      },
      {
        key: 'Escape',
        whileTyping: true,
        message: DocsMessage.ClosedSearch(),
      },
    ]),
  ],
  view: (
    h,
    {
      query,
      dark,
      searchOpen,
      search,
      blockCategory,
      blockPreviewSidebarCollapsed,
      blockPreviewSidebarMobileOpen,
      blockVersionMenuOpen,
      blockSelectedVersion,
      blockCollapsibleToggles,
      blockDelivery,
      blockSelectedRows,
      blockPageSize,
      blockPage,
      blockSortColumn,
      blockSortDirection,
      blockCatalogKind,
      blockCatalogQuery,
      blockKanbanOrder,
      blockKanbanMoving,
      blockKanbanAnnouncement,
      blockCheckoutFields,
      blockTableRtl,
      blockMailFilter,
      blockMailThread,
      openBlockCodes,
      blockCodeFiles,
      copiedBlockCode,
      createCanvas,
      createScheme,
      createSection,
      createPresetCode,
      createPresetCopied,
      createPresetInput,
      createPresetError,
      createTokenScheme,
      createOpenPicker,
      createTokenPickerY,
      createFieldValues,
      createScene,
      createAssetType,
      createChecks,
      createFaqTab,
      createFaqOpen,
      createShade,
      createSliderValues,
      createCalendarMonthOffset,
      createCalendarSelected,
      createCalendarFocus,
      createCardSelectX,
      createCardSelectY,
      chartVariants,
      chartOpenSelect,
      landingShowcase,
      landingProjectName,
      landingNotifications,
      landingStateDialogOpen,
      landingEvents,
      landingSortDescending,
      landingFormEmail,
      landingFormStatus,
      landingPlaygroundDialogOpen,
      landingChartPeriod,
      landingChartSeries,
      landingCopiedInstall,
      landingFramework,
      landingCommand,
      landingDateRange,
    },
  ) => {
    const groups = groupedEntries(query)
    return h.div.class('effect-docs', dark ? 'dark' : 'light').children(
      isBlockPreview
        ? undefined
        : h.a
            .class('docs-skip')
            .attr('href', '#docs-main')
            .children('Skip to content'),
      isBlockPreview ? undefined : docsHeader(h, dark, query, groups),
      !isBlockPreview && searchOpen ? searchDialog(h, search) : undefined,
      isBlockPreview && guide !== undefined
        ? h.main
            .class('block-preview-page')
            .attrs({ id: 'docs-main', tabindex: '-1' })
            .children(
              ...(blockPreviewDom[guidePath] !== undefined
                ? transformBlockPreviewDom(
                    blockPreviewDom[guidePath] ?? [],
                    guidePath,
                    blockPreviewSidebarCollapsed,
                    blockPreviewSidebarMobileOpen,
                    blockVersionMenuOpen,
                    blockSelectedVersion,
                    blockCollapsibleToggles,
                    blockDelivery,
                    blockSelectedRows,
                    blockPageSize,
                    blockPage,
                    blockSortColumn,
                    blockSortDirection,
                    blockCatalogKind,
                    blockCatalogQuery,
                    blockKanbanOrder,
                    blockKanbanMoving,
                    blockKanbanAnnouncement,
                    blockCheckoutFields,
                    blockTableRtl,
                    blockMailFilter,
                    blockMailThread,
                  ).map(node => renderSerialized(h, node) as never)
                : [
                    guide.view(h, {
                      blockCategory,
                      chartVariants,
                      chartOpenSelect,
                    }),
                  ]),
            )
        : isHome
          ? h.main
              .class('site-page')
              .attrs({ id: 'docs-main', tabindex: '-1' })
              .children(
                ...transformLandingDom({
                  showcase: landingShowcase,
                  projectName: landingProjectName,
                  notifications: landingNotifications,
                  dialogOpen: landingStateDialogOpen,
                  events: landingEvents,
                  sortDescending: landingSortDescending,
                  formEmail: landingFormEmail,
                  formStatus: landingFormStatus,
                  playgroundDialogOpen: landingPlaygroundDialogOpen,
                  chartPeriod: landingChartPeriod,
                  chartSeries: landingChartSeries,
                  copiedInstall: landingCopiedInstall,
                  framework: landingFramework,
                  command: landingCommand,
                  dateRange: landingDateRange,
                  dark,
                }).map(node => renderSerialized(h, node) as never),
              )
          : (guide !== undefined &&
                (guidePath === '/create' ||
                  guidePath.startsWith('/charts') ||
                  guidePath.startsWith('/blocks'))) ||
              isBlocksGallery ||
              isTablePlayground
            ? h.main
                .class(
                  guidePath === '/create'
                    ? 'relative min-h-[calc(100vh-3.5rem)]'
                    : isTablePlayground
                      ? 'style__base.sizing x9f619 box__styles.surfacePage xks7y9e x1hvrl0v space__styles.paddingXl x1xzs1ae box__styles.minHeightCreatePage x1r8btfv'
                      : isBlocksGallery
                        ? 'mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-4 py-8 md:px-8'
                        : 'site-page',
                )
                .attrs({ id: 'docs-main', tabindex: '-1' })
                .children(
                  ...(isBlocksGallery
                    ? visibleBlocksDom(
                        blockCategory,
                        openBlockCodes,
                        blockCodeFiles,
                        copiedBlockCode,
                      ).map(node => renderSerialized(h, node) as never)
                    : guidePath === '/create'
                      ? [
                          createThemeStyle(createPresetCode) as never,
                          ...createPageDom(
                            createCanvas,
                            createScheme,
                            createSection,
                            createPresetCode,
                            createPresetCopied,
                            createPresetInput,
                            createPresetError,
                            createTokenScheme,
                            createOpenPicker,
                            createFieldValues,
                            createScene,
                            createAssetType,
                            createChecks,
                            createFaqTab,
                            createFaqOpen,
                            createShade,
                            createSliderValues,
                            createCalendarMonthOffset,
                            createCalendarSelected,
                            createCalendarFocus,
                          ).map(node => renderSerialized(h, node) as never),
                          ...(createOpenPicker === ''
                            ? []
                            : createOpenPicker.startsWith('menu:')
                              ? createCardMenuPopoverDom(
                                  createOpenPicker.slice('menu:'.length),
                                  createCardSelectX,
                                  createCardSelectY,
                                ).map(
                                  node => renderSerialized(h, node) as never,
                                )
                              : createOpenPicker.startsWith('select:')
                                ? createCardSelectPopoverDom(
                                    createOpenPicker.slice('select:'.length),
                                    createFieldValue(
                                      createFieldValues,
                                      createOpenPicker.slice('select:'.length),
                                    ) ??
                                      createCardSelectOptions[
                                        createOpenPicker.slice('select:'.length)
                                      ]?.[0] ??
                                      '',
                                    createCardSelectX,
                                    createCardSelectY,
                                  ).map(
                                    node => renderSerialized(h, node) as never,
                                  )
                                : createOpenPicker.startsWith('token:') &&
                                    createColorPopoverDom.accent !== undefined
                                  ? [
                                      renderSerialized(
                                        h,
                                        transformCreateTokenPopover(
                                          createColorPopoverDom.accent,
                                          createOpenPicker.slice(
                                            'token:'.length,
                                          ),
                                          presetTokens(
                                            createConfig(createPresetCode),
                                            createTokenScheme === 'dark'
                                              ? 'dark'
                                              : 'light',
                                          )[
                                            createOpenPicker.slice(
                                              'token:'.length,
                                            )
                                          ] ?? '',
                                          createTokenPickerY,
                                        ),
                                      ) as never,
                                    ]
                                  : createPickerPopoverDom[createOpenPicker] !==
                                      undefined
                                    ? [
                                        renderSerialized(
                                          h,
                                          transformCreatePickerPopover(
                                            createPickerPopoverDom[
                                              createOpenPicker
                                            ],
                                            createOpenPicker,
                                            createConfig(createPresetCode),
                                          ),
                                        ) as never,
                                      ]
                                    : createColorPopoverDom[
                                          createOpenPicker
                                        ] !== undefined
                                      ? [
                                          renderSerialized(
                                            h,
                                            transformCreateColorPopover(
                                              createColorPopoverDom[
                                                createOpenPicker
                                              ],
                                              createOpenPicker,
                                              createConfig(createPresetCode),
                                              createFieldValues,
                                            ),
                                          ) as never,
                                        ]
                                      : []),
                        ]
                      : isTablePlayground
                        ? tablePlaygroundDom.map(
                            node => renderSerialized(h, node) as never,
                          )
                        : guide === undefined
                          ? []
                          : [
                              guide.view(h, {
                                blockCategory,
                                chartVariants,
                                chartOpenSelect,
                              }),
                            ]),
                )
            : route.tag === 'not-found'
              ? h.main
                  .class('mx-auto max-w-xl px-8 py-16 text-muted-foreground')
                  .attrs({ id: 'docs-main', tabindex: '-1' })
                  .children(`No page at ${guidePath}.`)
              : h.div.class('docs-layout').children(
                  h.aside.class('docs-sidebar').children(
                    guidePath.startsWith('/docs/tutorial')
                      ? h.nav.class('docs-component-nav').children(
                          h.div.children(
                            h.p
                              .class('docs-nav-group-title')
                              .children('Tutorial'),
                            h.ul.children(
                              Object.entries(guides)
                                .filter(([path]) =>
                                  path.startsWith('/docs/tutorial'),
                                )
                                .map(([path, entry]) =>
                                  h.li.key(path).children(
                                    h.a
                                      .class('docs-nav-link')
                                      .attrs({
                                        href: path,
                                        'aria-current':
                                          guidePath === path
                                            ? 'page'
                                            : undefined,
                                      })
                                      .children(
                                        path === '/docs/tutorial'
                                          ? 'Overview: the short version'
                                          : entry.title,
                                      ),
                                  ),
                                ),
                            ),
                          ),
                        )
                      : sidebar(h, query, groups),
                  ),
                  guide !== undefined
                    ? guidePath === '/docs/tutorial'
                      ? tutorialPage(h, guide)
                      : guidePath.startsWith('/docs/tutorial/')
                        ? docsMain(h, 'guide-main tutorial-main').children(
                            guide.view(h),
                          )
                        : (guideDom[guidePath] ?? behaviorDom[guidePath]) !==
                            undefined
                          ? docsMain(h, 'guide-main').children(
                              ...(
                                guideDom[guidePath] ??
                                behaviorDom[guidePath] ??
                                []
                              ).map(node => renderSerialized(h, node) as never),
                            )
                          : guidePage(h, guide)
                    : route.tag === 'catalog'
                      ? catalog(h, groups)
                      : route.tag === 'component'
                        ? component(h, route.slug, route.title)
                        : notFound(h),
                ),
    )
  },
})

const root = document.getElementById('root')
if (root === null) throw new Error('Missing docs root')
Layer.launch(BrowserHost.mount(Docs, {}, root)).pipe(Effect.runFork)

import { Component, Mount, type View } from '@effect/ui'
import { Effect, Queue, Schema, Stream } from 'effect'

import {
  CodeBlock,
  Combobox,
  Command as CommandPalette,
  DateRangeInput,
  EChart,
  Map,
  MapControls,
  MapMarker,
  MapMarkerContent,
  MapMarkerTooltip,
  MapRoute,
} from '#components'
import { TUTORIAL_CHAPTERS } from '../../../../src/docs/tutorial/chapter-meta'
import { DocsMessage, type DocsGuide } from '../types'
import { LANDING_HERO_CHART_ID } from './landing-chart'
import { LandingStudio } from './landing-studio'
import { section } from './setup'
import { renderTutorialFigure } from './tutorial-figures'
import { tutorialChapterDom, type SerializedNode } from './tutorial-static'
import { TutorialTasks } from './tutorial-tasks'

const LANDING_FRAMEWORKS = ['Foldkit', 'Elm', 'React', 'Vue', 'Svelte'].map(
  value => ({ value, label: value }),
)
const LANDING_COMMANDS = [
  'Create project',
  'Invite a teammate',
  'Open settings',
  'View documentation',
].map(value => ({ value, label: value }))
const DEMO_REPO = 'https://github.com/Potti1234/creaseui-demo'
const tagHref = (tag: string | null) =>
  tag === null ? undefined : `${DEMO_REPO}/releases/tag/${tag}`
const chapterPath = (id: string) =>
  id === 'short' ? '/docs/tutorial' : `/docs/tutorial/${id}`
const ordered = TUTORIAL_CHAPTERS.filter(chapter => chapter.id !== 'short')
const tutorialCode = (
  h: Parameters<DocsGuide['view']>[0],
  filename: string,
  code: string,
) =>
  h.div
    .class('tutorial-code-block')
    .children(
      h.div.class('tutorial-code-header').children(filename),
      h.pre.class('tutorial-code').children(h.code.children(code)),
    )

const tutorialTable = (
  h: Parameters<DocsGuide['view']>[0],
  rows: ReadonlyArray<readonly [string, string, string]>,
) =>
  h.figure
    .class('tutorial-figure')
    .children(
      h.div
        .class('tutorial-table-wrap')
        .children(
          h.table
            .class('tutorial-table')
            .children(
              h.thead.children(
                h.tr.children(
                  h.th.children('File'),
                  h.th.children('Holds'),
                  h.th.children('Checked by'),
                ),
              ),
              h.tbody.children(
                rows.map(row =>
                  h.tr
                    .key(row[0])
                    .children(
                      h.td.children(h.code.children(row[0])),
                      h.td.children(row[1]),
                      h.td.children(h.code.children(row[2])),
                    ),
                ),
              ),
            ),
        ),
      h.figcaption.children(
        'The files of Crease Tasks that carry decisions, and the check that reads each one.',
      ),
    )

const chapterRef = (n: number) => `chapter ${n}`

const tutorialReferences = (
  h: Parameters<DocsGuide['view']>[0],
  text: string,
) =>
  text.split(/(chapter (?:1[0-5]|[1-9])\b)/iu).map(part => {
    const match = /^chapter (\d+)$/iu.exec(part)
    return match?.[1] === undefined
      ? part
      : h.a
          .class('docs-inline-link')
          .attr('href', chapterPath(match[1].padStart(2, '0')))
          .children(part)
  })

const registryInstall = `# Use the registry and pinned runtime from Get Started
npm install effect@4.1.5 \\
  @effect/ui@https://pkg.pr.new/Effect-TS/ui/@effect/ui@5ea1d77 \\
  @effect/ui-kit@https://pkg.pr.new/Effect-TS/ui/@effect/ui-kit@5ea1d77
npx shadcn@latest add @crease-effect/effect-button @crease-effect/effect-item --yes`

const voidTags = new Set([
  'br',
  'col',
  'hr',
  'img',
  'input',
  'source',
  'track',
  'wbr',
])
const serializedText = (node: SerializedNode): string => {
  if (typeof node === 'string') return node
  return (node.children ?? []).map(child => serializedText(child)).join('')
}
const createPresetNames = new Set([
  'Nova',
  'Shadcn',
  'Material',
  'Windows 95',
  'Brutalist',
  'Solarized',
  'Nord',
  'Ocean',
  'Forest',
  'Ember',
  'Orchid',
  'Terminal',
])
const createStyleNames = new Set([
  'Nova',
  'Vega',
  'Maia',
  'Lyra',
  'Mira',
  'Luma',
  'Sera',
  'Rhea',
])
const createIconNames = new Set([
  'Lucide',
  'Hugeicons',
  'Tabler',
  'Phosphor',
  'Remixicon',
])
const ratio = (value: number) => Math.min(1, Math.max(0, value))

const TrackCreateSliderPointer = Mount.makeStream(
  'TrackCreateSliderPointer',
  { args: {} },
  (target: HTMLElement) =>
    Stream.callback<DocsMessage>(queue =>
      Effect.gen(function* () {
        let pointer: number | undefined
        const pick = (event: PointerEvent) => {
          const root = target.closest('[data-slot="slider"]')
          const track =
            root?.querySelector<HTMLElement>('[data-slot="slider-track"]') ??
            (target.parentElement instanceof HTMLElement
              ? target.parentElement
              : target)
          const rect = track.getBoundingClientRect()
          if (rect.width <= 0) return
          Queue.offerUnsafe(
            queue,
            DocsMessage.DraggedCreateSlider({
              id: target.id,
              value: Math.round(
                ratio((event.clientX - rect.left) / rect.width) * 100,
              ),
            }),
          )
        }
        const down = (event: PointerEvent) => {
          if (event.button !== 0 || pointer !== undefined) return
          target.focus()
          target.setPointerCapture(event.pointerId)
          pointer = event.pointerId
          pick(event)
          event.preventDefault()
        }
        const move = (event: PointerEvent) => {
          if (pointer === event.pointerId) pick(event)
        }
        const stop = (event: PointerEvent) => {
          if (pointer !== event.pointerId) return
          pointer = undefined
          if (target.hasPointerCapture(event.pointerId))
            target.releasePointerCapture(event.pointerId)
        }
        const controller = new AbortController()
        const { signal } = controller
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            target.addEventListener('pointerdown', down, { signal })
            target.addEventListener('pointermove', move, { signal })
            target.addEventListener('pointerup', stop, { signal })
            target.addEventListener('pointercancel', stop, { signal })
            target.addEventListener('lostpointercapture', stop, { signal })
          }),
          () =>
            Effect.sync(() => {
              controller.abort()
              if (pointer !== undefined && target.hasPointerCapture(pointer))
                target.releasePointerCapture(pointer)
            }),
        )
        return yield* Effect.never
      }),
    ),
)

const TrackCreateColorChannelPointer = Mount.makeStream(
  'TrackCreateColorChannelPointer',
  { args: {} },
  (target: HTMLElement) =>
    Stream.callback<DocsMessage>(queue =>
      Effect.gen(function* () {
        let pointer: number | undefined
        const pick = (event: PointerEvent) => {
          const rect = target.getBoundingClientRect()
          if (rect.width <= 0 || rect.height <= 0) return
          Queue.offerUnsafe(
            queue,
            DocsMessage.PickedCreateColorChannel({
              target: target.dataset.createColorTarget ?? '',
              channel: target.dataset.createColorChannel ?? '',
              xRatio: ratio((event.clientX - rect.left) / rect.width),
              yRatio: ratio((event.clientY - rect.top) / rect.height),
            }),
          )
        }
        const down = (event: PointerEvent) => {
          if (event.button !== 0 || pointer !== undefined) return
          target.focus()
          target.setPointerCapture(event.pointerId)
          pointer = event.pointerId
          pick(event)
          event.preventDefault()
        }
        const move = (event: PointerEvent) => {
          if (pointer === event.pointerId) pick(event)
        }
        const stop = (event: PointerEvent) => {
          if (pointer !== event.pointerId) return
          pointer = undefined
          if (target.hasPointerCapture(event.pointerId))
            target.releasePointerCapture(event.pointerId)
        }
        const controller = new AbortController()
        const { signal } = controller
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            target.addEventListener('pointerdown', down, { signal })
            target.addEventListener('pointermove', move, { signal })
            target.addEventListener('pointerup', stop, { signal })
            target.addEventListener('pointercancel', stop, { signal })
            target.addEventListener('lostpointercapture', stop, { signal })
          }),
          () =>
            Effect.sync(() => {
              controller.abort()
              if (pointer !== undefined && target.hasPointerCapture(pointer))
                target.releasePointerCapture(pointer)
            }),
        )
        return yield* Effect.never
      }),
    ),
)

const svgTags = new Set([
  'svg',
  'g',
  'path',
  'circle',
  'ellipse',
  'line',
  'polyline',
  'polygon',
  'rect',
  'text',
  'tspan',
  'textPath',
  'defs',
  'use',
  'symbol',
  'clipPath',
  'mask',
  'pattern',
  'marker',
  'linearGradient',
  'radialGradient',
  'stop',
  'filter',
  'image',
  'foreignObject',
])
const escapeMarkup = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeAttribute = (value: string) =>
  escapeMarkup(value).replace(/"/g, '&quot;')
const serializedSvgMarkup = (node: SerializedNode): string => {
  if (typeof node === 'string') return escapeMarkup(node)
  const attrs = Object.entries({
    ...(node.className !== undefined && node.className !== ''
      ? { class: node.className }
      : {}),
    ...(node.attrs ?? {}),
  })
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => ` ${name}="${escapeAttribute(String(value))}"`)
    .join('')
  const children = (node.children ?? []).map(serializedSvgMarkup).join('')
  return `<${node.tag}${attrs}>${children}</${node.tag}>`
}
const RenderSerializedSvg = Mount.make(
  'RenderSerializedSvg',
  { args: { markup: Schema.String } },
  (target: HTMLElement, { markup }) =>
    Effect.sync(() => {
      target.innerHTML = markup
      return Component.noop
    }),
)

export const renderSerialized = (
  h: Parameters<DocsGuide['view']>[0],
  node: SerializedNode,
): any => {
  if (typeof node === 'string') return node
  if (node.attrs?.id === 'theme-studio')
    return LandingStudio(h, { key: 'theme-studio' })
  if (
    node.tag === 'img' &&
    node.attrs?.width === '1' &&
    node.attrs.height === '1'
  )
    return undefined
  if (svgTags.has(node.tag))
    return h.span
      .attr('style', 'display: contents;')
      .onMount(RenderSerializedSvg({ markup: serializedSvgMarkup(node) }))
  if (node.attrs?.['data-landing-framework-value'] !== undefined)
    return h.div
      .class(node.className)
      .attrs({ 'data-slot': 'command' })
      .children(
        Combobox(h, {
          key: 'landing-framework',
          label: 'Search frameworks',
          placeholder: 'Search frameworks…',
          props: {
            items: LANDING_FRAMEWORKS,
            value:
              node.attrs['data-landing-framework-value'] === ''
                ? null
                : node.attrs['data-landing-framework-value'],
          },
          onEmit: {
            Picked: ({ value }: { value: string | null }) =>
              DocsMessage.PickedLandingFramework({ value }),
          },
        } as any) as never,
      )
  if (node.attrs?.['data-landing-command-value'] !== undefined)
    return CommandPalette(h, {
      key: 'landing-command',
      label: 'Find an action',
      placeholder: 'Find an action…',
      props: {
        items: LANDING_COMMANDS,
        value:
          node.attrs['data-landing-command-value'] === ''
            ? null
            : node.attrs['data-landing-command-value'],
      },
      onEmit: {
        Edited: () => undefined,
        Picked: ({ value }: { value: string | null }) =>
          DocsMessage.PickedLandingCommand({ value }),
      },
      ...(node.className === undefined ? {} : { className: node.className }),
    } as any)
  if (node.attrs?.['data-landing-date-range'] !== undefined)
    return DateRangeInput(h, {
      key: 'landing-date-range',
      id: 'landing-date-range-popover-button',
      label: 'Project timeline',
      placeholder: 'Pick your dates',
      props: {
        calendar: {
          today: new Date().toISOString().slice(0, 10),
          value:
            node.attrs['data-landing-date-range'] === ''
              ? null
              : JSON.parse(node.attrs['data-landing-date-range']),
        },
      },
      onEmit: {
        OpenChanged: () => undefined,
        Picked: ({ value }: { value: { start: string; end: string } | null }) =>
          DocsMessage.PickedLandingDateRange({ value }),
      },
    } as any)
  if (node.attrs?.['data-landing-map-theme'] !== undefined)
    return Map(h, {
      key: 'landing-map',
      ariaLabel: 'Map of central Munich, Germany',
      center: [11.576124, 48.137154],
      zoom: 13,
      theme: node.attrs['data-landing-map-theme'] === 'dark' ? 'dark' : 'light',
      language: 'en',
      toMessage: () => DocsMessage.ChartEvent(),
      children: [
        MapControls(h, {
          position: 'top-right',
          showFullscreen: true,
          language: 'en',
        }),
        MapRoute(h, {
          id: 'landing-munich-route',
          coordinates: [
            [11.576124, 48.137154],
            [11.577248, 48.142751],
          ],
          color: '#0f766e',
          width: 4,
        }),
        MapMarker(h, {
          id: 'landing-marienplatz',
          longitude: 11.576124,
          latitude: 48.137154,
          ariaLabel: 'Marienplatz, Munich',
          children: [
            MapMarkerContent(h, { children: ['1'] }),
            MapMarkerTooltip(h, { children: ['Marienplatz'] }),
          ],
        }),
        MapMarker(h, {
          id: 'landing-odeonsplatz',
          longitude: 11.577248,
          latitude: 48.142751,
          ariaLabel: 'Odeonsplatz, Munich',
          children: [
            MapMarkerContent(h, { children: ['2'] }),
            MapMarkerTooltip(h, { children: ['Odeonsplatz'] }),
          ],
        }),
      ],
    } as any)
  const landingChart = node.attrs?.['data-landing-chart-id']
  if (landingChart !== undefined) {
    const alternative = node.children?.find(
      child =>
        typeof child !== 'string' &&
        child.attrs?.['data-slot'] === 'echart-accessible-alternative',
    )
    return EChart<DocsMessage>(h, {
      hostId: landingChart,
      variant: node.attrs?.['data-landing-chart-variant'] ?? '',
      ariaLabel:
        node.attrs?.['data-landing-chart-label'] ??
        'Visitors and signups over 30 days',
      accessibleAlternative:
        typeof alternative === 'object'
          ? alternative.children?.map(child => renderSerialized(h, child))
          : undefined,
      toMessage: () => DocsMessage.ChartEvent(),
      className:
        landingChart === LANDING_HERO_CHART_ID
          ? 'landing-hero-chart'
          : 'landing-explore-chart',
    })
  }
  const builder = (h as unknown as Record<string, any>)[node.tag]
  if (builder === undefined) return undefined
  let element = builder
  if (node.className !== undefined && node.className !== '')
    element = element.class(node.className)
  if (node.attrs !== undefined && Object.keys(node.attrs).length > 0)
    element = element.attrs(node.attrs)
  const onlyText =
    node.children?.length === 1 && typeof node.children[0] === 'string'
      ? node.children[0]
      : undefined
  if (node.attrs?.id === 'landing-project-name')
    element = element.on('input', ({ value }: { value: string }) =>
      DocsMessage.ChangedLandingProjectName({ value }),
    )
  if (node.attrs?.id === 'landing-state-notifications-control')
    element = element.on('click', () =>
      DocsMessage.ToggledLandingNotifications(),
    )
  if (node.attrs?.['aria-label'] === 'Reset state demo')
    element = element.on('click', () => DocsMessage.ResetLandingStateDemo())
  if (node.tag === 'button' && serializedText(node) === 'Open dialog')
    element = element.on('click', () => DocsMessage.OpenedLandingStateDialog())
  if (node.attrs?.['aria-label'] === 'Sort projects by members')
    element = element.on('click', () => DocsMessage.ToggledLandingSort())
  if (node.attrs?.id === 'landing-form-email')
    element = element.on('input', ({ value }: { value: string }) =>
      DocsMessage.ChangedLandingFormEmail({ value }),
    )
  if (node.tag === 'button' && serializedText(node) === 'Try a dialog')
    element = element.on('click', () =>
      DocsMessage.OpenedLandingPlaygroundDialog(),
    )
  if (node.attrs?.['aria-label'] === 'Email validation demo')
    element = element.on('submit', () => DocsMessage.SubmittedLandingForm())
  if (node.attrs?.['data-landing-dialog-close'] !== undefined)
    element = element.on('click', () =>
      node.attrs?.['data-landing-playground-close'] !== undefined
        ? DocsMessage.ClosedLandingPlaygroundDialog()
        : DocsMessage.ClosedLandingStateDialog(),
    )
  if (
    node.attrs?.id === 'landing-state-dialog' ||
    node.attrs?.id === 'landing-playground-dialog'
  )
    element = element.on('keydown', ({ key }: { key: string }) =>
      key === 'Escape'
        ? node.attrs?.id === 'landing-playground-dialog'
          ? DocsMessage.ClosedLandingPlaygroundDialog()
          : DocsMessage.ClosedLandingStateDialog()
        : undefined,
    )
  if (
    node.attrs?.['aria-label'] === 'Copy install command' ||
    node.attrs?.['aria-label'] === 'Install command copied'
  )
    element = element.on('click', () => DocsMessage.ClickedLandingCopyInstall())
  if (node.attrs?.['data-block-mobile-close'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ClosedBlockPreviewMobileSidebar(),
    )
  if (node.attrs?.['data-block-mail-thread'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedBlockMailThread({
        value: node.attrs?.['data-block-mail-thread'] ?? 'nora',
      }),
    )
  if (node.attrs?.id === 'catalog-search')
    element = element.on('input', ({ value }: { value: string }) =>
      DocsMessage.ChangedBlockCatalogQuery({ value }),
    )
  if (node.attrs?.['data-block-catalog-kind'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedBlockCatalogKind({
        value: node.attrs?.['data-block-catalog-kind'] ?? 'all',
      }),
    )
  if (node.attrs?.['data-block-table-direction'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ToggledBlockTableDirection(),
    )
  if (node.attrs?.['data-block-checkout-field'] !== undefined) {
    const name = node.attrs?.['data-block-checkout-field'] ?? ''
    element = element.on(
      node.tag === 'select' ? 'change' : 'input',
      ({ value }: { value: string }) =>
        DocsMessage.ChangedBlockCheckoutField({ name, value }),
    )
  }
  if (node.attrs?.['data-block-kanban-lane'] !== undefined) {
    const lane = node.attrs?.['data-block-kanban-lane'] ?? ''
    element = element.on('click', () =>
      DocsMessage.ClickedBlockKanbanLane({ lane }),
    )
    element = element.on(
      'keydown',
      ({ key }: { key: string }) => DocsMessage.KeyedBlockKanbanLane({ key }),
      { preventDefault: true },
    )
  }
  if (node.attrs?.['data-block-catalog-clear'] !== undefined)
    element = element.on('click', () => {
      const input = document.querySelector<HTMLInputElement>('#catalog-search')
      if (input !== null) input.value = ''
      return DocsMessage.ClickedBlockCatalogClear()
    })
  if (node.attrs?.['data-block-mail-filter'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedBlockMailFilter({
        value: node.attrs?.['data-block-mail-filter'] ?? 'all',
      }),
    )
  if (node.attrs?.id === 'data-table-document-sections-page-size')
    element = element.on('input', ({ value }: { value: string }) =>
      DocsMessage.ChangedBlockPageSize({ value }),
    )
  if (node.attrs?.['data-block-sort'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ClickedBlockSort({
        column: node.attrs?.['data-block-sort'] ?? 'header',
      }),
    )
  if (node.attrs?.['data-block-pagination'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ClickedBlockPagination({
        direction: node.attrs?.['data-block-pagination'] ?? 'next',
      }),
    )
  if (node.attrs?.['data-block-table-row'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ToggledBlockTableRow({
        id: node.attrs?.['data-block-table-row'] ?? '',
      }),
    )
  if (node.attrs?.['data-block-delivery'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedBlockDelivery({
        value: node.attrs?.['data-block-delivery'] ?? 'standard',
      }),
    )
  if (node.attrs?.['data-block-collapsible'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ToggledBlockCollapsible({
        id: node.attrs?.['data-block-collapsible'] ?? '',
      }),
    )
  if (node.attrs?.['data-block-version-trigger'] !== undefined)
    element = element.on('click', () => DocsMessage.ToggledBlockVersionMenu())
  if (node.attrs?.['data-block-version'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedBlockVersion({
        value: node.attrs?.['data-block-version'] ?? '1.0.1',
      }),
    )
  if (
    node.tag === 'button' &&
    (node.attrs?.['data-sidebar'] === 'trigger' ||
      node.attrs?.['data-sidebar'] === 'rail')
  )
    element = element.on('click', () =>
      node.attrs?.['data-sidebar'] === 'trigger' &&
      (node.className?.includes('md:hidden') ?? false) &&
      !(node.className?.includes('md:inline-flex') ?? false)
        ? DocsMessage.ToggledBlockPreviewMobileSidebar()
        : DocsMessage.ToggledBlockPreviewSidebar(),
    )
  if (node.tag === 'button') {
    const text = serializedText(node)
    if (text === '7 days' || text === '30 days' || text === '90 days')
      element = element.on('click', () =>
        DocsMessage.SelectedLandingChartPeriod({
          value:
            text === '7 days'
              ? 'week'
              : text === '30 days'
                ? 'month'
                : 'quarter',
        }),
      )
    if (text === 'Both series' || text === 'Visitors' || text === 'Signups')
      element = element.on('click', () =>
        DocsMessage.SelectedLandingChartSeries({
          value:
            text === 'Both series'
              ? 'both'
              : text === 'Visitors'
                ? 'visitors'
                : 'signups',
        }),
      )
  }
  const showcaseTab = node.attrs?.id?.match(/^landing-showcase-tab-(\d)$/)
  if (
    node.tag === 'button' &&
    showcaseTab !== null &&
    showcaseTab !== undefined
  )
    element = element.on('click', () =>
      DocsMessage.SelectedLandingShowcase({
        value:
          ['dashboard', 'inbox', 'kanban', 'checkout'][
            Number(showcaseTab[1] ?? 0)
          ] ?? 'dashboard',
      }),
    )
  const blockCategory =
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
  if (node.tag === 'button' && blockCategory !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedBlockCategory({ category: blockCategory }),
    )
  const blockCodeToggle = node.attrs?.['data-code-toggle']
  if (node.tag === 'button' && blockCodeToggle !== undefined)
    element = element.on('click', () =>
      DocsMessage.ToggledBlockCode({ id: blockCodeToggle }),
    )
  const controlWeight = node.className?.includes('font-medium') ?? false
  const createCanvas =
    controlWeight && onlyText === 'Board'
      ? 'board'
      : onlyText === 'Blocks'
        ? 'blocks'
        : onlyText === 'Type'
          ? 'type'
          : onlyText === 'Palette'
            ? 'palette'
            : undefined
  if (node.tag === 'button' && createCanvas !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedCreateCanvas({ canvas: createCanvas }),
    )
  const createScheme =
    controlWeight && onlyText === 'Auto'
      ? 'auto'
      : onlyText === 'Light'
        ? 'light'
        : onlyText === 'Dark'
          ? 'dark'
          : undefined
  if (node.tag === 'button' && createScheme !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedCreateScheme({ scheme: createScheme }),
    )
  if (
    node.tag === 'button' &&
    (node.className?.includes('px-3 py-1 text-xs font-semibold') ?? false) &&
    (onlyText === 'Light' || onlyText === 'Dark')
  )
    element = element.on('click', () =>
      DocsMessage.SelectedCreateTokenScheme({ scheme: onlyText.toLowerCase() }),
    )
  const sectionWeight = node.className?.includes('font-semibold') ?? false
  const createSection =
    sectionWeight && onlyText === 'Tokens'
      ? 'tokens'
      : sectionWeight && onlyText === 'Themes'
        ? 'themes'
        : sectionWeight && onlyText === 'Color'
          ? 'color'
          : sectionWeight && onlyText === 'Shape'
            ? 'shape'
            : sectionWeight && onlyText === 'Type'
              ? 'type'
              : sectionWeight && onlyText === 'Motion'
                ? 'motion'
                : undefined
  if (node.tag === 'button' && createSection !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedCreateSection({ section: createSection }),
    )
  if (node.attrs?.['data-create-color-channel'] !== undefined)
    element = element.onMount(TrackCreateColorChannelPointer())
  if (node.attrs?.['data-create-card-select'] !== undefined) {
    element = element.on('click', ({ x, y }: { x: number; y: number }) =>
      DocsMessage.ToggledCreateCardSelect({
        id: node.attrs?.['data-create-card-select'] ?? '',
        x,
        y,
      }),
    )
    element = element.on('keydown', ({ key }: { key: string }) =>
      key === 'Escape' ? DocsMessage.ClosedCreateCardSelect() : undefined,
    )
  }
  if (node.attrs?.['data-create-card-option'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedCreateCardOption({
        id: node.attrs?.['data-create-card-option'] ?? '',
        value: node.attrs?.['data-create-card-value'] ?? '',
      }),
    )
  if (node.attrs?.['data-create-calendar-nav'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ClickedCreateCalendarNavigation({
        direction: node.attrs?.['data-create-calendar-nav'] ?? '',
      }),
    )
  if (node.attrs?.['data-create-calendar-day'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedCreateCalendarDay({
        date: node.attrs?.['data-create-calendar-day'] ?? '',
      }),
    )
  if (node.attrs?.['data-create-card-select-close'] !== undefined)
    element = element.on('click', () => DocsMessage.ClosedCreateCardSelect())
  if (node.attrs?.['data-create-slider'] !== undefined) {
    element = element.onMount(TrackCreateSliderPointer())
    element = element.on('keydown', ({ key }: { key: string }) =>
      DocsMessage.PressedCreateSliderKey({
        id: node.attrs?.['data-create-slider'] ?? '',
        key,
      }),
    )
  }
  if (node.attrs?.['data-create-faq-item'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ClickedCreateFaqItem({
        index: Number(node.attrs?.['data-create-faq-item'] ?? 0),
      }),
    )
  if (node.attrs?.['data-create-faq-tab'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedCreateFaqTab({
        index: Number(node.attrs?.['data-create-faq-tab'] ?? 0),
      }),
    )
  if (node.attrs?.['data-create-check'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ToggledCreateCheck({
        id: node.attrs?.['data-create-check'] ?? '',
      }),
    )
  if (node.attrs?.['data-create-toggle-group'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.SelectedCreateToggle({
        group: node.attrs?.['data-create-toggle-group'] ?? '',
        value: node.attrs?.['data-create-toggle-value'] ?? '',
      }),
    )
  if (node.attrs?.['data-create-field'] !== undefined) {
    element = element.on('input', ({ value }: { value: string }) =>
      DocsMessage.ChangedCreateField({
        id: node.attrs?.['data-create-field'] ?? '',
        value,
      }),
    )
    element = element.on('change', ({ value }: { value: string }) =>
      DocsMessage.ChangedCreateField({
        id: node.attrs?.['data-create-field'] ?? '',
        value,
      }),
    )
  }
  const createTokenPicker = node.attrs?.id?.match(
    /^create-token-(.+)-picker-popover-button$/,
  )?.[1]
  if (createTokenPicker !== undefined)
    element = element.on('click', ({ y }: { y: number }) =>
      DocsMessage.ToggledCreateTokenPicker({ token: createTokenPicker, y }),
    )
  if (node.attrs?.['data-create-token-input'] !== undefined)
    element = element.on('input', ({ value }: { value: string }) =>
      DocsMessage.ChangedCreateTokenColor({
        token: node.attrs?.['data-create-token-input'] ?? '',
        value,
      }),
    )
  if (node.attrs?.['data-create-tokens-clear'] === 'true')
    element = element.on('click', () => DocsMessage.ClearedCreateTokens())
  if (node.attrs?.['data-create-token-reset'] !== undefined)
    element = element.on('click', () =>
      DocsMessage.ClearedCreateToken({
        token: node.attrs?.['data-create-token-reset'] ?? '',
      }),
    )
  if (node.attrs?.['data-create-color-format'] !== undefined)
    element = element.on('change', ({ value }: { value: string }) =>
      DocsMessage.ChangedCreateColorFormat({
        target: node.attrs?.['data-create-color-format'] ?? '',
        value,
      }),
    )
  if (node.attrs?.['data-create-color-target'] !== undefined)
    element = element.on('input', ({ value }: { value: string }) =>
      DocsMessage.ChangedCreateColor({
        target: node.attrs?.['data-create-color-target'] ?? '',
        value,
      }),
    )
  if (node.attrs?.['data-create-action'] === 'Apply Preset')
    element = element.on('click', () => DocsMessage.AppliedCreatePresetInput())
  if (node.attrs?.['data-create-preset-input'] === 'true')
    element = element.on('input', ({ value }: { value: string }) =>
      DocsMessage.ChangedCreatePresetInput({ value }),
    )
  if (node.attrs?.['data-create-action'] === 'Shuffle')
    element = element.on('click', () => DocsMessage.ClickedCreateShuffle())
  if (node.attrs?.['data-create-action'] === 'Reset')
    element = element.on('click', () => DocsMessage.ClickedCreateReset())
  if (node.attrs?.['data-create-action'] === 'Copy Registry JSON')
    element = element.on('click', () =>
      DocsMessage.RequestedCreatePresetCopy({
        code: node.attrs?.['data-create-preset-code'] ?? '',
      }),
    )
  if (
    node.tag === 'button' &&
    (node.className?.includes('flex-col gap-2 rounded-lg border') ?? false) &&
    createPresetNames.has(serializedText(node))
  )
    element = element.on('click', () =>
      DocsMessage.SelectedCreatePreset({ name: serializedText(node) }),
    )
  const createPickerTrigger =
    node.attrs?.id === 'create-base-picker-button'
      ? 'base'
      : node.attrs?.id === 'create-font-picker-button'
        ? 'font'
        : node.attrs?.id === 'create-heading-picker-button'
          ? 'heading'
          : node.attrs?.id === 'create-accent-picker-popover-button'
            ? 'accent'
            : node.attrs?.id === 'create-surface-light-picker-popover-button'
              ? 'surfaceLight'
              : node.attrs?.id === 'create-surface-dark-picker-popover-button'
                ? 'surfaceDark'
                : node.attrs?.id === 'create-chart-picker-popover-button'
                  ? 'chart'
                  : undefined
  if (createPickerTrigger !== undefined)
    element = element.on('click', () =>
      DocsMessage.ToggledCreatePicker({ picker: createPickerTrigger }),
    )
  if (
    node.attrs?.['data-create-option-field'] !== undefined &&
    node.attrs['data-create-option-value'] !== undefined
  )
    element = element.on('click', () =>
      DocsMessage.SelectedCreateOption({
        field: node.attrs?.['data-create-option-field'] ?? '',
        value: node.attrs?.['data-create-option-value'] ?? '',
      }),
    )
  if (
    node.tag === 'button' &&
    (node.className?.includes('rounded-md px-2 py-1 text-xs font-medium') ??
      false) &&
    onlyText !== undefined &&
    createStyleNames.has(onlyText)
  )
    element = element.on('click', () =>
      DocsMessage.SelectedCreateStyle({ style: onlyText.toLowerCase() }),
    )
  if (
    node.tag === 'button' &&
    (node.className?.includes('rounded-md px-2 py-1 text-xs font-medium') ??
      false) &&
    onlyText !== undefined &&
    createIconNames.has(onlyText)
  )
    element = element.on('click', () =>
      DocsMessage.SelectedCreateIconLibrary({
        iconLibrary: onlyText.toLowerCase(),
      }),
    )
  if (voidTags.has(node.tag)) return element
  return element.children(
    ...(node.children ?? []).map(child => renderSerialized(h, child)),
  )
}

const chapterText = (h: Parameters<DocsGuide['view']>[0], text: string) =>
  h.p.children(tutorialReferences(h, text))

const effectIntro: Readonly<
  Record<string, readonly (readonly [RegExp, string])[]>
> = {
  '01': [
    [
      /^crease is a component library for Foldkit apps\./u,
      'CreaseUI installs editable components for Effect UI apps. The styled views compose behaviors from the Effect UI kit and share their event contracts across Tailwind, StyleX, and Pleat.',
    ],
    [
      /^All three Button files import/u,
      'All three renderers share the Button implementation and its Effect UI behavior. Tailwind supplies utility classes. The StyleX and Pleat adapters supply classes generated from their style recipes.',
    ],
    [
      /^The tutorial app is Crease Tasks/u,
      'Crease Tasks demonstrates the design system in an issue tracker. The original tagged walkthrough supplies the screenshots and change history. Chapters 7 and 8 include live versions built with the pinned Effect UI components. At chapter 14 the app has:',
    ],
    [
      /^Node and npm, and enough TypeScript/u,
      'Use Node and npm with the pinned Effect 4.1.5 and Effect UI snapshot 5ea1d77 from Get Started. An Effect UI component has a model, messages, update handlers and a view. Commands run effects such as writes to storage.',
    ],
  ],
  '02': [
    [
      /^Crease Tasks is a Vite project with Foldkit/u,
      'Start with the Vite and Effect UI configuration in Get Started. The shadcn CLI reads components.json for the target folders and the @crease-effect registry URL. Use tsx: true to write TypeScript source files. The following receipt and lint output document the original tagged build.',
    ],
  ],
  '08': [
    [
      /^Foldkit makes the difference visible/u,
      'Effect UI makes the model and its effects visible. Messages describe changes, update handlers decide what changes, and Commands run effects such as saving the result. A status change commits on selection. The composer keeps a draft until you submit a title.',
    ],
    [
      /^A menu entry runs the same Message/u,
      'The command menu uses the same model transitions as the toolbar and issue list. Focus the live figure and press Ctrl+K or Command+K for the menu, or C for the composer. The shortcut ignores typing in editable controls.',
    ],
  ],
  '09': [
    [
      /^Foldkit's Story runs Messages/u,
      'The tagged project uses Foldkit Story tests for model transitions and emitted commands. For Effect UI components, use the snapshot’s HtmlScene tests to drive actual element events, check resulting markup and exercise keyboard behavior. Browser tests cover real focus and storage.',
    ],
  ],
}

const TutorialSaveCode = `import { Command, UiSchema } from '@effect/ui'
import { Effect, Schema } from 'effect'

const Message = UiSchema.TaggedEnum({
  Saved: { revision: Schema.Int },
  SaveFailed: { revision: Schema.Int },
})

export const SaveIssues = Command.make(
  'SaveIssues',
  {
    args: { serialized: Schema.String, revision: Schema.Int },
    mode: 'switch',
  },
  ({ serialized, revision }) =>
    Effect.try(() => localStorage.setItem('crease-tasks', serialized)).pipe(
      Effect.match({
        onSuccess: () => Message.Saved({ revision }),
        onFailure: () => Message.SaveFailed({ revision }),
      }),
    ),
)

// Run after committing the change in an update handler:
// $.evolve({ issues, revision }).run(SaveIssues.make({ serialized, revision }))
// Handle Saved and SaveFailed only if their revision still matches the model.`

const tutorialFigureSources: Readonly<
  Record<
    string,
    { title: string; language: 'bash' | 'typescript'; code: string }
  >
> = {
  '01-3': {
    title: 'Install Button from the Effect UI registry',
    language: 'bash',
    code: `# Tailwind
npx shadcn@latest add @crease-effect/effect-button

# StyleX
npx shadcn@latest add @crease-effect/stylex-effect-components @crease-effect/crease-theme-css

# Pleat
npx shadcn@latest add @crease-effect/pleat-effect-components @crease-effect/crease-theme-css`,
  },
  '02-1': {
    title: 'Install from the Effect UI registry',
    language: 'bash',
    code: registryInstall,
  },
  '08-7': {
    title: 'Effect UI save command',
    language: 'typescript',
    code: TutorialSaveCode,
  },
}

const tutorialContentNode = (
  h: Parameters<DocsGuide['view']>[0],
  chapter: string,
  node: SerializedNode,
): View.Content<DocsMessage> | string | undefined => {
  if (typeof node === 'string') return node
  if (node.tag === 'p') {
    const gist = serializedText(node)
    const replacement = effectIntro[chapter]?.find(([pattern]) =>
      pattern.test(gist),
    )?.[1]
    if (replacement !== undefined)
      return h.p
        .class(node.className)
        .children(
          replacement,
          chapter === '01' && gist.startsWith('Node and npm')
            ? h.a
                .class('docs-inline-link ml-1')
                .attr('href', '/docs/getting-started')
                .children('Open Get Started')
            : undefined,
        )
  }
  if (node.tag !== 'figure') return renderSerialized(h, node)
  const caption = node.children?.find(
    child => typeof child !== 'string' && child.tag === 'figcaption',
  )
  if (caption === undefined || typeof caption === 'string')
    return renderSerialized(h, node)
  const number = Number(/^Figure (\d+)\./u.exec(serializedText(caption))?.[1])
  const liveTasks =
    (chapter === '07' && number === 7) || (chapter === '08' && number === 4)
  const tutorialSource = tutorialFigureSources[`${chapter}-${number}`]
  const content: View.Input<DocsMessage> = liveTasks
    ? TutorialTasks(h, {
        key: chapter,
        props: { chapter },
        onEmit: { ToggledTheme: () => DocsMessage.ToggledTheme() },
      })
    : tutorialSource !== undefined
      ? CodeBlock(h, {
          id: 'tutorial-code-' + chapter + '-' + String(number),
          title: tutorialSource.title,
          language: tutorialSource.language,
          width: '100%',
          props: { code: tutorialSource.code },
        })
      : renderTutorialFigure(h, chapter, number)
  if (content === undefined) return renderSerialized(h, node)
  const frame = node.children?.find(
    child => typeof child !== 'string' && child.tag === 'div',
  )
  const captionBody = liveTasks
    ? chapter === '08'
      ? 'The interactive workflow uses an in-page store. The theme switch in the sidebar footer switches the whole page.'
      : 'Interactive Effect UI version with the original sample issues.'
    : (tutorialSource?.title ??
      (chapter === '01' && number === 4
        ? 'The shared Button source and its renderer adapters on this branch.'
        : undefined))
  const renderedCaption: View.Content<DocsMessage> = renderSerialized(
    h,
    captionBody === undefined
      ? caption
      : {
          ...caption,
          children: [
            ...(caption.children?.slice(0, 1) ?? []),
            ' ',
            captionBody,
          ],
        },
  )
  return h.figure
    .class(node.className)
    .children(
      h.div
        .class(typeof frame === 'string' ? undefined : frame?.className)
        .children(content),
      renderedCaption,
    )
}

const chapterSections = (nodes: readonly SerializedNode[]) =>
  nodes.flatMap(node =>
    typeof node !== 'string' &&
    node.tag === 'h2' &&
    node.attrs?.id !== undefined
      ? [[node.attrs.id, serializedText(node)] as const]
      : [],
  )

const index: DocsGuide = {
  title: 'Tutorial',
  description:
    'Build a design system on crease, in the order the guide takes it.',
  toc: [
    ['idea', 'The idea'],
    ['start', 'Install with the lint on'],
    ['decide', 'Write decisions with an address'],
    ['theme', 'Generate the theme'],
    ['components', 'Turn overrides into options'],
    ['boundaries', 'Draw the boundaries'],
    ['patterns', 'Name the patterns'],
    ['workflows', 'Decide where a change becomes real'],
    ['verify', 'Test the checks'],
    ['policy', 'Write the policy down'],
    ['agents', 'Work with agents'],
    ['change', 'Change APIs in three steps'],
    ['upstream', 'Take in crease updates'],
  ],
  view: h =>
    h.div.class('tutorial-essay').children(
      h.header
        .class('tutorial-hero')
        .children(
          h.div
            .class('tutorial-kicker')
            .children(
              h.a
                .attr('href', '/docs/tutorial')
                .children('Crease design-system guide'),
              h.span.children('·'),
              h.span.children('The short version'),
            ),
          h.h1.children('crease in one page'),
          h.p.children(
            'The steps of building a design system on crease, in the order the guide takes them, each with the chapter that shows it in detail.',
          ),
        ),
      section(
        h,
        'idea',
        'The idea',
        chapterText(
          h,
          `crease copies its components into your project as source, so you own them. A design system on top of crease is the set of decisions about how your product uses those components, written where tools can check them. The guide builds one for Crease Tasks, an issue tracker modelled on Linear (${chapterRef(1)}).`,
        ),
        tutorialTable(h, [
          [
            'design-system/principles.md',
            'The product decisions, each with the code that enforces it',
            'Review',
          ],
          [
            'src/theme/',
            "Tokens and control sizes from crease's preset compiler",
            'creaseui-lint css',
          ],
          [
            'src/ui/, src/lib/',
            "crease's components, narrowed or extended by the product",
            'TypeScript, the lint',
          ],
          [
            'crease.lock.json',
            'Installed files and the values each component accepts',
            'The lint, doctor',
          ],
          [
            'src/design/',
            'Named patterns: rows, collections, pickers, navigation',
            'The lint, tests',
          ],
          [
            'policy/, eslint.config.js',
            "Which components features may use, the product's own rules",
            'The lint, scope',
          ],
          [
            'AGENTS.md, design-system/patterns.md',
            'Where to look, and when to stop and ask',
            'Review, drift tests',
          ],
        ]),
      ),
      section(
        h,
        'start',
        '1. Install with the lint on',
        chapterText(
          h,
          `Start with the Effect UI configuration in Get Started, then install the components the first screen needs. The tagged walkthrough demonstrates the receipt, lint migration mode and a fixed warning budget (${chapterRef(2)}).`,
        ),
        tutorialCode(h, 'terminal', registryInstall),
      ),
      section(
        h,
        'decide',
        '2. Write decisions with an address',
        chapterText(
          h,
          `Write a short product brief, then decisions a builder can apply ("one height, never wraps"), each naming the code that enforces it or the chapter that will build that code (${chapterRef(3)}).`,
        ),
      ),
      section(
        h,
        'theme',
        '3. Generate the theme',
        chapterText(
          h,
          `Keep the preset code and the reason for each setting, not a hand-edited stylesheet. Split the output into tokens and registered theme CSS, so it passes crease's CSS policy. Check dark mode on real screens: it found two missing sidebar tokens in Crease Tasks (${chapterRef(4)}).`,
        ),
      ),
      section(
        h,
        'components',
        '4. Turn overrides into options',
        h.ul.children(
          h.li.children(
            "Read the lint warnings grouped by class. A class that repeats across views is a missing variant; add it to your copy of the component, with a default that keeps crease's behaviour.",
          ),
          h.li.children(
            "Remove the values your product does not use from the component's types, and let the compiler list the callers.",
          ),
          h.li.children(
            tutorialReferences(
              h,
              `Record the allowed values in crease.lock.json, so the lint also catches values that reach a component through a variable (${chapterRef(5)}).`,
            ),
          ),
        ),
      ),
      section(
        h,
        'boundaries',
        '5. Draw the boundaries',
        chapterText(
          h,
          `Feature code calls components only: no implementations, no raw elements, no appearance classes. Keep migration mode to files that still have findings. One command runs every check, and creaseui-lint scope, run in a protected CI job, separates feature changes from changes to the rules (${chapterRef(6)}).`,
        ),
        tutorialCode(
          h,
          'package.json',
          `"lint": "eslint src --max-warnings 13",
"check": "tsc --noEmit && eslint src --max-warnings 0 && creaseui-lint doctor && creaseui-lint css && vitest run",
"scope": "creaseui-lint scope --baseline HEAD"`,
        ),
      ),
      section(
        h,
        'patterns',
        '6. Name the patterns',
        chapterText(
          h,
          `Build the product's own patterns in src/design, from crease components, with their rules in a comment at the top. List them in patterns.md, and forbid feature code from importing the components the patterns wrap. When a pattern needs something a component cannot do, give your copy of the component a named option (${chapterRef(7)}).`,
        ),
      ),
      section(
        h,
        'workflows',
        '7. Decide where a change becomes real',
        chapterText(
          h,
          `Small edits commit on change and are saved by a Command; creating something has a draft and an explicit commit. Storage is a service, so tests can provide one that fails (${chapterRef(8)}).`,
        ),
      ),
      section(
        h,
        'verify',
        '8. Test the checks',
        chapterText(
          h,
          `Use Effect UI scene tests for model and view behavior, lint fixtures for the rules, and a browser check for layout, focus and storage. Then introduce a regression locally and check that a test detects it (${chapterRef(9)}).`,
        ),
      ),
      section(
        h,
        'policy',
        '9. Write the policy down',
        chapterText(
          h,
          `Keep three layers: crease's rules, the values in the receipt, and the product's rules in their own module. Narrow in the receipt when the product uses less of a component; edit the source when it disagrees with it. A decision that configuration cannot express gets its own lint rule, with tests that fail when the rule stops reporting (${chapterRef(10)}, ${chapterRef(11)}).`,
        ),
      ),
      section(
        h,
        'agents',
        '10. Work with agents',
        chapterText(
          h,
          `Give several agents the same ticket and compare the results: each difference is a decision the system has not made. Tell agents to describe a new pattern and stop, instead of building it in a feature task. Run design-system changes as their own task, with the files they may and may not touch, the review notes, and the checks to run (${chapterRef(12)}, ${chapterRef(13)}).`,
        ),
      ),
      section(
        h,
        'change',
        '11. Change APIs in three steps',
        chapterText(
          h,
          `Add the new API and mark the old one deprecated with a lint warning, with the ratchet set to the current count. Move every caller. Remove the old API and the warning together, and let the compiler find any caller the warning missed (${chapterRef(14)}).`,
        ),
      ),
      section(
        h,
        'upstream',
        '12. Take in crease updates',
        chapterText(
          h,
          `The installed components are your files, so a crease update is a diff to merge. Limit the upstream diff to the files in crease.lock.json. Where upstream fixed something you worked around, take upstream and delete the workaround; where only upstream changed, take it; where both changed, merge with git merge-file and keep your product decisions. Record it as a design-system change (${chapterRef(15)}).`,
        ),
      ),
      h.footer
        .class('tutorial-footer')
        .children(
          'The original tagged walkthrough is in creaseui-demo. The Effect UI examples follow the same chapter order.',
        ),
    ),
}
const chapterGuide = (id: string): DocsGuide | undefined => {
  const index = ordered.findIndex(chapter => chapter.id === id)
  const chapter = ordered[index]
  if (chapter === undefined) return undefined
  const previous = index === 0 ? undefined : ordered[index - 1]
  const next = ordered[index + 1]
  const href = tagHref(chapter.tag)
  const nodes = tutorialChapterDom[chapter.id] ?? []
  return {
    title: `${chapter.id}. ${chapter.title}`,
    description: chapter.summary,
    toc: chapterSections(nodes),
    view: h => {
      const previousChapter =
        index === 0 ? { id: 'short', title: 'crease in one page' } : previous
      return h.div.class('mx-auto flex max-w-4xl flex-col gap-12').children(
        h.header.children(
          h.div
            .class('mb-4 flex flex-wrap items-center gap-2')
            .attrs({ 'aria-label': 'Breadcrumb' })
            .children(
              h.a
                .class(
                  'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground text-sm leading-5',
                )
                .attr('href', '/docs/getting-started')
                .children('Docs'),
              h.span
                .class('text-sm leading-5 text-muted-foreground')
                .attr('aria-hidden', 'true')
                .children('/'),
              h.a
                .class(
                  'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground text-sm leading-5',
                )
                .attr('href', '/docs/tutorial')
                .children('Tutorial'),
              h.span
                .class('text-sm leading-5 text-muted-foreground')
                .attr('aria-hidden', 'true')
                .children('/'),
              h.span
                .class('text-sm leading-5 text-foreground')
                .children(`Chapter ${chapter.id}`),
            ),
        ),
        h.div
          .class('bg-background px-4 pb-32')
          .children(
            h.article
              .class('mx-auto max-w-[800px]')
              .children(
                nodes.flatMap((node, offset) => [
                  tutorialContentNode(h, chapter.id, node),
                  offset === 0 && href !== undefined
                    ? h.p
                        .class('text-sm text-muted-foreground')
                        .children(
                          'Tagged files, screenshots and historical lint results are from the original walkthrough. ',
                          h.a
                            .class('docs-inline-link')
                            .attr('href', href)
                            .children('View the original chapter source'),
                        )
                    : undefined,
                ]),
              ),
          ),
        h.nav
          .class(
            'mt-10 flex items-center justify-between gap-4 border-t border-border pt-6',
          )
          .attrs({ 'aria-label': 'Chapter navigation' })
          .children(
            previousChapter === undefined
              ? undefined
              : h.a
                  .class(
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground text-sm leading-5',
                  )
                  .attr('href', chapterPath(previousChapter.id))
                  .children(`← ${previousChapter.title}`),
            next === undefined
              ? undefined
              : h.a
                  .class(
                    'text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground text-sm leading-5',
                  )
                  .attr('href', chapterPath(next.id))
                  .children(`${next.title} →`),
          ),
      )
    },
  }
}
const entries: Record<string, DocsGuide> = { '/docs/tutorial': index }
for (const chapter of ordered) {
  const guide = chapterGuide(chapter.id)
  if (guide !== undefined) entries[chapterPath(chapter.id)] = guide
}
export const tutorialGuides: Readonly<Record<string, DocsGuide>> = entries

import { UiSchema, type View } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { Badge, Button, MoreMenu, OverflowList } from '#components'
import { docsRenderer } from '../routes'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'
import './overflow-list.css'

type Item = Readonly<
  | { kind: 'button'; label: string; variant?: 'primary' | 'destructive' }
  | {
      kind: 'badge'
      label: string
      tone: 'info' | 'success' | 'warning' | 'neutral' | 'error'
    }
>
type Fixture = Readonly<{
  items: ReadonlyArray<Item>
  gap: 1 | 2
  maxVisibleItems?: number
  maxRows?: number
  collapseFrom?: 'start'
  container: 'frame' | 'center' | 'card'
  width: number
  minWidth?: number
  indicator: 'moreButton' | 'moreMenu' | 'badge'
}>
const tagNames = [
  'Foldkit',
  'TypeScript',
  'StyleX',
  'Storybook',
  'Vitest',
  'Playwright',
  'ESLint',
  'Prettier',
  'Vite',
  'pnpm',
] as const
const fixtures = {
  basic: {
    items: [
      { kind: 'button', label: 'Edit' },
      { kind: 'button', label: 'Duplicate' },
      { kind: 'button', label: 'Share' },
      { kind: 'button', label: 'Archive' },
      { kind: 'button', label: 'Delete' },
    ],
    gap: 2,
    container: 'frame',
    width: 400,
    indicator: 'moreButton',
  },
  capped: {
    items: [
      { kind: 'button', label: 'Save' },
      { kind: 'button', label: 'Edit' },
      { kind: 'button', label: 'Duplicate' },
      { kind: 'button', label: 'Share' },
      { kind: 'button', label: 'Archive' },
      { kind: 'button', label: 'Delete' },
    ],
    gap: 2,
    maxVisibleItems: 3,
    container: 'center',
    width: 420,
    indicator: 'moreMenu',
  },
  start: {
    items: [
      { kind: 'button', label: 'Step 1' },
      { kind: 'button', label: 'Step 2' },
      { kind: 'button', label: 'Step 3' },
      { kind: 'button', label: 'Step 4' },
      { kind: 'button', label: 'Step 5' },
    ],
    gap: 2,
    collapseFrom: 'start',
    container: 'center',
    width: 300,
    indicator: 'moreButton',
  },
  multirow: {
    items: tagNames.map(label => ({
      kind: 'badge' as const,
      label,
      tone: 'info' as const,
    })),
    gap: 1,
    maxRows: 2,
    container: 'card',
    width: 260,
    minWidth: 120,
    indicator: 'badge',
  },
  badges: {
    items: [
      { kind: 'badge', label: 'Foldkit', tone: 'info' },
      { kind: 'badge', label: 'TypeScript', tone: 'success' },
      { kind: 'badge', label: 'StyleX', tone: 'warning' },
      { kind: 'badge', label: 'Storybook', tone: 'neutral' },
      { kind: 'badge', label: 'Vitest', tone: 'error' },
    ],
    gap: 1,
    container: 'card',
    width: 300,
    minWidth: 80,
    indicator: 'badge',
  },
  dropdown: {
    items: [
      { kind: 'button', label: 'Save', variant: 'primary' },
      { kind: 'button', label: 'Edit' },
      { kind: 'button', label: 'Duplicate' },
      { kind: 'button', label: 'Share' },
      { kind: 'button', label: 'Archive' },
      { kind: 'button', label: 'Delete', variant: 'destructive' },
    ],
    gap: 2,
    container: 'card',
    width: 350,
    minWidth: 100,
    indicator: 'moreMenu',
  },
} as const satisfies Record<string, Fixture>
const badgeVariant = (
  tone: 'info' | 'success' | 'warning' | 'neutral' | 'error',
) =>
  tone === 'info'
    ? ('default' as const)
    : tone === 'success'
      ? ('secondary' as const)
      : tone === 'warning'
        ? ('outline' as const)
        : tone === 'neutral'
          ? ('ghost' as const)
          : ('destructive' as const)
const itemView = <Msg>(
  h: Html.H<Msg>,
  item: Item,
  onPick?: (label: string) => Msg,
): View.Content<Msg> =>
  (item.kind === 'badge'
    ? Badge(h, { variant: badgeVariant(item.tone) }).children(item.label)
    : Button(h, {
        variant:
          item.variant === 'primary'
            ? 'default'
            : item.variant === 'destructive'
              ? 'destructive'
              : 'secondary',
        size: 'sm',
        ...(onPick === undefined ? {} : { onPress: onPick(item.label) }),
      }).children(item.label)) as unknown as View.Content<Msg>

type Actions<Msg> = Readonly<{
  open: boolean
  onOpen: Msg
  onClose: Msg
  onPick: (label: string) => Msg
}>

const renderFixture = <Msg>(
  h: Html.H<Msg>,
  fixture: Fixture,
  key: string,
  actions?: Actions<NoInfer<Msg>>,
) => {
  const list = OverflowList(h, {
    key,
    props: {
      gap: fixture.gap,
      ...(fixture.maxVisibleItems === undefined
        ? {}
        : { maxVisibleItems: fixture.maxVisibleItems }),
      ...(fixture.maxRows === undefined ? {} : { maxRows: fixture.maxRows }),
      ...(fixture.collapseFrom === undefined
        ? {}
        : { collapseFrom: fixture.collapseFrom }),
    },
    items: fixture.items.map((item, index) => ({
      key: `${index}-${item.label}`,
      content: itemView(h, item, actions?.onPick),
    })),
    ...(actions === undefined
      ? {}
      : {
          onEmit: {
            OverflowChanged: ({
              hiddenIndices,
            }: {
              hiddenIndices: readonly number[]
            }) =>
              actions.open && hiddenIndices.length === 0
                ? actions.onClose
                : undefined,
          },
        }),
    overflowRenderer: overflowItems => {
      const count = `+${overflowItems.length}`
      if (actions !== undefined)
        return MoreMenu(h, {
          key: 'more-actions',
          label: 'More actions',
          size: 'sm',
          icon: count,
          props: { open: actions.open },
          items: overflowItems.flatMap(({ index }) => {
            const item = fixture.items[index]
            return item?.kind === 'button'
              ? [
                  {
                    value: item.label,
                    label: item.label,
                    variant:
                      item.variant === 'destructive'
                        ? ('destructive' as const)
                        : ('default' as const),
                  },
                ]
              : []
          }),
          onEmit: {
            RequestedOpen: () => actions.onOpen,
            RequestedClose: () => actions.onClose,
            Picked: ({ value }) => actions.onPick(value),
            Highlighted: () => undefined,
            RequestedQuery: () => undefined,
            Settled: () => undefined,
          },
        })
      if (fixture.indicator === 'badge')
        return Badge(h, { variant: 'ghost', children: [count] })
      return Button(h, { variant: 'ghost', size: 'sm' }).children(
        `${count} more`,
      )
    },
  })
  const width = `${fixture.width}px`
  if (fixture.container === 'frame')
    return h.div
      .class('overflow-docs-frame')
      .style({ maxWidth: width })
      .children(list)
  if (fixture.container === 'center')
    return h.div
      .class('overflow-docs-center')
      .style({ width })
      .children(h.div.class('overflow-docs-card').children(list))
  return h.div
    .class('overflow-docs-card', 'overflow-docs-resizable')
    .style({ width, minWidth: `${fixture.minWidth ?? 80}px` })
    .children(list)
}

const Message = UiSchema.TaggedEnum({
  Opened: {},
  Closed: {},
  Picked: { label: Schema.String },
})

const OverflowActions = Html.component({
  name: 'DocsOverflowActions',
  props: Schema.Struct({ fixture: Schema.Literals(['capped', 'dropdown']) }),
  model: Schema.Struct({
    open: Schema.Boolean,
    picked: Schema.NullOr(Schema.String),
  }),
  message: Message,
}).make({
  init: () => ({ open: false, picked: null }),
  update: {
    Opened: $ => $.evolve({ open: true }),
    Closed: $ => $.evolve({ open: false }),
    Picked: ($, { label }) => $.evolve({ open: false, picked: label }),
  },
  view: (h, model) =>
    h.div.class('grid w-full justify-items-center').children(
      renderFixture(h, fixtures[h.props.fixture], 'actions', {
        open: model.open,
        onOpen: Message.Opened(),
        onClose: Message.Closed(),
        onPick: label => Message.Picked({ label }),
      }),
      h.p
        .class(
          'text-sm text-muted-foreground',
          model.picked === null ? undefined : 'mt-2',
        )
        .attr('role', 'status')
        .children(
          model.picked === null ? undefined : `Last action: ${model.picked}`,
        ),
    ),
})

const example =
  (fixture: Fixture): DocsExampleImplementation['view'] =>
  (h, { idPrefix }) =>
    renderFixture(h, fixture, idPrefix)

const actionExample =
  (fixture: 'capped' | 'dropdown'): DocsExampleImplementation['view'] =>
  (h, { idPrefix }) =>
    OverflowActions(h, { key: idPrefix, props: { fixture } })
const source = exampleApplicationSource({
  imports: `import { OverflowList } from '@/ui/effect/ui'
import './overflow-list.css'`,
  body: `OverflowList(h, {
  key: 'actions',
  props: { gap: 2 },
  items,
  overflowRenderer: overflowItems => Button(h, { variant: 'ghost', size: 'sm' }).children(\`+\${overflowItems.length} more\`),
})`,
})
const renderer = docsRenderer(import.meta.env.MODE)
const actionSource = (fixture: Fixture) =>
  exampleApplicationSource({
    imports: `import { UiSchema } from '@effect/ui'
import { Button, MoreMenu, OverflowList } from '@/ui/effect/${renderer === 'tailwind' ? 'ui' : renderer}'`,
    mainClassName: false,
    state: {
      declarations: `const actions: ReadonlyArray<{
  label: string
  variant: 'default' | 'secondary' | 'destructive'
}> = ${JSON.stringify(
        fixture.items.flatMap(item =>
          item.kind === 'button'
            ? [
                {
                  label: item.label,
                  variant:
                    item.variant === 'primary'
                      ? 'default'
                      : (item.variant ?? 'secondary'),
                },
              ]
            : [],
        ),
        null,
        2,
      )}

const Message = UiSchema.TaggedEnum({
  Opened: {},
  Closed: {},
  Picked: { label: Schema.String },
})`,
      model:
        'Schema.Struct({ open: Schema.Boolean, picked: Schema.NullOr(Schema.String) })',
      message: 'Message',
      init: '() => ({ open: false, picked: null })',
      update: `{
    Opened: $ => $.evolve({ open: true }),
    Closed: $ => $.evolve({ open: false }),
    Picked: ($, { label }) => $.evolve({ open: false, picked: label }),
  }`,
    },
    body: `h.div.style({ width: '100%', maxWidth: '36rem', marginInline: 'auto' }).children(
    h.div.style({ width: '${fixture.width}px', maxWidth: '100%',${fixture.container === 'card' ? " resize: 'horizontal', overflow: 'hidden'," : ''} }).children(
      OverflowList(h, {
        key: 'actions',
        props: { gap: 2${fixture.maxVisibleItems === undefined ? '' : `, maxVisibleItems: ${fixture.maxVisibleItems}`} },
        items: actions.map(({ label, variant }) => ({
          key: label,
          content: Button(h, { variant, size: 'sm', onPress: Message.Picked({ label }) }).children(label),
        })),
        onEmit: {
          OverflowChanged: ({ hiddenIndices }) =>
            model.open && hiddenIndices.length === 0 ? Message.Closed() : undefined,
        },
        overflowRenderer: hidden => MoreMenu(h, {
          key: 'more-actions',
          label: 'More actions',
          size: 'sm',
          icon: \`+\${hidden.length}\`,
          props: { open: model.open },
          items: hidden.flatMap(({ index }) => {
            const action = actions.at(index)
            return action === undefined ? [] : [{
              value: action.label,
              label: action.label,
              variant: action.variant === 'destructive' ? 'destructive' as const : 'default' as const,
            }]
          }),
          onEmit: {
            RequestedOpen: () => Message.Opened(),
            RequestedClose: () => Message.Closed(),
            Picked: ({ value }) => Message.Picked({ label: value }),
            Highlighted: () => undefined,
            RequestedQuery: () => undefined,
            Settled: () => undefined,
          },
        }),
      }),
    ),
    h.p.attr('role', 'status').children(model.picked === null ? '' : \`Last action: \${model.picked}\`),
  )`,
  })

export const componentDocs = defineComponentDocs({
  usage: `import { OverflowList } from '@/ui/effect/ui'\n\nOverflowList(h, { key: 'items', props: { gap: 2 }, items, overflowRenderer })`,
  examples: [
    { title: 'OverflowList', view: example(fixtures.basic), source },
    {
      title: 'OverflowList — Capped Toolbar',
      view: actionExample('capped'),
      source: actionSource(fixtures.capped),
    },
    {
      title: 'OverflowList — Collapse From Start',
      view: example(fixtures.start),
      source,
    },
    {
      title: 'OverflowList — Multi-row Tags',
      view: example(fixtures.multirow),
      source,
    },
    {
      title: 'OverflowList — Badge Tags',
      view: example(fixtures.badges),
      source,
    },
    {
      title: 'OverflowList — Dropdown Actions',
      view: actionExample('dropdown'),
      source: actionSource(fixtures.dropdown),
    },
  ],
})

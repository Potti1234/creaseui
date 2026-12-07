import { UiSchema, type View } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import {
  Button,
  ButtonGroup,
  DropdownMenu,
  Icon,
  Input,
  InputGroup,
  Popover,
  Select,
  Textarea,
} from '#components'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'

const Message = UiSchema.TaggedEnum({
  ChangedValue: { field: Schema.String, value: Schema.String },
  SetMenuOpen: { open: Schema.Boolean },
  SetSubmenuOpen: { open: Schema.Boolean },
  PickedMenuItem: { value: Schema.String },
  ToggledVoice: {},
})
type Message = typeof Message.Type

const currencies = [
  { value: '$', label: '$ US Dollar' },
  { value: '€', label: '€ Euro' },
  { value: '£', label: '£ British Pound' },
]

const conversationActions = [
  { value: 'mute', label: 'Mute Conversation', icon: 'volume-off' },
  { value: 'mark-read', label: 'Mark as Read', icon: 'check' },
  { value: 'report', label: 'Report Conversation', icon: 'triangle-alert' },
  { value: 'block', label: 'Block User', icon: 'user-round-x' },
  { value: 'share', label: 'Share Conversation', icon: 'share' },
  { value: 'delete', label: 'Delete Conversation', icon: 'trash' },
] as const

const messageActions = [
  {
    value: 'mark-read',
    label: 'Mark as Read',
    rtlLabel: 'وضع علامة كمقروء',
    icon: 'mail-check',
  },
  { value: 'archive', label: 'Archive', rtlLabel: 'أرشفة', icon: 'archive' },
  { value: 'snooze', label: 'Snooze', rtlLabel: 'تأجيل', icon: 'clock' },
  {
    value: 'add-calendar',
    label: 'Add to Calendar',
    rtlLabel: 'إضافة إلى التقويم',
    icon: 'calendar-plus',
  },
  {
    value: 'add-list',
    label: 'Add to List',
    rtlLabel: 'إضافة إلى القائمة',
    icon: 'list-filter',
  },
  {
    value: 'label-as',
    label: 'Label As...',
    rtlLabel: 'تصنيف كـ...',
    icon: 'tag',
  },
  { value: 'trash', label: 'Trash', rtlLabel: 'سلة المهملات', icon: 'trash-2' },
] as const

const messageLabels = [
  { value: 'personal', label: 'Personal', rtlLabel: 'شخصي' },
  { value: 'work', label: 'Work', rtlLabel: 'عمل' },
  { value: 'other', label: 'Other', rtlLabel: 'آخر' },
] as const

type Node =
  | {
      t: 'button'
      label?: string
      icon?: Parameters<typeof Icon>[1]['name']
      variant?: 'outline' | 'secondary'
      size?: 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg'
      aria?: string
    }
  | { t: 'group'; children: readonly Node[]; hideOnMobile?: boolean }
  | { t: 'separator' }
  | { t: 'input'; field: 'query' | 'amount'; placeholder: string }
  | { t: 'inputGroup' }
  | { t: 'select' }
  | { t: 'dropdown' }
  | { t: 'popover' }
const ButtonGroupDemo = Html.component({
  name: 'DocsButtonGroupDemo',
  props: Schema.Struct({ kind: Schema.String, idPrefix: Schema.String }),
  model: Schema.Struct({
    values: Schema.Record(Schema.String, Schema.String),
    menuOpen: Schema.Boolean,
    submenuOpen: Schema.Boolean,
    label: Schema.NullOr(Schema.String),
    voiceEnabled: Schema.Boolean,
  }),
  message: Message,
}).make({
  init: () => ({
    values: {},
    menuOpen: false,
    submenuOpen: false,
    label: null,
    voiceEnabled: false,
  }),
  update: {
    ChangedValue: ($, { field, value }) =>
      $.evolve({ values: values => ({ ...values, [field]: value }) }),
    ToggledVoice: $ => $.evolve({ voiceEnabled: !$.model.voiceEnabled }),
    SetMenuOpen: ($, { open }) =>
      open === $.model.menuOpen
        ? $.model
        : $.evolve({ menuOpen: open, submenuOpen: false }),
    SetSubmenuOpen: ($, { open }) =>
      open === $.model.submenuOpen ? $.model : $.evolve({ submenuOpen: open }),
    PickedMenuItem: ($, { value }) =>
      value !== $.model.label &&
      messageLabels.some(label => label.value === value)
        ? $.evolve({ label: value })
        : $.model,
  },
  view: (h, model) => {
    const kind = h.props.kind
    const prefix = h.props.idPrefix
    const rtl = kind === 'rtl'
    const button = ({
      label,
      icon,
      size,
      aria,
      variant = 'outline',
    }: Extract<Node, { t: 'button' }>) =>
      Button(h, {
        variant,
        size: size ?? 'default',
        element: h.button.attr('aria-label', aria),
      }).children(
        icon === undefined
          ? undefined
          : Icon(h, {
              name: icon,
              size: 'sm',
              ...(rtl && icon.includes('arrow') ? { rotation: 180 } : {}),
            }),
        label,
      )
    const textInput = ({ field, placeholder }: Extract<Node, { t: 'input' }>) =>
      Input(h, {
        id: `${prefix}-${field}`,
        element: h.input.attrs({
          placeholder,
          'aria-label': field === 'amount' ? 'Amount' : 'Search',
          inputmode: field === 'amount' ? 'decimal' : undefined,
        }),
        props: { value: model.values[field] ?? '' },
        onUpdate: ({ value }) => Message.ChangedValue({ field, value }),
      })
    const conversation = kind === 'dropdown'
    const actions = (conversation ? conversationActions : messageActions).map(
      ({ value, icon, label, ...translation }) => ({
        value,
        icon,
        label: rtl && 'rtlLabel' in translation ? translation.rtlLabel : label,
      }),
    )
    const menuLabel = conversation
      ? 'Options'
      : rtl
        ? 'مزيد من الخيارات'
        : 'More Options'
    const direction = rtl ? 'rtl' : 'ltr'
    const dropdown = () =>
      DropdownMenu(h, {
        key: 'actions',
        label: menuLabel,
        direction,
        trigger: Button(h, {
          variant: 'outline',
          size: conversation ? 'default' : 'icon',
          className: conversation ? 'px-3!' : '',
          element: h.button.attr('aria-label', menuLabel),
        }).children(
          Icon(h, {
            name: conversation ? 'chevron-down' : 'ellipsis',
            size: 'sm',
          }),
        ),
        props: {
          open: model.menuOpen,
          align: 'end',
          sideOffset: 4,
          items: actions,
        },
        decorateItem: ({ value }) => {
          const action = actions.find(item => item.value === value)
          const icon =
            action === undefined
              ? undefined
              : Icon(h, { name: action.icon, size: 'sm' })
          if (value === 'label-as') {
            return {
              kind: 'submenu',
              render: (item, parentMenu) =>
                DropdownMenu(h, {
                  key: 'labels',
                  direction,
                  label: item.label,
                  parentMenu,
                  submenuTrigger: h.div.children(
                    icon,
                    h.span.class('flex-1').children(item.label),
                    Icon(h, {
                      name: rtl ? 'chevron-left' : 'chevron-right',
                      size: 'sm',
                    }),
                  ),
                  props: {
                    open: model.submenuOpen,
                    parentItem: item.value,
                    items: messageLabels.map(({ value, label, rtlLabel }) => ({
                      value,
                      label: rtl ? rtlLabel : label,
                    })),
                  },
                  decorateItem: () => ({
                    kind: 'radio',
                    inset: true,
                    selectedValue: model.label,
                    closeOnClick: true,
                  }),
                  onEmit: event => {
                    if (event._tag === 'Picked')
                      return Message.PickedMenuItem({ value: event.value })
                    if (
                      event._tag === 'RequestedOpen' ||
                      event._tag === 'RequestedClose'
                    )
                      return Message.SetSubmenuOpen({
                        open: event._tag === 'RequestedOpen',
                      })
                    return undefined
                  },
                }),
            }
          }
          const destructive = value === 'delete' || value === 'trash'
          return {
            ...(icon === undefined ? {} : { icon }),
            ...(destructive ? { tone: 'destructive' as const } : {}),
            separatorBefore: destructive || value === 'snooze',
          }
        },
        onEmit: event => {
          if (event._tag === 'Picked')
            return Message.PickedMenuItem({ value: event.value })
          if (event._tag === 'RequestedOpen' || event._tag === 'RequestedClose')
            return Message.SetMenuOpen({ open: event._tag === 'RequestedOpen' })
          return undefined
        },
      })
    const popover = () =>
      Popover(h, {
        key: 'copilot-task',
        ariaLabel: 'Start a new task with Copilot',
        trigger: Button(h, {
          variant: 'outline',
          size: 'icon',
          element: h.button.attr('aria-label', 'Open Popover'),
        }).children(Icon(h, { name: 'chevron-down', size: 'sm' })),
        props: { align: 'end' },
        className: 'w-72',
        content: h.div.class('grid gap-3 text-sm').children(
          h.div
            .class('grid gap-1')
            .children(
              h.p
                .class('font-medium')
                .children('Start a new task with Copilot'),
              h.p
                .class('text-muted-foreground')
                .children('Describe your task in natural language.'),
            ),
          Textarea(h, {
            id: `${prefix}-task`,
            resize: 'none',
            value: model.values['task'] ?? '',
            onInput: value => Message.ChangedValue({ field: 'task', value }),
            element: h.textarea.attrs({
              placeholder: 'I need to...',
              'aria-label': 'Task',
            }),
          }),
          h.p
            .class('text-xs text-muted-foreground')
            .children('Copilot will open a pull request for review.'),
        ),
      })
    const render = (node: Node): View.Content<Message> | null => {
      if (node.t === 'button') return button(node)
      if (node.t === 'separator') return null
      if (node.t === 'input') return textInput(node)
      if (node.t === 'select')
        return Select(h, {
          ariaLabel: 'Currency',
          className: 'font-mono!',
          props: { items: currencies, value: model.values['currency'] ?? '$' },
          onEmit: event =>
            event._tag === 'Picked' && typeof event.value === 'string'
              ? Message.ChangedValue({ field: 'currency', value: event.value })
              : undefined,
        })
      if (node.t === 'dropdown') return dropdown()
      if (node.t === 'popover') return popover()
      if (node.t === 'inputGroup') {
        const voice = kind === 'inputGroup'
        return InputGroup(h, {
          label: 'Message',
          className: 'h-9! min-w-0 w-60',
          ...(voice ? { radius: 'full' as const } : {}),
          control: parts =>
            parts.input(
              h.input
                .attrs({
                  id: `${prefix}-message`,
                  placeholder: model.voiceEnabled
                    ? 'Record and send audio...'
                    : 'Send a message...',
                  'aria-label': 'Message',
                  disabled: model.voiceEnabled ? '' : undefined,
                })
                .value(model.values['message'] ?? '')
                .on('input', ({ value }) =>
                  Message.ChangedValue({ field: 'message', value }),
                ),
            ),
          ...(voice
            ? {
                addOns: {
                  'inline-end': Button(h, {
                    variant: 'ghost',
                    size: 'icon-xs',
                    className: 'rounded-full aria-pressed:bg-accent',
                    element: h.button.attrs({
                      'aria-label': 'Voice Mode',
                      'aria-pressed': model.voiceEnabled ? 'true' : 'false',
                    }),
                    onPress: Message.ToggledVoice(),
                  }).children(Icon(h, { name: 'audio-lines', size: '2xs' })),
                },
              }
            : {}),
        })
      }
      return ButtonGroup(h, {
        ...(node.hideOnMobile === true
          ? { className: 'hidden! sm:flex!' }
          : {}),
        children: node.children.map(render),
      })
    }
    const group = (nodes: readonly Node[], orientation?: 'vertical') =>
      ButtonGroup(h, {
        ...(orientation === undefined ? {} : { orientation }),
        ariaLabel: kind,
        children: groupParts =>
          nodes.map(node =>
            node.t === 'separator' ? groupParts.separator() : render(node),
          ),
      })
    if (kind === 'demo' || kind === 'rtl') {
      const archive = rtl ? 'أرشفة' : 'Archive'
      const report = rtl ? 'تقرير' : 'Report'
      const snooze = rtl ? 'تأجيل' : 'Snooze'
      return h.div.attrs({ dir: rtl ? 'rtl' : undefined }).children(
        group([
          {
            t: 'group',
            hideOnMobile: rtl,
            children: [
              {
                t: 'button',
                icon: 'arrow-left',
                size: 'icon',
                aria: rtl ? 'العودة' : 'Go Back',
              },
            ],
          },
          {
            t: 'group',
            children: [
              { t: 'button', label: archive },
              { t: 'button', label: report },
            ],
          },
          {
            t: 'group',
            children: [{ t: 'button', label: snooze }, { t: 'dropdown' }],
          },
        ]),
      )
    }
    if (kind === 'orientation')
      return group(
        [
          { t: 'button', icon: 'plus', size: 'icon', aria: 'Add' },
          { t: 'button', icon: 'minus', size: 'icon', aria: 'Remove' },
        ],
        'vertical',
      )
    if (kind === 'size')
      return h.div.class('flex flex-col items-start gap-8').children(
        (['sm', undefined, 'lg'] as const).map(size =>
          group([
            {
              t: 'button',
              label:
                size === 'sm' ? 'Small' : size === 'lg' ? 'Large' : 'Default',
              ...(size === undefined ? {} : { size }),
            },
            {
              t: 'button',
              label: 'Button',
              ...(size === undefined ? {} : { size }),
            },
            {
              t: 'button',
              label: 'Group',
              ...(size === undefined ? {} : { size }),
            },
            {
              t: 'button',
              icon: 'plus',
              aria: 'Add',
              size:
                size === 'sm' ? 'icon-sm' : size === 'lg' ? 'icon-lg' : 'icon',
            },
          ]),
        ),
      )
    if (kind === 'nested' || kind === 'inputGroup')
      return h.div
        .class(kind === 'inputGroup' ? '[--radius:9999rem]' : undefined)
        .children(
          group([
            {
              t: 'group',
              children: [
                { t: 'button', icon: 'plus', size: 'icon', aria: 'Add' },
              ],
            },
            { t: 'group', children: [{ t: 'inputGroup' }] },
          ]),
        )
    if (kind === 'separator')
      return group([
        { t: 'button', label: 'Copy', size: 'sm', variant: 'secondary' },
        { t: 'separator' },
        { t: 'button', label: 'Paste', size: 'sm', variant: 'secondary' },
      ])
    if (kind === 'split')
      return group([
        { t: 'button', label: 'Button', variant: 'secondary' },
        { t: 'separator' },
        {
          t: 'button',
          icon: 'plus',
          size: 'icon',
          aria: 'Add',
          variant: 'secondary',
        },
      ])
    if (kind === 'input')
      return group([
        { t: 'input', field: 'query', placeholder: 'Search...' },
        { t: 'button', icon: 'search', aria: 'Search' },
      ])
    if (kind === 'dropdown')
      return group([{ t: 'button', label: 'Follow' }, { t: 'dropdown' }])
    if (kind === 'select')
      return group([
        {
          t: 'group',
          children: [
            { t: 'select' },
            { t: 'input', field: 'amount', placeholder: '10.00' },
          ],
        },
        {
          t: 'group',
          children: [
            { t: 'button', icon: 'arrow-right', size: 'icon', aria: 'Send' },
          ],
        },
      ])
    return group([
      { t: 'button', label: 'Copilot', icon: 'bot' },
      { t: 'popover' },
    ])
  },
})
const view =
  (kind: string): DocsExampleImplementation['view'] =>
  (h: Html.H<DocsMessage>, context) =>
    ButtonGroupDemo(h, {
      key: `${context.idPrefix}-${kind}`,
      props: { kind, idPrefix: context.idPrefix },
    }) as never
const source = exampleApplicationSource({
  imports: `import { Button, ButtonGroup, Icon, Input } from '@/ui/effect/ui'`,
  body: `ButtonGroup(h, {
  ariaLabel: 'Actions',
  children: [
    Button(h, { variant: 'outline' }).children('Archive'),
    Button(h, { variant: 'outline' }).children('Report'),
  ],
})`,
})

const dropdownSource = exampleApplicationSource({
  imports: `import { UiSchema } from 'effect/ui'
import { Button, ButtonGroup, DropdownMenu, Icon } from '@/ui/effect/ui'`,
  state: {
    declarations: `const items = ${JSON.stringify(conversationActions, null, 2)} as const
const Message = UiSchema.TaggedEnum({ SetOpen: { open: Schema.Boolean } })`,
    model: 'Schema.Struct({ open: Schema.Boolean })',
    message: 'Message',
    init: '() => ({ open: false })',
    update: '{ SetOpen: ($, { open }) => $.evolve({ open }) }',
  },
  body: `ButtonGroup(h, {
  ariaLabel: 'Conversation actions',
  children: [
    Button(h, { variant: 'outline' }).children('Follow'),
    DropdownMenu(h, {
      key: 'actions',
      label: 'Options',
      trigger: Button(h, {
        variant: 'outline',
        className: 'px-3!',
        element: h.button.attr('aria-label', 'Options'),
      }).children(Icon(h, { name: 'chevron-down', size: 'sm' })),
      props: { open: model.open, align: 'end', sideOffset: 4, items },
      decorateItem: ({ value }) => {
        const action = items.find(item => item.value === value)
        return {
          ...(action === undefined ? {} : { icon: Icon(h, { name: action.icon, size: 'sm' }) }),
          ...(value === 'delete' ? { tone: 'destructive', separatorBefore: true } : {}),
        }
      },
      onEmit: event => {
        if (event._tag === 'RequestedOpen') return Message.SetOpen({ open: true })
        if (event._tag === 'RequestedClose')
          return Message.SetOpen({ open: false })
      },
    }),
  ],
})`,
})

const popoverSource = exampleApplicationSource({
  imports: `import { UiSchema } from 'effect/ui'
import { Button, ButtonGroup, Icon, Popover, Textarea } from '@/ui/effect/ui'`,
  state: {
    declarations: `const Message = UiSchema.TaggedEnum({ ChangedTask: { value: Schema.String } })`,
    model: 'Schema.Struct({ task: Schema.String })',
    message: 'Message',
    init: `() => ({ task: '' })`,
    update: '{ ChangedTask: ($, { value }) => $.evolve({ task: value }) }',
  },
  body: `ButtonGroup(h, {
  ariaLabel: 'Copilot',
  children: [
    Button(h, { variant: 'outline' }).children(Icon(h, { name: 'bot', size: 'sm' }), 'Copilot'),
    Popover(h, {
      key: 'copilot-task',
      ariaLabel: 'Start a new task with Copilot',
      trigger: Button(h, {
        variant: 'outline',
        size: 'icon',
        element: h.button.attr('aria-label', 'Open Popover'),
      }).children(Icon(h, { name: 'chevron-down', size: 'sm' })),
      props: { align: 'end' },
      className: 'w-72',
      content: h.div.class('grid gap-3 text-sm').children(
        h.div.class('grid gap-1').children(
          h.p.class('font-medium').children('Start a new task with Copilot'),
          h.p.class('text-muted-foreground').children('Describe your task in natural language.'),
        ),
        Textarea(h, {
          id: 'task',
          resize: 'none',
          value: model.task,
          onInput: value => Message.ChangedTask({ value }),
          element: h.textarea.attrs({ placeholder: 'I need to...', 'aria-label': 'Task' }),
        }),
        h.p.class('text-xs text-muted-foreground').children('Copilot will open a pull request for review.'),
      ),
    }),
  ],
})`,
})

const selectSource = `import { UiSchema } from 'effect/ui'
import { BrowserHost, Html } from 'effect/ui/html'
import { Effect, Layer, Schema } from 'effect'
import { Button, ButtonGroup, Icon, Input, Select } from '@/ui/effect/ui'

const currencies = [
  { value: '$', label: '$ US Dollar' },
  { value: '€', label: '€ Euro' },
  { value: '£', label: '£ British Pound' },
]
const Message = UiSchema.TaggedEnum({
  PickedCurrency: { value: Schema.String },
  ChangedAmount: { value: Schema.String },
})

const App = Html.component({
  name: 'CurrencyButtonGroup',
  model: Schema.Struct({ currency: Schema.String, amount: Schema.String }),
  message: Message,
}).make({
  init: () => ({ currency: '$', amount: '' }),
  update: {
    PickedCurrency: ($, { value }) => $.evolve({ currency: value }),
    ChangedAmount: ($, { value }) => $.evolve({ amount: value }),
  },
  view: (h, model) =>
    ButtonGroup(h, {
      ariaLabel: 'Send money',
      children: [
        ButtonGroup(h, {
          children: [
            Select(h, {
              ariaLabel: 'Currency',
              className: 'font-mono!',
              props: { items: currencies, value: model.currency },
              onEmit: event =>
                event._tag === 'Picked' && typeof event.value === 'string'
                  ? Message.PickedCurrency({ value: event.value })
                  : undefined,
            }),
            Input(h, {
              id: 'amount',
              element: h.input.attrs({
                placeholder: '10.00',
                'aria-label': 'Amount',
                inputmode: 'decimal',
              }),
              props: { value: model.amount },
              onUpdate: ({ value }) => Message.ChangedAmount({ value }),
            }),
          ],
        }),
        ButtonGroup(h, {
          children: [
            Button(h, {
              variant: 'outline',
              size: 'icon',
              element: h.button.attr('aria-label', 'Send'),
            }).children(Icon(h, { name: 'arrow-right', size: 'sm' })),
          ],
        }),
      ],
    }),
})

const root = document.getElementById('root')
if (root === null) throw new Error('Missing root')
Layer.launch(BrowserHost.mount(App, {}, root)).pipe(Effect.runFork)`

export const componentDocs = defineComponentDocs({
  usage: `import { ButtonGroup } from '@/ui/effect/ui'\n\nButtonGroup(h, { ariaLabel, children })`,
  examples: [
    { title: 'Demo', view: view('demo'), source },
    { title: 'Orientation', view: view('orientation'), source },
    { title: 'Size', view: view('size'), source },
    { title: 'Nested', view: view('nested'), source },
    { title: 'Separator', view: view('separator'), source },
    { title: 'Split', view: view('split'), source },
    { title: 'Input', view: view('input'), source },
    { title: 'Input Group', view: view('inputGroup'), source },
    { title: 'Dropdown Menu', view: view('dropdown'), source: dropdownSource },
    { title: 'Select', view: view('select'), source: selectSource },
    { title: 'Popover', view: view('popover'), source: popoverSource },
    { title: 'RTL', view: view('rtl'), source },
  ],
})

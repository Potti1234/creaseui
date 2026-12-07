import { UiSchema, type View } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import {
  Button,
  Checkbox,
  Input,
  Label,
  RadioGroup,
  Separator,
  Sheet,
  SheetSwitcher,
} from '#components'
import type {
  SheetSwitcherLayoutParts,
  SheetSwitcherPane,
} from '../../ui/sheet'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'

const Message = UiSchema.TaggedEnum({
  ChangedSheetOpen: { id: Schema.String, open: Schema.Boolean },
  ChangedSheetValue: { id: Schema.String, value: Schema.String },
  InteractedBehindSheet: {},
})
const SwitcherMessage = UiSchema.TaggedEnum({
  ChangedFrequency: { value: Schema.String },
  ToggledChannel: { id: Schema.String, checked: Schema.Boolean },
})
type SheetSpec = {
  readonly id: string
  readonly side: 'top' | 'right' | 'bottom' | 'left'
  readonly trigger: string
  readonly title: string
  readonly description?: string
  readonly rtl?: boolean
  readonly close?: boolean
  readonly kind?: 'profile' | 'lorem' | 'bottom' | 'directions' | 'keyboard'
  readonly snapPoints?: readonly (number | string)[]
  readonly modal?: boolean
  readonly disablePointerDismissal?: boolean
  readonly panelStyle?: Html.Style
  readonly bodyText?: string
  readonly primaryLabel?: string
}
const SheetDemo = Html.component({
  name: 'DocsSheetDemo',
  props: Schema.Struct({ kind: Schema.String, idPrefix: Schema.String }),
  model: Schema.Struct({
    open: Schema.Record(Schema.String, Schema.Boolean),
    values: Schema.Record(Schema.String, Schema.String),
    backgroundClicks: Schema.Number,
  }),
  message: Message,
}).make({
  init: () => ({ open: {}, values: {}, backgroundClicks: 0 }),
  update: {
    ChangedSheetOpen: ($, { id, open }) =>
      $.evolve({ open: value => ({ ...value, [id]: open }) }),
    ChangedSheetValue: ($, { id, value }) =>
      $.evolve({ values: values => ({ ...values, [id]: value }) }),
    InteractedBehindSheet: $ =>
      $.evolve({ backgroundClicks: value => value + 1 }),
  },
  view: (h, model) => {
    const prefix = h.props.idPrefix
    const lorem = Array.from(
      { length: 10 },
      () =>
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    )
    const inputField = (id: string, label: string, value: string) =>
      h.div.class('grid gap-3').children(
        Label(h, { for: `${prefix}-${id}` }).children(label) as never,
        Input(h, {
          id: `${prefix}-${id}`,
          props: { value: model.values[id] ?? value },
          onUpdate: ({ value: next }) =>
            Message.ChangedSheetValue({ id, value: next }),
        }) as never,
      )
    const content = (spec: SheetSpec) => () => {
      if (spec.bodyText !== undefined)
        return h.p.class('text-sm').children(spec.bodyText)
      if (spec.kind === 'lorem')
        return h.div
          .class(
            'mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col gap-4 overflow-y-auto px-4',
          )
          .children(
            lorem.map(text =>
              h.p.class('text-sm leading-relaxed').children(text),
            ),
          )
      if (spec.kind === 'directions')
        return h.div
          .class('grid flex-1 content-start gap-4 overflow-y-auto px-4')
          .children(
            [
              'Head northeast on Mission St',
              'Turn right onto 3rd St',
              'Continue onto Kearny St',
            ].map((label, index) =>
              h.div
                .class('rounded-lg border p-3')
                .children(
                  h.p.class('text-sm font-medium').children(label),
                  h.p
                    .class('text-xs text-muted-foreground')
                    .children(
                      [
                        'Toward 3rd St',
                        'Pass Yerba Buena Gardens on your left',
                        ' toward Grant Ave',
                      ][index],
                    ),
                ),
            ),
          )
      if (spec.kind === 'keyboard')
        return h.div
          .class('grid flex-1 auto-rows-min gap-4 overflow-y-auto px-4')
          .children(
            inputField('name', 'Name', 'Pedro Duarte'),
            inputField('username', 'Username', '@peduarte'),
            inputField('email', 'Email', 'pedro@example.com'),
            inputField('bio', 'Bio', 'Product designer'),
          )
      if (spec.kind === 'bottom')
        return h.div
          .class('grid flex-1 auto-rows-min gap-4 px-4')
          .children(
            h.p
              .class('text-sm text-muted-foreground')
              .children(
                'Filter saved places by category, distance, and opening hours.',
              ),
            inputField('filter', 'Filter', 'Coffee near Mission'),
          )
      return h.div
        .class('grid flex-1 auto-rows-min gap-6 px-4')
        .children(
          inputField(
            'name',
            spec.rtl === true ? 'الاسم' : 'Name',
            'Pedro Duarte',
          ),
          inputField(
            'username',
            spec.rtl === true ? 'اسم المستخدم' : 'Username',
            '@peduarte',
          ),
        )
    }
    const sheet = (spec: SheetSpec) =>
      Sheet(h, {
        key: `${prefix}-${spec.id}`,
        side: spec.side,
        ...(spec.rtl === true ? { direction: 'rtl' as const } : {}),
        closeLabel: false,
        ...(spec.panelStyle === undefined
          ? {}
          : { panelStyle: spec.panelStyle }),
        props: {
          open: model.open[spec.id] === true,
          ...(spec.kind === 'keyboard' ? { virtualKeyboard: true } : {}),
          ...(spec.snapPoints === undefined
            ? {}
            : { snapPoints: spec.snapPoints }),
          ...(spec.modal === undefined ? {} : { modal: spec.modal }),
          ...(spec.disablePointerDismissal === true
            ? { disablePointerDismissal: true }
            : {}),
        },
        title: spec.title,
        ...(spec.description === undefined
          ? {}
          : { description: spec.description }),
        trigger: Button(h, { variant: 'outline' }).children(spec.trigger),
        content: content(spec),
        footer: parts => [
          spec.close === false
            ? undefined
            : parts
                .close(Button(h, { variant: 'outline' }))
                .children(spec.rtl === true ? 'إغلاق' : 'Cancel'),
          parts
            .close(Button(h, {}))
            .children(
              spec.primaryLabel ??
                (spec.rtl === true ? 'حفظ التغييرات' : 'Save changes'),
            ),
        ],
        onEmit: {
          RequestedOpen: () =>
            Message.ChangedSheetOpen({ id: spec.id, open: true }),
          RequestedClose: () =>
            Message.ChangedSheetOpen({ id: spec.id, open: false }),
          Settled: () => undefined,
          Snapped: () => undefined,
        },
      })
    const baseDescription =
      "Make changes to your profile here. Click save when you're done."
    const basic: SheetSpec = {
      id: 'profile',
      side: 'right',
      trigger: 'Open',
      title: 'Edit profile',
      description: baseDescription,
    }
    const noScrim: SheetSpec = {
      id: 'no-scrim',
      side: 'bottom',
      trigger: 'Show place details',
      title: 'Place details',
      bodyText:
        'Central Park. The page remains visible and interactive behind this sheet.',
      modal: false,
      disablePointerDismissal: true,
      close: false,
      primaryLabel: 'Close details',
    }
    const sides: ReadonlyArray<SheetSpec['side']> = [
      'top',
      'right',
      'bottom',
      'left',
    ]
    const specs: Record<string, readonly SheetSpec[]> = {
      basic: [basic],
      side: sides.map(side => ({
        id: side,
        side,
        trigger: side.charAt(0).toUpperCase() + side.slice(1),
        title: 'Edit profile',
        description: baseDescription,
        kind: 'lorem' as const,
      })),
      noClose: [
        {
          id: 'no-close',
          side: 'right',
          trigger: 'Open Sheet',
          title: 'No Close Button',
          description:
            "This sheet doesn't have a close button in the top-right corner. Click outside to close.",
          close: false,
          kind: 'bottom',
        },
      ],
      rtl: [
        {
          id: 'rtl',
          side: 'left',
          trigger: 'فتح',
          title: 'تعديل الملف الشخصي',
          description:
            'قم بإجراء تغييرات على ملفك الشخصي هنا. انقر حفظ عند الانتهاء.',
          rtl: true,
        },
      ],
      bottom: [
        {
          id: 'bottom',
          side: 'bottom',
          trigger: 'Open sheet',
          title: 'Filter places',
          description:
            'A mobile filter surface that rises from the bottom edge.',
          kind: 'bottom',
        },
      ],
      heights: (
        [
          ['hug', 'Hug fits short, bounded content.', undefined],
          [
            'capped',
            'Capped starts at a comfortable mid-height for lists and filters.',
            'min(65dvh, 36rem)',
          ],
          [
            'tall',
            'Tall reserves most of the viewport for long or changing content.',
            '92dvh',
          ],
        ] as const
      ).map(([height, bodyText, blockSize]) => ({
        id: height,
        side: 'bottom',
        trigger: `Open ${height}`,
        title: `${height.charAt(0).toUpperCase()}${height.slice(1)} height`,
        bodyText,
        ...(blockSize === undefined
          ? {}
          : {
              panelStyle: { blockSize, gridTemplateRows: 'auto auto 1fr auto' },
            }),
        close: false,
        primaryLabel: 'Close',
      })),
      noScrim: [noScrim],
      snapPoints: [
        {
          id: 'snap-points',
          side: 'bottom',
          trigger: 'Show directions',
          title: 'Directions to the Ferry Building',
          description:
            'Drag-to-resize stops for a half-height working surface.',
          kind: 'directions',
          snapPoints: ['30%', '60%', '92%'],
        },
      ],
      keyboard: [
        {
          id: 'keyboard',
          side: 'bottom',
          trigger: 'Edit profile',
          title: 'Edit profile',
          description:
            'Keeps focused controls visible above the mobile keyboard.',
          kind: 'keyboard',
          snapPoints: ['92%'],
        },
      ],
    }
    if (h.props.kind === 'noScrim')
      return h.div.class('grid justify-items-start gap-3').children(
        h.h3.class('text-base font-semibold').children('Nearby places'),
        h.p
          .class('text-sm')
          .children(`Background interactions: ${model.backgroundClicks}`),
        Button(h, {
          variant: 'secondary',
          onPress: Message.InteractedBehindSheet(),
        }).children('Interact with page'),
        sheet(noScrim),
      )
    return h.div
      .class('flex flex-wrap items-center justify-center gap-2')
      .attrs({ dir: h.props.kind === 'rtl' ? 'rtl' : undefined })
      .children(
        (specs[h.props.kind] ?? [basic]).map(spec => sheet(spec) as never),
      )
  },
})

const channels = [
  { id: 'email', label: 'Email' },
  { id: 'push', label: 'Push notifications' },
  { id: 'text', label: 'Text messages' },
]

const SheetSwitcherDemo = Html.component({
  name: 'DocsSheetSwitcherDemo',
  props: Schema.Struct({ review: Schema.Boolean, idPrefix: Schema.String }),
  model: Schema.Struct({
    frequency: Schema.String,
    channels: Schema.Record(Schema.String, Schema.Boolean),
  }),
  message: SwitcherMessage,
}).make({
  init: () => ({ frequency: 'daily', channels: { email: true } }),
  update: {
    ChangedFrequency: ($, { value }) => $.evolve({ frequency: value }),
    ToggledChannel: ($, { id, checked }) =>
      $.evolve({ channels: channels => ({ ...channels, [id]: checked }) }),
  },
  view: (h, model) => {
    type Pane = SheetSwitcherPane<typeof SwitcherMessage.Type>
    const pane = (
      id: string,
      title: string,
      description: string,
      controls: (
        parts: SheetSwitcherLayoutParts<typeof SwitcherMessage.Type>,
      ) => View.Input<typeof SwitcherMessage.Type>,
      body?: View.Input<typeof SwitcherMessage.Type>,
      isFirst = false,
    ): Pane => ({
      id,
      title,
      description,
      ...(isFirst ? { trigger: Button(h, {}).children(title) } : {}),
      ...(id === 'review' ? { purpose: 'form' as const } : {}),
      layout: parts =>
        h.div
          .class('mx-auto grid w-full max-w-lg gap-4')
          .children(
            parts.header([parts.title(title), parts.description(description)]),
            Separator(h, {}),
            body === undefined ? undefined : parts.content(body),
            parts.footer(controls(parts)),
          ),
    })
    const back = () => Button(h, { variant: 'secondary' }).children('Back')
    const next = () => Button(h, {}).children('Continue')
    const review = h.props.review
    const overview = h.div.class('grid gap-3').children(
      h.p
        .class('text-xs text-muted-foreground')
        .children(
          'Stay informed about activity that matters without checking back throughout the day.',
        ),
      [
        [
          'Important activity',
          'Know when someone mentions you or needs your attention.',
        ],
        [
          'Timely reminders',
          'Get a reminder before work reaches its due date.',
        ],
        ['Useful summaries', 'Catch up on anything you may have missed.'],
      ].map(([label, text]) =>
        h.div
          .class('grid gap-1')
          .children(
            h.p.class('text-sm font-medium').children(label),
            h.p.class('text-xs text-muted-foreground').children(text),
          ),
      ),
    )
    const sheets = review
      ? [
          pane(
            'review',
            'Review settings',
            'Daily summaries will be sent by email.',
            parts => [parts.close('Cancel'), parts.select(next(), 'confirm')],
            undefined,
            true,
          ),
          pane(
            'confirm',
            'Confirm settings',
            'Your notification settings are ready to save.',
            parts => [
              parts.select(back(), 'review'),
              parts.drawer.close(Button(h, {})).children('Save'),
            ],
          ),
        ]
      : [
          pane(
            'overview',
            'Set up notifications',
            'Step 1 of 3',
            parts => [parts.close('Cancel'), parts.select(next(), 'frequency')],
            overview,
            true,
          ),
          pane(
            'frequency',
            'How often?',
            'Step 2 of 3',
            parts => [
              parts.select(back(), 'overview'),
              parts.select(next(), 'channels'),
            ],
            RadioGroup(h, {
              id: `${h.props.idPrefix}-frequency`,
              ariaLabel: 'Notification frequency',
              props: { value: model.frequency },
              items: [
                { value: 'immediately', label: 'Immediately' },
                { value: 'daily', label: 'Daily' },
                { value: 'weekly', label: 'Weekly' },
              ],
              onEmit: {
                Picked: ({ value }) =>
                  SwitcherMessage.ChangedFrequency({ value }),
              },
            }),
          ),
          pane(
            'channels',
            'Where should we notify you?',
            'Step 3 of 3',
            parts => [
              parts.select(back(), 'frequency'),
              parts.drawer.close(Button(h, {})).children('Finish'),
            ],
            h.div.class('grid gap-3').children(
              h.p
                .class('text-xs text-muted-foreground')
                .children(
                  'Choose any combination. You can change these preferences later.',
                ),
              channels.map(({ id, label }) =>
                Checkbox(h, {
                  key: id,
                  id: `${h.props.idPrefix}-channel-${id}`,
                  label,
                  props: { checked: model.channels[id] === true },
                  onEmit: {
                    Toggled: ({ checked }) =>
                      SwitcherMessage.ToggledChannel({ id, checked }),
                  },
                }),
              ),
            ),
          ),
        ]
    return SheetSwitcher(h, { sheets })
  },
})
const view =
  (kind: string): DocsExampleImplementation['view'] =>
  (h: Html.H<DocsMessage>, context) =>
    SheetDemo(h, {
      key: `${context.idPrefix}-${kind}`,
      props: { kind, idPrefix: context.idPrefix },
    }) as never
const switcherView =
  (review: boolean): DocsExampleImplementation['view'] =>
  (h: Html.H<DocsMessage>, context) =>
    SheetSwitcherDemo(h, {
      key: context.idPrefix,
      props: { review, idPrefix: context.idPrefix },
    }) as never
const source = exampleApplicationSource({
  imports: `import { Button, Input, Sheet } from '@/ui/effect/ui'`,
  state: {
    declarations: `import { UiSchema } from 'effect/ui'
const Message = UiSchema.TaggedEnum({
  ChangedOpen: { open: Schema.Boolean },
  ChangedName: { name: Schema.String },
  ChangedUsername: { username: Schema.String },
})`,
    model:
      'Schema.Struct({ open: Schema.Boolean, name: Schema.String, username: Schema.String })',
    message: 'Message',
    init: "() => ({ open: false, name: 'Pedro Duarte', username: '@peduarte' })",
    update: `{
    ChangedOpen: ($, { open }) => $.evolve({ open }),
    ChangedName: ($, { name }) => $.evolve({ name }),
    ChangedUsername: ($, { username }) => $.evolve({ username }),
  }`,
  },
  body: `Sheet(h, {
  key: 'profile',
  side: 'right',
  props: { open: model.open },
  title: 'Edit profile',
  description: 'Make changes to your profile here.',
  trigger: Button(h, { variant: 'outline' }).children('Open'),
  content: () => h.div.class('grid gap-6').children(
    Input(h, {
      id: 'profile-name', label: 'Name', props: { value: model.name },
      onUpdate: ({ value }) => Message.ChangedName({ name: value }),
    }),
    Input(h, {
      id: 'profile-username', label: 'Username', props: { value: model.username },
      onUpdate: ({ value }) => Message.ChangedUsername({ username: value }),
    }),
  ),
  footer: parts => [
    parts.close(Button(h, { variant: 'outline' })).children('Cancel'),
    parts.close(Button(h, {})).children('Save changes'),
  ],
  closeLabel: false,
  onEmit: event => {
    if (event._tag === 'RequestedOpen') return Message.ChangedOpen({ open: true })
    if (event._tag === 'RequestedClose') return Message.ChangedOpen({ open: false })
    return undefined
  },
})`,
})

const reviewSource = exampleApplicationSource({
  imports: `import { Button, Separator, SheetSwitcher } from '@/ui/effect/ui'`,
  body: `SheetSwitcher(h, {
  sheets: [
    {
      id: 'review',
      title: 'Review settings',
      purpose: 'form',
      trigger: Button(h, {}).children('Review settings'),
      layout: parts => h.div.class('mx-auto grid w-full max-w-lg gap-4').children(
        parts.header([
          parts.title('Review settings'),
          parts.description('Daily summaries will be sent by email.'),
        ]),
        Separator(h, {}),
        parts.footer([
          parts.close('Cancel'),
          parts.select(Button(h, {}).children('Continue'), 'confirm'),
        ]),
      ),
    },
    {
      id: 'confirm',
      title: 'Confirm settings',
      layout: parts => h.div.class('mx-auto grid w-full max-w-lg gap-4').children(
        parts.header([
          parts.title('Confirm settings'),
          parts.description('Your notification settings are ready to save.'),
        ]),
        Separator(h, {}),
        parts.footer([
          parts.select(Button(h, { variant: 'secondary' }).children('Back'), 'review'),
          parts.drawer.close(Button(h, {})).children('Save'),
        ]),
      ),
    },
  ],
})`,
})
export const componentDocs = defineComponentDocs({
  usage: `import { Sheet } from '@/ui/effect/ui'\n\nSheet(h, { key, side, props: { open }, title, trigger, content, onEmit })`,
  examples: [
    { title: 'Basic', view: view('basic'), source },
    { title: 'Side', view: view('side'), source },
    { title: 'No Close Button', view: view('noClose'), source },
    { title: 'RTL', view: view('rtl'), source },
    { title: 'Bottom', view: view('bottom'), source },
    { title: 'Bottom — Height Variants', view: view('heights'), source },
    { title: 'Bottom — No Scrim', view: view('noScrim'), source },
    { title: 'Bottom — Snap Points', view: view('snapPoints'), source },
    { title: 'Bottom — Mobile Keyboard', view: view('keyboard'), source },
    { title: 'Switcher', view: switcherView(false), source: reviewSource },
    {
      title: 'Switcher — Review Flow',
      view: switcherView(true),
      source: reviewSource,
    },
  ],
})

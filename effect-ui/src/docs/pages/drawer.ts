import { UiSchema, type View } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { Button, Dialog, Drawer, Input, Label } from '#components'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'

const Message = UiSchema.TaggedEnum({
  ChangedDrawerOpen: { id: Schema.String, open: Schema.Boolean },
  ChangedCalories: { delta: Schema.Number },
  ChangedProfile: {
    field: Schema.Literals(['name', 'username']),
    value: Schema.String,
  },
})
type Side = 'top' | 'right' | 'bottom' | 'left'
type Spec = {
  readonly id: string
  readonly side: Side
  readonly trigger: string
  readonly title: string
  readonly description?: string
  readonly kind: 'goal' | 'text' | 'scroll' | 'form'
  readonly handle?: boolean
  readonly snap?: readonly (number | string)[]
  readonly modal?: boolean
  readonly rtl?: boolean
  readonly child?: Spec
  readonly panelStyle?: Html.Style
}
const DrawerDemo = Html.component({
  name: 'DocsDrawerDemo',
  props: Schema.Struct({ kind: Schema.String, idPrefix: Schema.String }),
  model: Schema.Struct({
    open: Schema.Record(Schema.String, Schema.Boolean),
    calories: Schema.Number,
    name: Schema.String,
    username: Schema.String,
  }),
  message: Message,
}).make({
  init: () => ({
    open: {},
    calories: 350,
    name: 'Pedro Duarte',
    username: '@peduarte',
  }),
  update: {
    ChangedDrawerOpen: ($, { id, open }) =>
      $.evolve({ open: value => ({ ...value, [id]: open }) }),
    ChangedCalories: ($, { delta }) =>
      $.evolve({
        calories: value => Math.max(200, Math.min(500, value + delta)),
      }),
    ChangedProfile: ($, { field, value }) => $.evolve({ [field]: value }),
  },
  view: (h, model) => {
    const prefix = h.props.idPrefix
    const lorem =
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
    const goal = (rtl = false) =>
      h.div
        .class('mx-auto flex w-full max-w-sm flex-col items-center gap-6 px-4')
        .children(
          h.div.class('flex items-center justify-center gap-4').children(
            Button(h, {
              variant: 'outline',
              size: 'icon',
              onPress: Message.ChangedCalories({ delta: -10 }),
            }).children('−'),
            h.div
              .class('text-center')
              .children(
                h.div
                  .class('text-7xl font-semibold tracking-tighter')
                  .children(String(model.calories)),
                h.div
                  .class('text-sm text-muted-foreground')
                  .children(rtl ? 'سعرة حرارية في اليوم' : 'Calories per day'),
              ),
            Button(h, {
              variant: 'outline',
              size: 'icon',
              onPress: Message.ChangedCalories({ delta: 10 }),
            }).children('+'),
          ),
          h.div
            .class('flex h-24 w-full items-end justify-center gap-2')
            .children(
              [18, 25, 22, 31, 26, 36, 30].map((value, index) =>
                h.div
                  .key(String(index))
                  .class('w-6 rounded-t-md bg-primary/70')
                  .style({
                    height: `${Math.min(100, (value * model.calories) / 175)}%`,
                  }),
              ),
            ),
        )
    const profileFields = (presentation: string) =>
      h.div.class('grid gap-5 px-4').children(
        (['name', 'username'] as const).map(field => {
          const id = `${prefix}-${presentation}-${field}`
          return h.div
            .key(field)
            .class('grid gap-2')
            .children(
              Label(h, { for: id }).children(
                field === 'name' ? 'Name' : 'Username',
              ),
              Input(h, {
                id,
                props: { value: model[field] },
                onUpdate: ({ value }) =>
                  Message.ChangedProfile({ field, value }),
              }),
            )
        }),
      )
    const content = (spec: Spec) => () => {
      if (spec.kind === 'goal') return goal(spec.rtl === true)
      if (spec.kind === 'scroll')
        return h.div
          .class('flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4')
          .children(
            Array.from({ length: 12 }, (_, index) =>
              h.p
                .key(String(index))
                .class('text-sm leading-relaxed')
                .children(lorem),
            ),
          )
      if (spec.kind === 'form') return profileFields(spec.id)
      return h.div
        .class('px-4')
        .children(
          h.p
            .class('text-sm leading-relaxed text-muted-foreground')
            .children(lorem),
        )
    }
    const drawer = (spec: Spec): View.Input<typeof Message.Type> =>
      Drawer(h, {
        key: `${prefix}-${spec.id}`,
        side: spec.side,
        ...(spec.rtl === true ? { direction: 'rtl' as const } : {}),
        ...(spec.handle === undefined ? {} : { showSwipeHandle: spec.handle }),
        ...(spec.panelStyle === undefined
          ? {}
          : { panelStyle: spec.panelStyle }),
        closeLabel: false,
        props: {
          open: model.open[spec.id] === true,
          ...(spec.snap === undefined ? {} : { snapPoints: spec.snap }),
          ...(spec.modal === undefined ? {} : { modal: spec.modal }),
        },
        title: spec.title,
        ...(spec.description === undefined
          ? {}
          : { description: spec.description }),
        trigger: Button(h, { variant: 'outline' }).children(spec.trigger),
        content: content(spec),
        footer: parts =>
          h.div
            .class('flex flex-wrap justify-end gap-2')
            .children(
              spec.child === undefined ? undefined : drawer(spec.child),
              spec.kind === 'goal' || spec.kind === 'form'
                ? parts
                    .close(Button(h, {}))
                    .children(
                      spec.rtl === true
                        ? 'حفظ'
                        : spec.kind === 'form'
                          ? 'Save changes'
                          : 'Save goal',
                    )
                : undefined,
              parts
                .close(Button(h, { variant: 'outline' }))
                .children(
                  spec.rtl === true
                    ? 'إلغاء'
                    : spec.kind === 'goal' || spec.kind === 'form'
                      ? 'Cancel'
                      : 'Close',
                ),
            ),
        onEmit: {
          RequestedOpen: () =>
            Message.ChangedDrawerOpen({ id: spec.id, open: true }),
          RequestedClose: () =>
            Message.ChangedDrawerOpen({ id: spec.id, open: false }),
          Settled: () => undefined,
          Snapped: () => undefined,
        },
      })
    const directions: readonly Side[] = ['top', 'right', 'bottom', 'left']
    const sideSet = (
      kind: Spec['kind'],
      prefixId: string,
      title: string,
      extra: Partial<Spec> = {},
    ) =>
      directions.map(side => ({
        id: `${prefixId}-${side}`,
        side,
        trigger: side[0]!.toUpperCase() + side.slice(1),
        title,
        kind,
        ...extra,
      }))
    const specs: Record<string, readonly Spec[]> = {
      goal: [
        {
          id: 'goal',
          side: 'bottom',
          trigger: 'Open Drawer',
          title: 'Move Goal',
          description: 'Set your daily activity goal.',
          kind: 'goal',
        },
      ],
      side: [
        {
          id: 'side',
          side: 'right',
          trigger: 'Open right drawer',
          title: 'Task details',
          description: 'A compact task presented from the right edge.',
          kind: 'text',
        },
      ],
      sides: sideSet('text', 'sides', 'Drawer from any edge'),
      swipe: sideSet('text', 'swipe', 'Swipe handle drawer', { handle: true }),
      custom: sideSet('scroll', 'custom', 'Custom dimensions').map(spec => ({
        ...spec,
        panelStyle: {
          top: { height: '50dvh' },
          right: { width: '20rem', maxWidth: '100%' },
          bottom: { height: '16rem' },
          left: { width: '36rem', maxWidth: '100%' },
        }[spec.side],
      })),
      scroll: sideSet('scroll', 'scroll', 'Scrollable content'),
      snap: [
        {
          id: 'snap',
          side: 'bottom',
          trigger: 'Open Snap Drawer',
          title: 'Snap points',
          description: 'Drag to snap between a compact peek and full height.',
          kind: 'scroll',
          snap: ['31rem', '100%'],
        },
      ],
      nested: sideSet('text', 'nested', 'Drawer').map(spec => ({
        ...spec,
        description: 'Open another drawer from the same direction.',
        child: {
          id: `${spec.id}-child`,
          side: spec.side,
          trigger: 'Open nested drawer',
          title: 'Nested drawer',
          description: 'The parent drawer stays mounted behind this one.',
          kind: 'text',
          child: {
            id: `${spec.id}-third`,
            side: spec.side,
            trigger: 'Open third drawer',
            title: 'Third drawer',
            description: 'This is the frontmost drawer in the stack.',
            kind: 'text',
          },
        },
      })),
      nonmodal: [
        {
          id: 'nonmodal',
          side: 'right',
          trigger: 'Non Modal',
          title: 'Non-modal drawer',
          description: 'The page remains interactive behind this drawer.',
          kind: 'text',
          modal: false,
        },
      ],
      responsive: [
        {
          id: 'responsive',
          side: 'bottom',
          trigger: 'Edit Profile',
          title: 'Edit profile',
          description:
            "Make changes to your profile here. Click save when you're done.",
          kind: 'form',
        },
      ],
      rtl: [
        {
          id: 'rtl',
          side: 'bottom',
          trigger: 'افتح الدرج',
          title: 'تحديد الهدف',
          description: 'حدد هدفك من النشاط اليومي.',
          kind: 'goal',
          rtl: true,
        },
      ],
    }
    if (h.props.kind === 'responsive') {
      const spec = specs.responsive![0]!
      const closed = Message.ChangedDrawerOpen({
        id: 'profile-dialog',
        open: false,
      })
      return h.div.children(
        h.div.class('md:hidden').children(drawer(spec)),
        h.div.class('hidden md:block').children(
          Dialog(h, {
            key: `${prefix}-profile-dialog`,
            title: spec.title,
            description:
              "Make changes to your profile here. Click save when you're done.",
            trigger: Button(h, { variant: 'outline' }).children(spec.trigger),
            props: { open: model.open['profile-dialog'] === true },
            onEmit: {
              Opened: () =>
                Message.ChangedDrawerOpen({ id: 'profile-dialog', open: true }),
              Closed: () => closed,
            },
            content: [
              profileFields('profile-dialog'),
              h.div
                .class('flex justify-end gap-2')
                .children(
                  Button(h, { variant: 'outline', onPress: closed }).children(
                    'Cancel',
                  ),
                  Button(h, { onPress: closed }).children('Save changes'),
                ),
            ],
          }),
        ),
      )
    }
    return h.div
      .class('flex flex-wrap items-center justify-center gap-2')
      .attrs({ dir: h.props.kind === 'rtl' ? 'rtl' : undefined })
      .children(
        (specs[h.props.kind] ?? specs.goal!).map(spec => drawer(spec) as never),
      )
  },
})
const view =
  (kind: string): DocsExampleImplementation['view'] =>
  (h: Html.H<DocsMessage>, context) =>
    DrawerDemo(h, {
      key: `${context.idPrefix}-${kind}`,
      props: { kind, idPrefix: context.idPrefix },
    }) as never
const source = exampleApplicationSource({
  imports: `import { Button, Drawer } from '@/ui/effect/ui'`,
  state: {
    declarations: `import { UiSchema } from '@effect/ui'
const Message = UiSchema.TaggedEnum({
  ChangedOpen: { open: Schema.Boolean },
  ChangedGoal: { delta: Schema.Number },
})`,
    model: 'Schema.Struct({ open: Schema.Boolean, goal: Schema.Number })',
    message: 'Message',
    init: '() => ({ open: false, goal: 350 })',
    update: `{
    ChangedOpen: ($, { open }) => $.evolve({ open }),
    ChangedGoal: ($, { delta }) =>
      $.evolve({ goal: value => Math.max(200, Math.min(500, value + delta)) }),
  }`,
  },
  body: `Drawer(h, {
  key: 'goal',
  side: 'bottom',
  props: { open: model.open },
  title: 'Move Goal',
  description: 'Set your daily activity goal.',
  trigger: Button(h, { variant: 'outline' }).children('Open Drawer'),
  content: () => h.div.class('flex items-center justify-center gap-4').children(
    Button(h, { variant: 'outline', size: 'icon', onPress: Message.ChangedGoal({ delta: -10 }) }).children('−'),
    h.div.class('text-center').children(
      h.div.class('text-7xl font-semibold tracking-tighter').children(String(model.goal)),
      h.div.class('text-sm text-muted-foreground').children('Calories per day'),
    ),
    Button(h, { variant: 'outline', size: 'icon', onPress: Message.ChangedGoal({ delta: 10 }) }).children('+'),
  ),
  closeLabel: false,
  footer: parts => [
    parts.close(Button(h, {})).children('Save goal'),
    parts.close(Button(h, { variant: 'outline' })).children('Cancel'),
  ],
  onEmit: event => {
    if (event._tag === 'RequestedOpen') return Message.ChangedOpen({ open: true })
    if (event._tag === 'RequestedClose') return Message.ChangedOpen({ open: false })
    return undefined
  },
})`,
})
export const componentDocs = defineComponentDocs({
  usage: `import { Drawer } from '@/ui/effect/ui'\n\nDrawer(h, { key, side, props: { open }, title, trigger, content, onEmit })`,
  examples: [
    { title: 'Activity goal', view: view('goal'), source },
    { title: 'Side drawer', view: view('side'), source },
    { title: 'Position', view: view('sides'), source },
    { title: 'Swipe Handle', view: view('swipe'), source },
    { title: 'Custom Width and Height', view: view('custom'), source },
    { title: 'Scrollable Content', view: view('scroll'), source },
    { title: 'Snap Points', view: view('snap'), source },
    { title: 'Nested', view: view('nested'), source },
    { title: 'Non Modal', view: view('nonmodal'), source },
    { title: 'Responsive Dialog', view: view('responsive'), source },
    { title: 'RTL', view: view('rtl'), source },
  ],
})

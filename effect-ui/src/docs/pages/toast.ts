import { Command, UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { Button, Toast } from '#components'
import { ToastBehavior } from '../../behaviors/toast'
import type { ToastPosition } from '../../ui/toast'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'

type Spec = Readonly<{
  label: string
  variant: 'default' | 'success' | 'info' | 'warning' | 'error' | 'promise'
  description?: string
  actionLabel?: string
  count?: number
  numbered?: boolean
  sticky?: boolean
  dismissAll?: boolean
}>
const positionButtons = [
  ['top-start', 'Top Left'],
  ['top-center', 'Top Center'],
  ['top-end', 'Top Right'],
  ['bottom-start', 'Bottom Left'],
  ['bottom-center', 'Bottom Center'],
  ['bottom-end', 'Bottom Right'],
] as const satisfies readonly (readonly [ToastPosition, string])[]
const title = (variant: Spec['variant']) =>
  variant === 'default' || variant === 'success' || variant === 'promise'
    ? 'Event has been created'
    : variant === 'info'
      ? 'Be there 10 minutes early'
      : variant === 'warning'
        ? 'Event starts before 8am'
        : 'Event has not been created'
type Example = {
  buttons: readonly Spec[]
  stacked?: boolean
  limit?: number
  position?: ToastPosition
}
const basicExample: Example = {
  buttons: [
    {
      label: 'Show Toast',
      variant: 'default',
      description: 'Sunday, December 03, 2023 at 9:00 AM',
      actionLabel: 'Undo',
    },
  ],
}
const examples: Record<string, Example> = {
  basic: basicExample,
  types: {
    buttons: [
      { label: 'Default', variant: 'default' },
      { label: 'Success', variant: 'success' },
      { label: 'Info', variant: 'info' },
      { label: 'Warning', variant: 'warning' },
      { label: 'Error', variant: 'error' },
      { label: 'Promise', variant: 'promise' },
    ],
  },
  description: {
    buttons: [
      {
        label: 'Show Toast',
        variant: 'default',
        description: 'Monday, January 3rd at 6:00pm',
      },
    ],
  },
  stacking: {
    buttons: [
      {
        label: 'Add toast',
        variant: 'default',
        numbered: true,
        sticky: true,
        description: 'Hover or focus the stack to expand it.',
      },
      {
        label: 'Add 6 toasts',
        variant: 'default',
        count: 6,
        numbered: true,
        sticky: true,
        description: 'Dismiss a visible toast to reveal the next queued one.',
      },
      { label: 'Clear toasts', variant: 'default', dismissAll: true },
    ],
  },
  expanded: {
    stacked: false,
    buttons: [
      {
        label: 'Add 6 expanded toasts',
        variant: 'default',
        count: 6,
        numbered: true,
        sticky: true,
        description:
          'Only the newest three are visible. The rest wait in the queue.',
      },
      { label: 'Clear toasts', variant: 'default', dismissAll: true },
    ],
  },
  limit: {
    limit: 5,
    buttons: [
      {
        label: 'Add 6 toasts with limit 5',
        variant: 'default',
        count: 6,
        numbered: true,
        sticky: true,
        description: 'This stack displays up to five toasts.',
      },
      { label: 'Clear toasts', variant: 'default', dismissAll: true },
    ],
  },
  ...Object.fromEntries(
    positionButtons.map(([position, label]) => [
      position,
      { position, buttons: [{ label, variant: 'default' as const }] },
    ]),
  ),
}
const Message = UiSchema.TaggedEnum({
  ClickedToastButton: { index: Schema.Number },
  ClearedToasts: {},
  SettledPromise: { id: Schema.String, succeeded: Schema.Boolean },
})
// Stands in for the work a promise toast waits for: every second run fails.
const SettlePromise = Command.make(
  'DocsSettleToastPromise',
  { args: { id: Schema.String, succeeded: Schema.Boolean } },
  ({ id, succeeded }) =>
    Effect.as(
      Effect.sleep('2 seconds'),
      Message.SettledPromise({ id, succeeded }),
    ),
)
const ToastDemo = Html.component({
  name: 'DocsToastControls',
  props: Schema.Struct({ kind: Schema.String }),
  model: Schema.Struct({ counter: Schema.Number, lastCleared: Schema.Number }),
  message: Message,
}).make({
  init: () => ({ counter: 0, lastCleared: 0 }),
  update: {
    ClickedToastButton: ($, { index }) => {
      const spec = examples[$.props.kind]?.buttons[index]
      if (spec === undefined || spec.dismissAll === true) return $.model
      const count = spec.count ?? 1
      let step: ReturnType<typeof $.send<typeof ToastBehavior>> = $.evolve({
        counter: current => current + count,
      })
      for (let offset = 0; offset < count; offset += 1) {
        const number = $.model.counter + offset + 1
        step = step.send(ToastBehavior, {
          _tag: 'RequestedAdd',
          toast: {
            id: `${$.props.kind}-${number}`,
            title:
              spec.variant === 'promise'
                ? 'Loading...'
                : spec.numbered === true
                  ? `Toast ${number}`
                  : title(spec.variant),
            ...(spec.description === undefined
              ? {}
              : { description: spec.description }),
            type:
              spec.variant === 'default'
                ? undefined
                : spec.variant === 'promise'
                  ? 'loading'
                  : spec.variant,
            timeout:
              spec.sticky === true || spec.variant === 'promise'
                ? 0
                : undefined,
          },
        })
      }
      return spec.variant === 'promise'
        ? step.run(
            SettlePromise.make({
              id: `${$.props.kind}-${$.model.counter + 1}`,
              succeeded: $.model.counter % 2 === 0,
            }),
          )
        : step
    },
    SettledPromise: ($, { id, succeeded }) =>
      $.send(ToastBehavior, {
        _tag: 'RequestedUpdate',
        id,
        title: succeeded
          ? 'Event has been created'
          : 'Event has not been created',
        type: succeeded ? 'success' : 'error',
        timeout: 5000,
      }),
    ClearedToasts: $ => {
      const { counter, lastCleared } = $.model
      let step: ReturnType<typeof $.send<typeof ToastBehavior>> = $.evolve({
        lastCleared: counter,
      })
      for (let number = lastCleared + 1; number <= counter; number += 1) {
        step = step.send(ToastBehavior, {
          _tag: 'RequestedClose',
          id: `${$.props.kind}-${number}`,
        })
      }
      return step
    },
  },
  view: h => {
    const fixture = examples[h.props.kind] ?? basicExample
    return h.div.class('flex flex-wrap gap-2').children(
      fixture.buttons.map((spec, index) =>
        Button(h, { variant: 'outline' })
          .on('click', () =>
            spec.dismissAll === true
              ? Message.ClearedToasts()
              : Message.ClickedToastButton({ index }),
          )
          .children(spec.label),
      ),
    )
  },
})
const view = (kind: string) =>
  ((h: Html.H<DocsMessage>, context) => {
    const fixture = examples[kind] ?? basicExample
    return Toast(h, {
      key: `${context.idPrefix}-${kind}-provider`,
      props: { limit: fixture.limit ?? 3 },
      position: fixture.position ?? 'bottom-end',
      stacked: fixture.stacked !== false,
      expanded: fixture.stacked === false,
      // Undo closes the toast; a real app would also send its own message.
      action: toast =>
        fixture.buttons.some(spec => spec.actionLabel !== undefined) &&
        toast.type === undefined
          ? { label: 'Undo', closes: true }
          : undefined,
      children: [
        ToastDemo(h, {
          key: `${context.idPrefix}-${kind}`,
          props: { kind },
        }) as never,
      ],
    })
  }) satisfies DocsExampleImplementation['view']
const positionView: DocsExampleImplementation['view'] = (h, context) =>
  h.div
    .class('flex flex-wrap justify-center gap-2')
    .attr('dir', 'ltr')
    .children(positionButtons.map(([position]) => view(position)(h, context)))
const source = exampleApplicationSource({
  imports: `import { Button, Toast } from '@/ui/effect/ui'\nimport { ToastBehavior } from '@/ui/effect/behaviors/toast'`,
  body: `Toast(h, {
  props: { limit: 3 },
  position: 'bottom-end',
  // An action button; \`closes\` also closes the toast.
  action: toast => ({ label: 'Undo', onClick: Undid({ id: toast.id }), closes: true }),
  children,
})

// In update:
$.send(ToastBehavior, {
  _tag: 'RequestedAdd',
  toast: { id, title: 'Event has been created' },
})

// A promise toast: add it with type 'loading' and timeout 0, then
$.send(ToastBehavior, {
  _tag: 'RequestedUpdate',
  id,
  title: 'Event has been created',
  type: 'success',
  timeout: 5000,
})`,
})
const positionSource = exampleApplicationSource({
  imports: `import { UiSchema } from 'effect/ui'
import { Button, Toast } from '@/ui/effect/ui'
import { ToastBehavior } from '@/ui/effect/behaviors/toast'

const positions = ${JSON.stringify(positionButtons, null, 2)} as const
const Message = UiSchema.TaggedEnum({ Show: {} })
const Trigger = Html.component({
  name: 'PositionToastTrigger',
  props: Schema.Struct({ label: Schema.String }),
  model: Schema.Number,
  message: Message,
}).make({
  init: () => 0,
  update: {
    Show: $ => $.set($.model + 1).send(ToastBehavior, {
      _tag: 'RequestedAdd',
      toast: { id: String($.model + 1), title: 'Event has been created' },
    }),
  },
  view: h => Button(h, { variant: 'outline' })
    .on('click', () => Message.Show())
    .children(h.props.label),
})`,
  body: `h.div.class('flex flex-wrap justify-center gap-2').attr('dir', 'ltr').children(
  positions.map(([position, label]) => Toast(h, {
    key: position,
    props: { limit: 3 },
    position,
    children: [Trigger(h, { props: { label } })],
  })),
)`,
})
export const componentDocs = defineComponentDocs({
  usage: `import { Toast } from '@/ui/effect/ui'\n\nToast(h, { props: {}, position: 'bottom-end', children })`,
  examples: [
    { title: 'Basic', view: view('basic'), source },
    { title: 'Types', view: view('types'), source },
    { title: 'Description', view: view('description'), source },
    { title: 'Stacking and queue', view: view('stacking'), source },
    { title: 'Expanded', view: view('expanded'), source },
    { title: 'Visible limit', view: view('limit'), source },
    { title: 'Position', view: positionView, source: positionSource },
  ],
})

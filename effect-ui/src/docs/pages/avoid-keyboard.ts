import { UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import { Input, Label } from '#components'
import { AvoidKeyboardBehavior } from '../../behaviors/avoid-keyboard'
import { defineComponentDocs, type DocsExampleImplementation } from '../types'
import { exampleApplicationSource } from './source'

const Message = UiSchema.TaggedEnum({ ChangedText: { value: Schema.String } })

const AvoidKeyboardDemo = Html.component({
  name: 'DocsAvoidKeyboardDemo',
  props: Schema.Struct({ idPrefix: Schema.String, padded: Schema.Boolean }),
  model: Schema.Struct({ text: Schema.String }),
  message: Message,
}).make({
  init: () => ({ text: '' }),
  update: { ChangedText: ($, { value }) => $.evolve({ text: value }) },
  view: (h, model) => {
    const id = `${h.props.idPrefix}-message`
    return h.div.class('grid w-full max-w-sm gap-4').children(
      h.p
        .class('m-0 text-sm font-medium')
        .children('Keep the conversation in view'),
      h.div.class('grid gap-2').children(
        Label(h, { for: id }).children('Message'),
        Input(h, {
          id,
          element: h.input.attrs({ placeholder: 'Write a message…' }),
          props: { value: model.text },
          onUpdate: ({ value }) => Message.ChangedText({ value }),
        }),
      ),
      h.p
        .class('m-0 text-xs text-muted-foreground')
        .children(
          'Try this on your phone. The bar rises only when the keyboard covers it.',
        ),
      AvoidKeyboardBehavior(h, {
        view: avoid =>
          avoid
            .root(
              h.div
                .class(h.props.padded ? 'pt-4 pb-4' : 'pt-4')
                .attr('data-keyboard-footer', ''),
            )
            .children(
              h.div
                .class(
                  'flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-background p-3 text-sm',
                )
                .children(
                  h.span.children(
                    model.text.length > 0
                      ? `${model.text.length} characters`
                      : 'Ready to send',
                  ),
                  h.code
                    .class('text-xs text-muted-foreground')
                    .attrs({ 'data-keyboard-state': '', 'aria-live': 'polite' })
                    .children(`data-keyboard: ${String(avoid.keyboard)}`),
                ),
            ),
      }),
    )
  },
})

const view =
  (padded: boolean): DocsExampleImplementation['view'] =>
  (h, context) =>
    AvoidKeyboardDemo(h, {
      key: `${context.idPrefix}-avoid-keyboard`,
      props: { idPrefix: context.idPrefix, padded },
    })

const source = (padded: boolean) =>
  exampleApplicationSource({
    imports: `import { UiSchema } from 'effect/ui'
import { Input } from '@/ui/effect/ui'
import { AvoidKeyboardBehavior } from '@/ui/effect/behaviors/avoid-keyboard'`,
    state: {
      declarations: `const Message = UiSchema.TaggedEnum({ ChangedText: { value: Schema.String } })`,
      model: 'Schema.Struct({ text: Schema.String })',
      message: 'Message',
      init: `() => ({ text: '' })`,
      update: '{ ChangedText: ($, { value }) => $.evolve({ text: value }) }',
    },
    body: `h.div.children(
  Input(h, {
    id: 'message',
    label: 'Message',
    placeholder: 'Write a message…',
    props: { value: model.text },
    onUpdate: ({ value }) => Message.ChangedText({ value }),
  }),
  AvoidKeyboardBehavior(h, {
    // The root rises by the pixels the keyboard covers${padded ? ';\n    // its padding leaves a gap above the keyboard' : ''}.
    view: avoid =>
      avoid.root(h.div${padded ? `.class('pb-4')` : ''}).children(
        h.p.children(model.text.length > 0 ? \`\${model.text.length} characters\` : 'Ready to send'),
        h.code.children(\`data-keyboard: \${String(avoid.keyboard)}\`),
      ),
  }),
)`,
  })

export const componentDocs = defineComponentDocs({
  usage: `import { AvoidKeyboardBehavior } from '@/ui/effect/behaviors/avoid-keyboard'

AvoidKeyboardBehavior(h, {
  view: avoid => avoid.root(h.footer).children(h.p.children('Ready to send')),
})

// Or as a mount on any element, when the parent needs no state:
import { Component, Mount } from 'effect/ui'
import { AvoidKeyboard } from '@/ui/effect/behaviors/avoid-keyboard'

h.footer.onMount(AvoidKeyboard().pipe(Mount.map(() => Component.noop)))`,
  examples: [
    {
      title: 'Keyboard-aware footer',
      view: view(false),
      source: source(false),
    },
    {
      title: 'A little breathing room',
      view: view(true),
      source: source(true),
    },
  ],
})

import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { Fieldset, Input } from '#components'
import { defineComponentDocs, type DocsExampleImplementation } from '../types'
import { exampleApplicationSource } from './source'

const Message = UiSchema.TaggedEnum({
  ChangedEmail: { value: Schema.String },
})

const ContactDetails = Html.component({
  name: 'DocsFieldsetContact',
  props: Schema.Struct({ id: Schema.String, disabled: Schema.Boolean }),
  model: Schema.Struct({ email: Schema.String }),
  message: Message,
}).make({
  init: () => ({ email: '' }),
  update: { ChangedEmail: ($, { value }) => $.evolve({ email: value }) },
  view: (h, model) =>
    Fieldset(h, {
      id: h.props.id,
      legend: 'Contact details',
      description: 'Use an address you check regularly.',
      className: 'w-full max-w-xs',
      props: { disabled: h.props.disabled },
      content: Input(h, {
        id: `${h.props.id}-email`,
        label: 'Email address',
        element: h.input.attrs({
          type: 'email',
          placeholder: 'you@example.com',
        }),
        props: { value: model.email },
        onUpdate: ({ value }) => Message.ChangedEmail({ value }),
      }),
    }),
})

const view =
  (disabled: boolean): DocsExampleImplementation['view'] =>
  (h, context) =>
    ContactDetails(h, {
      key: context.idPrefix,
      props: { id: context.idPrefix, disabled },
    })

const source = (disabled: boolean) =>
  exampleApplicationSource({
    imports: `import { UiSchema } from '@effect/ui'
import { Fieldset, Input } from '@/ui/effect/ui'`,
    state: {
      declarations: `const Message = UiSchema.TaggedEnum({ ChangedEmail: { value: Schema.String } })`,
      model: 'Schema.Struct({ email: Schema.String })',
      message: 'Message',
      init: `() => ({ email: '' })`,
      update: '{ ChangedEmail: ($, { value }) => $.evolve({ email: value }) }',
    },
    body: `Fieldset(h, {
  id: 'contact',
  legend: 'Contact details',
  description: 'Use an address you check regularly.',
  className: 'w-full max-w-xs',
  props: { disabled: ${String(disabled)} },
  content: Input(h, {
    id: 'contact-email',
    label: 'Email address',
    element: h.input.attrs({ type: 'email', placeholder: 'you@example.com' }),
    props: { value: model.email },
    onUpdate: ({ value }) => Message.ChangedEmail({ value }),
  }),
})`,
  })

export const componentDocs = defineComponentDocs({
  usage: `import { Fieldset } from '@/ui/effect/ui'\n\nFieldset(h, { id, legend, content, props })`,
  examples: [
    { title: 'Basic', view: view(false), source: source(false) },
    { title: 'Disabled', view: view(true), source: source(true) },
  ],
})

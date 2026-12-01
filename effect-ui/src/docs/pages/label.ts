import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { Checkbox, Label } from '#components'
import { defineComponentDocs, type DocsExampleImplementation } from '../types'
import { paymentSource, paymentView } from './field'
import { exampleApplicationSource } from './source'

const termsLabel = (rtl: boolean) =>
  rtl ? 'قبول الشروط والأحكام' : 'Accept terms and conditions'

const Message = UiSchema.TaggedEnum({
  ToggledTerms: { checked: Schema.Boolean },
})
const TermsDemo = Html.component({
  name: 'DocsLabelTerms',
  props: Schema.Struct({ rtl: Schema.Boolean, id: Schema.String }),
  model: Schema.Struct({ checked: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ checked: false }),
  update: { ToggledTerms: ($, { checked }) => $.evolve({ checked }) },
  view: (h, model) => {
    const { id, rtl } = h.props
    return h.div
      .class('flex items-center gap-2')
      .attrs({ dir: rtl ? 'rtl' : undefined })
      .children(
        Checkbox(h, {
          key: id,
          id,
          ariaLabel: termsLabel(rtl),
          props: { checked: model.checked },
          onEmit: {
            Toggled: ({ checked }) => Message.ToggledTerms({ checked }),
          },
        }),
        Label(h, { for: id }).children(termsLabel(rtl)),
      )
  },
})

const terms =
  (rtl: boolean): DocsExampleImplementation['view'] =>
  (h, context) =>
    TermsDemo(h, {
      key: `${context.idPrefix}-${rtl ? 'rtl' : 'basic'}`,
      props: { rtl, id: `${context.idPrefix}-terms-checkbox` },
    })

const source = (rtl: boolean) =>
  exampleApplicationSource({
    imports: `import { UiSchema } from '@effect/ui'
import { Checkbox, Label } from '@/ui/effect/ui'`,
    state: {
      declarations: `const Message = UiSchema.TaggedEnum({
  Toggled: { checked: Schema.Boolean },
})`,
      model: 'Schema.Struct({ checked: Schema.Boolean })',
      message: 'Message',
      init: '() => ({ checked: false })',
      update: '{ Toggled: ($, { checked }) => $.evolve({ checked }) }',
    },
    body: `h.div.class('flex items-center gap-2')${rtl ? ".attr('dir', 'rtl')" : ''}.children(
  Checkbox(h, {
    id: 'terms',
    ariaLabel: '${termsLabel(rtl)}',
    props: { checked: model.checked },
    onEmit: { Toggled: ({ checked }) => Message.Toggled({ checked }) },
  }),
  Label(h, { for: 'terms' }).children('${termsLabel(rtl)}'),
)`,
  })

export const componentDocs = defineComponentDocs({
  usage: `import { Label } from '@/ui/effect/ui'

Label(h, { for: 'field-id' }).children('Field label')`,
  examples: [
    { title: 'Basic', view: terms(false), source: source(false) },
    { title: 'Label in Field', view: paymentView, source: paymentSource },
    { title: 'RTL', view: terms(true), source: source(true) },
  ],
})

import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { Icon } from '#components'

import './landing-comparison.css'

const Message = UiSchema.TaggedEnum({ Changed: { value: Schema.String } })

export const LandingComparison = Html.component({
  name: 'LandingBoardComparison',
  model: Schema.Struct({ percent: Schema.Number }),
  message: Message,
}).make({
  init: () => ({ percent: 50 }),
  update: {
    Changed: ($, { value }) => $.evolve({ percent: Number(value) }),
  },
  view: (h, { percent }) =>
    h.div
      .class('landing-comparison')
      .attr('id', 'comparison')
      .style({ '--comparison-position': `${percent}%` })
      .children(
        h.img.class('landing-comparison-original').attrs({
          src: '/comparison/shadcn-board.png',
          alt: 'shadcn/ui Create board',
          loading: 'lazy',
          width: '3000',
          height: '2308',
          draggable: 'false',
        }),
        h.div.class('landing-comparison-overlay').children(
          h.img.attrs({
            src: '/comparison/effect-ui-board.png',
            alt: 'CreaseUI Create board on Effect UI',
            loading: 'lazy',
            draggable: 'false',
          }),
        ),
        h.span
          .class('landing-comparison-label left-3')
          .children('crease/ui (Effect UI)'),
        h.span
          .class('landing-comparison-label right-3')
          .children('shadcn/ui (React)'),
        h.div
          .class('landing-comparison-divider')
          .attr('aria-hidden', 'true')
          .children(
            h.span
              .class('landing-comparison-handle')
              .children(Icon(h, { name: 'arrow-left-right', size: 'sm' })),
          ),
        h.input
          .class('landing-comparison-input')
          .attrs({
            type: 'range',
            min: '0',
            max: '100',
            step: '1',
            'aria-label': 'Comparison slider between crease/ui and shadcn/ui',
            'aria-valuetext': `${percent}% CreaseUI, ${100 - percent}% shadcn/ui`,
          })
          .value(String(percent))
          .on('input', ({ value }) => Message.Changed({ value })),
      ),
})

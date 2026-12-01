import type { View } from '@effect/ui'
import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import {
  Button,
  Form,
  Heading,
  Icon,
  Input,
  Link,
  Text,
  VStack,
} from '#components'
import type { DocsMessage } from '../types'

const InviteMessage = UiSchema.TaggedEnum({
  Edited: { email: Schema.String },
  Submitted: {},
})

const InvitePreview = Html.component({
  name: 'EffectLintInvitePreview',
  props: Schema.Struct({ id: Schema.String, bad: Schema.Boolean }),
  model: Schema.Struct({ email: Schema.String, submitted: Schema.Boolean }),
  message: InviteMessage,
}).make({
  init: () => ({ email: '', submitted: false }),
  update: {
    Edited: ($, { email }) => $.evolve({ email, submitted: false }),
    Submitted: $ => $.evolve({ submitted: true }),
  },
  view: (h, model) =>
    h.div.class('lint-invite').children(
      Form(h, {
        element: h.form.attr('id', h.props.id),
        validate: true,
        onSubmit: () => InviteMessage.Submitted(),
        children: [
          Input(h, {
            id: `${h.props.id}-email`,
            label: 'Email address',
            element: h.input.attrs({
              type: 'email',
              name: 'email',
              required: '',
            }),
            props: { value: model.email },
            onUpdate: ({ value }) => InviteMessage.Edited({ email: value }),
          }),
        ],
      }),
      Button(h, { type: 'submit' })
        .attr('form', h.props.bad ? `${h.props.id}-missing` : h.props.id)
        .children('Send invite'),
      h.p
        .attr('role', 'status')
        .children(model.submitted ? 'Invitation submitted.' : ''),
    ),
})

const avatar =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"><rect width="160" height="90" fill="#0ea5e9"/><circle cx="80" cy="45" r="22" fill="#fbbf24"/><rect x="20" y="60" width="120" height="30" fill="#0c4a6e"/></svg>',
  )

export const lintPreview = (
  h: Html.H<DocsMessage>,
  id: string,
  rule: string,
  bad: boolean,
): View.Input<DocsMessage> => {
  const button = (label: string, variant?: 'outline' | 'destructive') =>
    Button(h, variant === undefined ? {} : { variant }).children(label)
  const rawButton = (label: string) =>
    h.button.attrs({ type: 'button' }).children(label)
  const copy = (label: string) => Text(h, { children: [label] })
  const demo = (kind: string, ...children: View.Input<DocsMessage>[]) =>
    h.div.class(`lint-demo lint-demo-${kind}`).children(...children)
  const note = (label: string) => h.p.class('lint-demo-caption').children(label)
  const rows = Array.from({ length: 6 }, (_, index) =>
    h.p.children(`Item ${index + 1}`),
  )
  switch (rule) {
    case 'no-raw-controls':
      return bad ? rawButton('Save changes') : button('Save changes')
    case 'no-raw-composition':
      return bad
        ? h.div
            .class('lint-raw-type')
            .children(
              h.h2.children('Billing'),
              h.p.children('Manage your plan.'),
            )
        : VStack(h, {
            gap: 2,
            children: [
              Heading(h, { level: 2, children: ['Billing'] }),
              copy('Manage your plan.'),
            ],
          })
    case 'no-unapproved-renderer':
      return bad ? rawButton('Delete') : button('Delete', 'outline')
    case 'no-application-styles':
      return bad
        ? rawButton('Continue').style({ color: 'red', padding: '13px' })
        : button('Continue', 'outline')
    case 'component-contract':
      return id === 'layout-padding'
        ? bad
          ? Button(h, { className: 'lint-demo-button-padding' }).children(
              'Continue',
            )
          : VStack(h, {
              padding: 6,
              align: 'start',
              children: [button('Continue')],
            })
        : button('Upgrade', bad ? undefined : 'outline')
    case 'no-unverifiable-ui':
      return button('Save', bad ? undefined : 'outline')
    case 'form-association':
      return InvitePreview(h, {
        key: `${id}-${bad}`,
        props: { id: `lint-${id}-${bad}`, bad },
      })
    case 'no-native-glyphs':
      return id.startsWith('arrow-')
        ? Link(h, {
            href: '/docs/getting-started',
            children: bad
              ? ['Continue to installation →']
              : [
                  'Continue to installation',
                  Icon(h, { name: 'arrow-right', size: 'sm' }),
                ],
          })
        : Button(h).children(
            bad ? undefined : Icon(h, { name: 'rocket', size: 'sm' }),
            bad ? '🚀 Deploy now' : 'Deploy now',
          )
    case 'no-component-restyle':
      return bad
        ? Button(h, { className: 'lint-demo-button-color' }).children(
            'Cancel plan',
          )
        : button('Cancel plan', 'destructive')
    case 'require-static-class':
      return bad
        ? Button(h, { className: 'mt-6' }).children('Cancel plan')
        : button('Cancel plan', 'destructive')
    case 'no-foldkit-inline-style':
    case 'no-raw-colors':
    case 'pleat-prop-limits':
      return demo(bad ? 'fixed-color' : 'theme-color', copy('Payment failed'))
    case 'stylex-component-contract':
      return demo(bad ? 'contract-bad' : 'contract-good', button('Continue'))
    case 'no-stylex-escape':
    case 'prefer-composition-primitives':
      return bad ? h.span.children('Revenue') : copy('Revenue')
    case 'no-arbitrary-values':
      return demo(bad ? 'arbitrary-size' : 'scale-size', '!')
    case 'defensive-prefer-overflow-auto':
      return demo(bad ? 'scroll-always' : 'scroll-when-needed', 'Nav items')
    case 'defensive-no-space-between-wrap':
      return demo(
        bad ? 'wrap-apart' : 'wrap-gap',
        ...['Filter', 'Assigned', 'Last 7 days', 'Actions'].map(label =>
          h.span.children(label),
        ),
      )
    case 'defensive-auto-fill-not-fit':
      return demo(
        bad ? 'auto-fit' : 'auto-fill',
        h.span.children('A'),
        h.span.children('B'),
      )
    case 'defensive-hover-media':
      return demo(
        bad ? 'unguarded-hover' : 'guarded-hover',
        h.a.attr('href', '/docs/getting-started').children('Docs'),
      )
    case 'defensive-bg-image-fallback':
      return demo(bad ? 'hero-no-fallback' : 'hero-fallback', 'Release notes')
    case 'defensive-background-repeat':
      return demo(bad ? 'background-repeat' : 'background-once', 'Crease')
    case 'defensive-css-var-fallback':
      return demo(
        bad ? 'offset-missing' : 'offset-fallback',
        h.span.children('Banner'),
      )
    case 'defensive-flex-min-size':
      return demo(
        'truncate-row',
        h.span
          .class(bad ? 'lint-truncate-bad' : 'lint-truncate-good')
          .children('A very long section title'),
        h.span.children('Edit'),
      )
    case 'defensive-image-object-fit':
      return h.img
        .class(bad ? 'lint-avatar' : 'lint-avatar lint-avatar-covered')
        .attrs({ src: avatar, alt: 'Landscape artwork' })
    case 'defensive-input-font-size':
      return h.input
        .class(bad ? 'lint-search-small' : 'lint-search-normal')
        .attrs({
          'aria-label': 'Search',
          placeholder: 'Search',
          type: 'search',
        })
    case 'defensive-sticky-grid-align':
      return demo(
        bad ? 'sticky-stretch' : 'sticky-start',
        h.aside.children('Nav'),
        h.div.children(rows),
      )
    case 'defensive-overscroll-contain':
      return demo(
        'scroll-passthrough',
        h.div
          .class(bad ? 'lint-scroll-leak' : 'lint-scroll-contained')
          .children(rows),
        note('Scroll the inner list to its end.'),
        h.div.children(rows),
      )
    case 'defensive-prefer-min-size':
      return demo(
        bad ? 'clipped-sidebar' : 'expanding-sidebar',
        'A much longer sidebar translation',
      )
    case 'defensive-scrollbar-gutter':
      return demo(bad ? 'shifting-root' : 'stable-root', ...rows)
    case 'css':
      return bad
        ? Button(h, { className: 'lint-demo-button-color' }).children(
            'Save changes',
          )
        : button('Save changes', 'destructive')
    case 'theme':
      return demo(bad ? 'border-broken' : 'border-themed', 'Panel')
    case 'doctor':
      return h.span
        .class(bad ? 'lint-badge-unregistered' : 'lint-badge-registered')
        .children('Badge')
    case 'scope':
      return bad ? rawButton('Save changes') : button('Save changes')
    default:
      throw new Error(`Unrecognized lint preview: ${rule}/${id}`)
  }
}

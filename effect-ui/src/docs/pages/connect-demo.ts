import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { Connect, Connection } from '../../behaviors/connect'

const points = {
  'prompt:out': { x: 20, y: (100 * 60) / 220 },
  'context:out': { x: 20, y: (100 * 160) / 220 },
  'answer:in': { x: 80, y: (100 * 60) / 220 },
  'summary:in': { x: 80, y: (100 * 160) / 220 },
} satisfies Record<string, { x: number; y: number }>
const keys = Object.keys(points) as Array<keyof typeof points>
const pairs = keys.flatMap(from =>
  from.endsWith(':out')
    ? keys.filter(to => to.endsWith(':in')).map(to => ({ from, to }))
    : [],
)
const label = (key: string) => key.replace(':', ' ')

const Message = UiSchema.TaggedEnum({
  Connected: Connection.fields,
  Canceled: { from: Schema.String },
})

export const ConnectDemo = Html.component({
  name: 'DocsConnect',
  model: Schema.Struct({
    edges: Schema.Array(Connection),
    announcement: Schema.String,
  }),
  message: Message,
}).make({
  init: () => ({ edges: [], announcement: '' }),
  update: {
    Connected: ($, { from, to }) => {
      if ($.model.edges.some(edge => edge.from === from && edge.to === to)) {
        return $.evolve({ announcement: 'Those ports are already connected.' })
      }
      return $.evolve({
        edges: [...$.model.edges, { from, to }],
        announcement: `Connected ${label(from)} to ${label(to)}.`,
      })
    },
    Canceled: ($, { from }) =>
      $.evolve({ announcement: `Connection from ${label(from)} canceled.` }),
  },
  view: (h, model) => {
    const line = (
      key: string,
      from: { readonly x: number; readonly y: number },
      to: { readonly x: number; readonly y: number },
      draft = false,
    ) =>
      h
        .el('line')
        .key(key)
        .attrs({
          x1: `${from.x}%`,
          y1: `${from.y}%`,
          x2: `${to.x}%`,
          y2: `${to.y}%`,
          stroke: 'currentColor',
          'stroke-width': '2',
          'stroke-dasharray': draft ? '5 5' : undefined,
          'data-slot': draft ? 'connect-draft' : 'connect-edge',
        })
    return h.div.class('w-full').children(
      h.p
        .class('m-0 text-base')
        .children(
          'Drag an output to an input. Or Tab to an output, press Enter, use arrows, then Enter. Escape or Tab cancels.',
        ),
      Connect(h, {
        props: { pairs },
        onEmit: {
          RequestedConnection: ({ from, to }) =>
            Message.Connected({ from, to }),
          Canceled: ({ from }) => Message.Canceled({ from }),
        },
        view: ({ root, port, draft }) => {
          const pointOf = (key: string) => points[key as keyof typeof points]
          const announcement =
            draft === null
              ? model.announcement
              : draft.to === null
                ? `Connecting from ${label(draft.from)}. Use the arrow keys to choose a port.`
                : `To ${label(draft.to)}.`
          return root(
            h.div
              .class('relative aspect-[20/11] w-full max-w-100 select-none')
              .attrs({
                role: 'group',
                'aria-label':
                  'Connect outputs on the left to inputs on the right',
              }),
          ).children(
            h
              .el('svg')
              .attrs({
                class: 'pointer-events-none absolute inset-0 size-full',
                xmlns: 'http://www.w3.org/2000/svg',
                'aria-hidden': 'true',
              })
              .children(
                ...model.edges.map(({ from, to }) =>
                  line(`${from}-${to}`, pointOf(from), pointOf(to)),
                ),
                draft === null
                  ? undefined
                  : line('draft', pointOf(draft.from), draft.point, true),
              ),
            ...keys.map(key => {
              const { x, y } = points[key]
              return h.div
                .key(key)
                .class('absolute')
                .style({ left: `${x}%`, top: `${y}%` })
                .children(
                  port(
                    h.button
                      .class(
                        'absolute top-0 left-0 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring data-[connect=Target]:ring-4 data-[connect=Target]:ring-ring/60',
                      )
                      .style({ touchAction: 'none' })
                      .attrs({ type: 'button', 'aria-label': label(key) }),
                    key,
                  ),
                  h.span
                    .class(
                      'pointer-events-none absolute top-[18px] left-0 w-24 -translate-x-1/2 text-center text-xs text-foreground',
                    )
                    .attr('aria-hidden', 'true')
                    .children(label(key)),
                )
            }),
            h.p
              .class('sr-only')
              .attrs({ 'aria-live': 'assertive', 'aria-atomic': 'true' })
              .children(announcement),
          )
        },
      }),
      h.p
        .class('m-0 text-base')
        .children(`Saved connections: ${model.edges.length}`),
    )
  },
})

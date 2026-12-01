import { UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import { Button, Checkbox, Icon, Input, Table, Textarea } from '#components'

const mail = [
  [
    'nora',
    'Nora Patel',
    'nora@lumen.supply',
    'Re: Q4 restock forecast',
    'Today · 9:41 AM',
    'Forecast file is attached. The supplier moved the fleece line up two weeks. I can hold the allocation if the ops team confirms the extra dock time by Thursday.',
  ],
  [
    'ops',
    'Ops Bot',
    'ops@atlas.dev',
    'Deploy finished: storefront v2.31',
    'Today · 9:12 AM',
    'Storefront v2.31 deployed to production at 09:08. All 42 checks passed. Canary traffic is holding at 10%.',
  ],
  [
    'kofi',
    'Kofi Mensah',
    'kofi@adlergoods.com',
    'Invoice #2184 paid',
    'Yesterday · 4:22 PM',
    'Invoice #2184 for $2,184.00 was paid this afternoon. The order moved to fulfillment.',
  ],
  [
    'priya',
    'Priya Nair',
    'priya@fieldnotes.co',
    'Question about the trade program',
    'Yesterday · 11:03 AM',
    'Do we still get the Q4 tier pricing if we split the order across two warehouses?',
  ],
  [
    'liam',
    'Liam Ortiz',
    'liam@depotline.io',
    'Dock schedule for October',
    'Monday · 8:15 AM',
    'Dock 2 is reserved October 6–9 for the fleece delivery. Can you confirm the truck count?',
  ],
] as const
const threads = mail.map(([id, sender, address, subject, date, body]) => ({
  id,
  sender,
  address,
  subject,
  date,
  body,
}))
const filters = ['All', 'Unread', 'Starred', 'Archive'] as const
const Filter = Schema.Literals(filters)
const Events = UiSchema.TaggedEnum({
  ToggledSidebar: { mobile: Schema.Boolean },
})
const Message = UiSchema.TaggedEnum({
  ToggledSidebar: { mobile: Schema.Boolean },
  Filtered: { filter: Filter },
  Searched: { value: Schema.String },
  Reversed: {},
  Opened: { id: Schema.String },
  Selected: { ids: Schema.Array(Schema.String), checked: Schema.Boolean },
  Starred: { id: Schema.String },
  Archived: { ids: Schema.Array(Schema.String) },
  Replied: { value: Schema.String },
  SentReply: {},
})

export const ShowcaseInbox = Html.component({
  name: 'ShowcaseInbox',
  model: Schema.Struct({
    filter: Filter,
    query: Schema.String,
    reversed: Schema.Boolean,
    active: Schema.String,
    selected: Schema.Array(Schema.String),
    starred: Schema.Array(Schema.String),
    unread: Schema.Array(Schema.String),
    archived: Schema.Array(Schema.String),
    reply: Schema.String,
    replies: Schema.Record(Schema.String, Schema.Array(Schema.String)),
  }),
  message: Message,
  events: Events,
}).make({
  init: () => ({
    filter: 'All',
    query: '',
    reversed: false,
    active: 'nora',
    selected: [],
    starred: ['nora', 'priya'],
    unread: ['nora', 'ops', 'priya'],
    archived: [],
    reply: '',
    replies: {},
  }),
  update: {
    ToggledSidebar: ($, event) => $.emit(event),
    Filtered: ($, { filter }) => $.evolve({ filter }),
    Searched: ($, { value }) => $.evolve({ query: value }),
    Reversed: $ => $.evolve({ reversed: !$.model.reversed }),
    Opened: ($, { id }) =>
      $.evolve({
        active: id,
        reply: '',
        unread: $.model.unread.filter(key => key !== id),
      }),
    Selected: ($, { ids, checked }) =>
      $.evolve({
        selected: checked
          ? [...new Set([...$.model.selected, ...ids])]
          : $.model.selected.filter(id => !ids.includes(id)),
      }),
    Starred: ($, { id }) =>
      $.evolve({
        starred: $.model.starred.includes(id)
          ? $.model.starred.filter(key => key !== id)
          : [...$.model.starred, id],
      }),
    Archived: ($, { ids }) =>
      $.evolve({
        archived:
          $.model.filter === 'Archive'
            ? $.model.archived.filter(id => !ids.includes(id))
            : [...new Set([...$.model.archived, ...ids])],
        selected: $.model.selected.filter(id => !ids.includes(id)),
      }),
    Replied: ($, { value }) => $.evolve({ reply: value }),
    SentReply: $ => {
      const { reply, active, replies } = $.model
      return reply.trim() === ''
        ? $
        : $.evolve({
            reply: '',
            replies: {
              ...replies,
              [active]: [...(replies[active] ?? []), reply.trim()],
            },
          })
    },
  },
  view: (h, model) => {
    const matches = threads.filter(
      thread =>
        (model.filter === 'Archive') === model.archived.includes(thread.id) &&
        (model.filter !== 'Unread' || model.unread.includes(thread.id)) &&
        (model.filter !== 'Starred' || model.starred.includes(thread.id)) &&
        `${thread.sender} ${thread.subject}`
          .toLowerCase()
          .includes(model.query.trim().toLowerCase()),
    )
    const visible = model.reversed ? [...matches].reverse() : matches
    const selectedCount = visible.filter(thread =>
      model.selected.includes(thread.id),
    ).length
    const active = threads.find(thread => thread.id === model.active)
    const activeVisible =
      active !== undefined &&
      (model.filter === 'Archive') === model.archived.includes(active.id)
    const checkbox = (
      id: string,
      label: string,
      ids: readonly string[],
      checked: boolean,
      indeterminate = false,
    ) =>
      Checkbox(h, {
        id: `inbox-${id}`,
        key: id,
        ariaLabel: label,
        props: { checked, indeterminate, disabled: ids.length === 0 },
        onEmit: {
          Toggled: ({ checked }) => Message.Selected({ ids, checked }),
        },
      })
    const sidebar = (mobile: boolean) =>
      Button(h, {
        variant: 'ghost',
        size: 'icon-sm',
        className: mobile ? 'md:hidden' : 'hidden md:inline-flex',
        onPress: Message.ToggledSidebar({ mobile }),
      })
        .attr('aria-label', 'Toggle Sidebar')
        .children(Icon(h, { name: 'panel-left', size: 'sm' }))
    const archiveLabel = model.filter === 'Archive' ? 'Restore' : 'Archive'
    return h.div
      .class('grid min-w-0')
      .attr('data-showcase-block', 'inbox')
      .children(
        h.header
          .class(
            'flex flex-wrap items-center justify-between gap-3 border-b p-4',
          )
          .children(
            h.div
              .class('flex items-center gap-2')
              .children(
                sidebar(true),
                sidebar(false),
                h.h1.class('font-semibold').children('Inbox'),
              ),
            Input(h, {
              id: 'inbox-search',
              element: h.input.attrs({
                type: 'search',
                'aria-label': 'Search mail',
                placeholder: 'Search mail…',
              }),
              props: { value: model.query },
              onUpdate: ({ value }) => Message.Searched({ value }),
            }),
          ),
        h.div
          .class(
            'grid min-w-0 items-start gap-4 p-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]',
          )
          .children(
            h.section
              .class('grid min-w-0 gap-4 rounded-xl border bg-card p-3 sm:p-4')
              .children(
                h.h2.class('font-semibold').children('Messages'),
                h.div.class('flex flex-wrap items-center gap-1.5').children(
                  filters.map(filter =>
                    Button(h, {
                      variant: model.filter === filter ? 'secondary' : 'ghost',
                      size: 'sm',
                      onPress: Message.Filtered({ filter }),
                    })
                      .attr(
                        'aria-pressed',
                        model.filter === filter ? 'true' : 'false',
                      )
                      .children(filter),
                  ),
                  Button(h, {
                    variant: 'outline',
                    size: 'sm',
                    onPress: Message.Reversed(),
                  }).children(model.reversed ? 'Oldest first' : 'Newest first'),
                ),
                Table(h, {
                  ariaLabel: 'Messages',
                  className:
                    'table-fixed [&_th:first-child]:w-9 [&_td]:whitespace-normal',
                  children: table => [
                    table.header({
                      children: [
                        table.row({
                          children: [
                            table.head({
                              children: [
                                checkbox(
                                  'all',
                                  'Select all visible messages',
                                  visible.map(thread => thread.id),
                                  visible.length > 0 &&
                                    selectedCount === visible.length,
                                  selectedCount > 0 &&
                                    selectedCount < visible.length,
                                ),
                              ],
                            }),
                            table.head({ children: ['Subject'] }),
                            table.head({
                              className: 'hidden w-28 sm:table-cell',
                              children: ['Received'],
                            }),
                          ],
                        }),
                      ],
                    }),
                    table.body({
                      children:
                        visible.length === 0
                          ? [
                              table.row({
                                children: [
                                  table.cell({
                                    colspan: 3,
                                    className:
                                      'py-6 text-center text-muted-foreground',
                                    children: ['No messages'],
                                  }),
                                ],
                              }),
                            ]
                          : visible.map(thread =>
                              table.row({
                                selected: model.selected.includes(thread.id),
                                children: [
                                  table.cell({
                                    children: [
                                      checkbox(
                                        thread.id,
                                        `Select ${thread.subject}`,
                                        [thread.id],
                                        model.selected.includes(thread.id),
                                      ),
                                    ],
                                  }),
                                  table.cell({
                                    children: [
                                      h.button
                                        .class(
                                          'grid w-full min-w-0 gap-1 rounded-md p-1 text-start hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring',
                                        )
                                        .attrs({
                                          type: 'button',
                                          'aria-current':
                                            model.active === thread.id
                                              ? 'true'
                                              : undefined,
                                        })
                                        .on(
                                          'click',
                                          Message.Opened({ id: thread.id }),
                                        )
                                        .children(
                                          h.span
                                            .class(
                                              'text-xs text-muted-foreground',
                                            )
                                            .children(thread.sender),
                                          h.span
                                            .class('wrap-anywhere font-medium')
                                            .children(thread.subject),
                                        ),
                                    ],
                                  }),
                                  table.cell({
                                    className:
                                      'hidden text-xs text-muted-foreground sm:table-cell',
                                    children: [thread.date.split(' · ')[0]],
                                  }),
                                ],
                              }),
                            ),
                    }),
                  ],
                }),
                h.div
                  .class('flex flex-wrap items-center justify-between gap-2')
                  .children(
                    h.p
                      .class('text-xs text-muted-foreground')
                      .attr('role', 'status')
                      .children(`${model.selected.length} selected`),
                    Button(h, {
                      variant: 'outline',
                      size: 'sm',
                      disabled: model.selected.length === 0,
                      onPress: Message.Archived({ ids: model.selected }),
                    }).children(`${archiveLabel} selected`),
                  ),
              ),
            h.section
              .class('grid min-w-0 gap-4 rounded-xl border bg-card p-4')
              .children(
                h.h2.class('font-semibold').children('Message'),
                activeVisible
                  ? [
                      h.div
                        .class('flex min-w-0 flex-wrap items-center gap-2')
                        .children(
                          h.div
                            .class('min-w-0 flex-1 wrap-anywhere')
                            .children(
                              h.p.class('font-medium').children(active.sender),
                              h.p
                                .class('text-xs text-muted-foreground')
                                .children(active.address),
                            ),
                          Button(h, {
                            variant: 'ghost',
                            size: 'sm',
                            onPress: Message.Starred({ id: active.id }),
                          })
                            .attr(
                              'aria-pressed',
                              model.starred.includes(active.id)
                                ? 'true'
                                : 'false',
                            )
                            .children('Star'),
                          Button(h, {
                            variant: 'outline',
                            size: 'sm',
                            onPress: Message.Archived({ ids: [active.id] }),
                          }).children(archiveLabel),
                        ),
                      h.div
                        .class('grid gap-2 border-t pt-4')
                        .children(
                          h.h3
                            .class('wrap-anywhere font-semibold')
                            .children(active.subject),
                          h.p
                            .class('text-xs text-muted-foreground')
                            .children(active.date),
                          h.p
                            .class('text-sm leading-relaxed')
                            .children(active.body),
                          ...(model.replies[active.id] ?? []).map(reply =>
                            h.p
                              .class(
                                'wrap-anywhere rounded-md bg-muted p-3 text-sm',
                              )
                              .children(reply),
                          ),
                        ),
                      Textarea(h, {
                        id: 'inbox-reply',
                        element: h.textarea.attrs({
                          'aria-label': 'Reply',
                          placeholder: `Reply to ${active.sender.split(' ')[0]}…`,
                        }),
                        value: model.reply,
                        onInput: value => Message.Replied({ value }),
                      }),
                      Button(h, {
                        onPress: Message.SentReply(),
                        disabled: model.reply.trim() === '',
                        className: 'justify-self-end',
                      }).children('Send reply'),
                    ]
                  : h.p
                      .class('text-sm text-muted-foreground')
                      .children('Open a message to read it.'),
              ),
          ),
      )
  },
})

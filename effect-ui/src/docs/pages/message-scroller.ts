import { Command, Mount, UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Effect, Queue, Schema, Stream } from 'effect'

import { Bubble, Button, MessageScroller } from '#components'
import {
  defineComponentDocs,
  type DocsExampleImplementation,
  type DocsMessage,
} from '../types'
import { exampleApplicationSource } from './source'
import './message-scroller.css'

const ChatRow = Schema.Struct({
  id: Schema.Int,
  role: Schema.Literals(['assistant', 'user', 'marker']),
  text: Schema.String,
})
type ChatRow = typeof ChatRow.Type
const chat: readonly ChatRow[] = [
  { id: 1, role: 'assistant', text: 'Hey — welcome to the thread.' },
  { id: 2, role: 'user', text: 'Can you summarize the release notes?' },
  {
    id: 3,
    role: 'assistant',
    text: 'Sure — highlights are auth, theming, and the new chart kit.',
  },
  { id: 4, role: 'user', text: 'Any breaking changes?' },
  {
    id: 5,
    role: 'assistant',
    text: 'Two: the renamed Button size tokens and strict listbox typing.',
  },
  { id: 6, role: 'marker', text: 'Marcus joined the chat' },
  { id: 7, role: 'user', text: 'Does the calendar support RTL?' },
  {
    id: 8,
    role: 'assistant',
    text: 'Yes — pass direction rtl and the mirrored keys follow.',
  },
  { id: 9, role: 'user', text: 'Nice. Last one — how do I persist the theme?' },
  {
    id: 10,
    role: 'assistant',
    text: 'Write the resolved theme to localStorage on every change.',
  },
]

const history: readonly ChatRow[] = [
  { id: -4, role: 'assistant', text: 'Earlier context: kicking things off.' },
  { id: -3, role: 'user', text: 'Did anyone open the RFC yet?' },
  { id: -2, role: 'assistant', text: 'Yes — review comments are in.' },
  { id: -1, role: 'marker', text: 'History loaded' },
]
const sentRows = [
  { role: 'user', text: 'Thanks — that covers it.' },
  {
    role: 'assistant',
    text: 'Anytime — and for next time: the changelog lives under docs/releases, the migration guide covers the Button tokens, and the theme snippet is in the README. Ping me if the upgrade surfaces anything odd.',
  },
] as const
const memberRows = [
  { role: 'marker', text: 'Priya joined the chat' },
  {
    role: 'assistant',
    text: 'Welcome, Priya — quick recap: we are shipping the release tomorrow, the Button size tokens were renamed, listbox typing is now strict, and RTL support is on by default in the calendar. The full notes are pinned above.',
  },
] as const
const streamChunks = [
  'Streaming',
  ' tokens',
  ' land',
  ' chunk',
  ' by',
  ' chunk…',
]

const ScrollState = Schema.Struct({
  top: Schema.Number,
  height: Schema.Number,
  following: Schema.Boolean,
  hasNew: Schema.Boolean,
})
const Message = UiSchema.TaggedEnum({
  PressedAction: {},
  JumpedTo: { id: Schema.Int },
  StreamedChunk: { step: Schema.Int },
  ObservedViewport: {
    top: Schema.Number,
    height: Schema.Number,
    visible: Schema.Array(Schema.Int),
  },
  Measured: { following: Schema.Boolean, hasNew: Schema.Boolean },
})
type Message = typeof Message.Type

const findViewport = (root: HTMLElement | null) =>
  root?.querySelector<HTMLElement>('[data-slot="message-scroller-viewport"]') ??
  null

const ScrollToRow = Command.make(
  'ScrollDocsMessageScroller',
  {
    args: {
      scrollerId: Schema.String,
      rowId: Schema.Int,
      offset: Schema.Number,
      smooth: Schema.Boolean,
    },
    mode: 'switch',
  },
  ({ scrollerId, rowId, offset, smooth }) =>
    Effect.promise(
      () =>
        new Promise<void>(resolve => {
          requestAnimationFrame(() => {
            const viewport = findViewport(document.getElementById(scrollerId))
            const row = viewport?.querySelector<HTMLElement>(
              `[data-message-id="${rowId}"]`,
            )
            if (viewport !== null && row !== null && row !== undefined) {
              const top =
                viewport.scrollTop +
                row.getBoundingClientRect().top -
                viewport.getBoundingClientRect().top +
                offset
              viewport.scrollTo({
                top,
                behavior:
                  smooth &&
                  !matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'smooth'
                    : 'instant',
              })
            }
            resolve()
          })
        }),
    ),
)

const NextChunk = Command.make(
  'StreamDocsMessageScroller',
  { args: { step: Schema.Int }, mode: 'switch' },
  ({ step }) =>
    Effect.as(Effect.sleep('180 millis'), Message.StreamedChunk({ step })),
)

const TrackViewport = Mount.makeStream(
  'TrackDocsMessageScrollerViewport',
  { args: {} },
  (root: HTMLDivElement) =>
    Stream.callback<Message>(queue =>
      Effect.gen(function* () {
        const viewport = findViewport(root)
        if (viewport === null) return yield* Effect.never
        const measure = () => {
          const frame = viewport.getBoundingClientRect()
          const visible = [
            ...viewport.querySelectorAll<HTMLElement>('[data-message-id]'),
          ]
            .filter(row => {
              const bounds = row.getBoundingClientRect()
              return bounds.bottom > frame.top && bounds.top < frame.bottom
            })
            .map(row => Number(row.dataset['messageId']))
          Queue.offerUnsafe(
            queue,
            Message.ObservedViewport({
              top: Math.round(viewport.scrollTop),
              height: viewport.scrollHeight,
              visible,
            }),
          )
        }
        const observer = new ResizeObserver(measure)
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            observer.observe(viewport)
            viewport.addEventListener('scroll', measure, { passive: true })
            measure()
          }),
          () =>
            Effect.sync(() => {
              observer.disconnect()
              viewport.removeEventListener('scroll', measure)
            }),
        )
        return yield* Effect.never
      }),
    ),
)

const chatRow = (h: Html.H<Message>, message: ChatRow, animated: boolean) =>
  h.div
    .key(String(message.id))
    .attrs({ 'data-message-id': String(message.id) })
    .class(animated ? 'docs-message-scroller-entry' : undefined)
    .children(
      message.role === 'marker'
        ? h.p
            .class('text-center text-xs text-muted-foreground')
            .children(message.text)
        : Bubble(h, {
            ...(message.role === 'user' ? { align: 'end' as const } : {}),
            children: [message.text],
          }),
    )
const actionLabel = (kind: string) => {
  if (kind === 'group') return 'Marcus joins the chat'
  if (kind === 'live') return 'Start streaming'
  if (kind === 'loading') return 'Load earlier messages'
  if (kind === 'jump') return 'Jump to the last turn'
  return 'Send message'
}
const hasToolbar = (kind: string) =>
  [
    'anchoring',
    'group',
    'context',
    'live',
    'loading',
    'animating',
    'jump',
  ].includes(kind)
const Preview = Html.component({
  name: 'DocsMessageScrollerExample',
  props: Schema.Struct({ id: Schema.String, kind: Schema.String }),
  model: Schema.Struct({
    rows: Schema.Array(ChatRow),
    streaming: Schema.Boolean,
    loadedHistory: Schema.Boolean,
    scroll: ScrollState,
    visible: Schema.Array(Schema.Int),
  }),
  message: Message,
}).make({
  init: () => ({
    rows: chat,
    streaming: false,
    loadedHistory: false,
    scroll: { top: 0, height: 0, following: false, hasNew: false },
    visible: [],
  }),
  update: {
    PressedAction: $ => {
      const { id: scrollerId, kind } = $.props
      const { rows, scroll, loadedHistory, streaming } = $.model
      if (kind === 'loading') {
        if (loadedHistory) return $.model
        return $.evolve({
          loadedHistory: true,
          rows: [...history, ...rows],
        }).run(
          ScrollToRow.make({
            scrollerId,
            rowId: 1,
            offset: scroll.top,
            smooth: false,
          }).pipe(Command.asNoop),
        )
      }
      const rowId = (rows.at(-1)?.id ?? 0) + 1
      if (kind === 'live') {
        if (streaming) return $.model
        return $.evolve({
          streaming: true,
          rows: [...rows, { id: rowId, role: 'assistant', text: '' }],
        }).run(NextChunk.make({ step: 0 }))
      }
      const newRows = (kind === 'group' ? memberRows : sentRows).map(
        (row, index) => ({ ...row, id: rowId + index }),
      )
      return $.evolve({ rows: [...rows, ...newRows] }).run(
        ScrollToRow.make({
          scrollerId,
          rowId,
          offset: kind === 'context' ? -52 : -16,
          smooth: true,
        }).pipe(Command.asNoop),
      )
    },
    JumpedTo: ($, { id }) =>
      $.run(
        ScrollToRow.make({
          scrollerId: $.props.id,
          rowId: id,
          offset: -16,
          smooth: true,
        }).pipe(Command.asNoop),
      ),
    StreamedChunk: ($, { step }) => {
      const chunk = streamChunks[step]
      if (chunk === undefined) return $.evolve({ streaming: false })
      const rows = $.model.rows.map((row, index) =>
        index === $.model.rows.length - 1
          ? { ...row, text: row.text + chunk }
          : row,
      )
      const update = $.evolve({
        rows,
        streaming: step + 1 < streamChunks.length,
      })
      return step + 1 < streamChunks.length
        ? update.run(NextChunk.make({ step: step + 1 }))
        : update
    },
    Measured: ($, { following, hasNew }) =>
      $.evolve({ scroll: { ...$.model.scroll, following, hasNew } }),
    ObservedViewport: ($, { top, height, visible }) => {
      const updated = $.evolve({
        scroll: { ...$.model.scroll, top, height },
        visible,
      })
      return $.props.kind === 'saved' && $.model.scroll.height === 0
        ? updated.run(
            ScrollToRow.make({
              scrollerId: $.props.id,
              rowId: 4,
              offset: -16,
              smooth: false,
            }).pipe(Command.asNoop),
          )
        : updated
    },
  },
  view: (h, model) => {
    const { id, kind } = h.props
    const track =
      kind === 'position' ||
      kind === 'state' ||
      kind === 'saved' ||
      kind === 'loading'
    const action = (label: string, onPress: Message, disabled = false) =>
      Button(h, { variant: 'outline', size: 'sm', onPress, disabled }).children(
        label,
      )
    const following = model.scroll.following
      ? 'Following the live edge'
      : model.scroll.hasNew
        ? 'New messages below — jump to the end'
        : 'Not following'
    const frame = h.div.class('relative h-72 w-full rounded-md border')
    return h.div.class('flex w-full max-w-md flex-col gap-3').children(
      hasToolbar(kind)
        ? h.div
            .class('flex flex-wrap gap-2')
            .children(
              kind === 'jump'
                ? [
                    action(
                      'Jump to first question',
                      Message.JumpedTo({ id: 2 }),
                    ),
                    action(
                      'Jump to the RTL answer',
                      Message.JumpedTo({ id: 8 }),
                    ),
                    action(
                      'Jump to the last turn',
                      Message.JumpedTo({ id: 10 }),
                    ),
                  ]
                : action(
                    actionLabel(kind),
                    Message.PressedAction(),
                    model.loadedHistory || model.streaming,
                  ),
            )
        : undefined,
      kind === 'position'
        ? h.p
            .class('text-xs text-muted-foreground')
            .children(
              model.visible.length === 0
                ? 'Nothing in view'
                : `In view: ${model.visible.map(id => `msg-${id}`).join(', ')}`,
            )
        : undefined,
      kind === 'live'
        ? h.p.class('text-xs text-muted-foreground').children(following)
        : undefined,
      kind === 'state'
        ? h.div
            .class(
              'grid grid-cols-2 gap-x-3 gap-y-0.5 text-xs text-muted-foreground',
            )
            .children(
              h.span.children(`scrollTop: ${model.scroll.top}px`),
              h.span.children(`scrollHeight: ${model.scroll.height}px`),
              h.span.children(following),
              h.span.children(
                model.scroll.hasNew
                  ? 'New messages below'
                  : 'No pending messages',
              ),
            )
        : undefined,
      (track ? frame.onMount(TrackViewport({})) : frame).children(
        MessageScroller(h, {
          id,
          label: 'Conversation messages',
          edge: kind === 'state' ? 'both' : 'end',
          live: kind === 'live' ? 'polite' : 'off',
          height: '100%',
          props: { startAtEnd: kind !== 'saved' && kind !== 'loading' },
          children: model.rows.map(row =>
            chatRow(h, row, kind === 'animating' && row.id > chat.length),
          ),
          onEmit: {
            Measured: ({ state }) =>
              Message.Measured({
                following: state.atEnd,
                hasNew: state.hasNew,
              }),
          },
        }),
      ),
    )
  },
})

const view =
  (kind: string): DocsExampleImplementation['view'] =>
  (h: Html.H<DocsMessage>, context) =>
    Preview(h, {
      key: `${context.idPrefix}-${kind}`,
      props: { kind, id: `${context.idPrefix}-${kind}` },
    })
const source = exampleApplicationSource({
  imports: `import { Bubble, MessageScroller } from '@/ui/effect/ui'

const messages = ${JSON.stringify(chat, null, 2)} as const`,
  body: `MessageScroller(h, {
  id: 'thread',
  label: 'Conversation messages',
  height: '18rem',
  props: { startAtEnd: true },
  children: messages.map(message =>
    h.div.key(String(message.id)).children(
      message.role === 'marker'
        ? h.p.class('text-center text-xs text-muted-foreground').children(message.text)
        : Bubble(h, {
            align: message.role === 'user' ? 'end' : 'start',
            children: [message.text],
          }),
    ),
  ),
  onEmit: { Measured: () => undefined },
})`,
})
export const componentDocs = defineComponentDocs({
  usage: `import { MessageScroller } from '@/ui/effect/ui'\n\nMessageScroller(h, { id, label, children, onEmit })`,
  examples: [
    { title: 'Anchoring Turns', view: view('anchoring'), source },
    { title: 'Group Chat', view: view('group'), source },
    { title: 'Keeping Context Visible', view: view('context'), source },
    { title: 'Following the Live Edge', view: view('live'), source },
    { title: 'Opening Saved Threads', view: view('saved'), source },
    { title: 'Loading Earlier Messages', view: view('loading'), source },
    { title: 'Animating New Messages', view: view('animating'), source },
    { title: 'Jumping to Messages', view: view('jump'), source },
    { title: 'Tracking the Reader’s Position', view: view('position'), source },
    { title: 'Reading Scroll State', view: view('state'), source },
  ],
})

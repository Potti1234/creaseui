import { Command as EffectCommand, UiSchema, type View } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import {
  Badge,
  Button,
  Command,
  Dialog,
  DropdownMenu,
  Icon,
  Input,
  Textarea,
} from '#components'
import {
  ME,
  PEOPLE,
  PRIORITIES,
  PRIORITY_LABEL,
  SEED,
  STATUSES,
  STATUSES_IN_ORDER,
  STATUS_LABEL,
  type Issue,
  type Priority,
  type Status,
} from '../../../../src/docs/tutorial/guide/snapshots/chapter-08/domain'

const Choice = Schema.Literals(['status', 'priority', 'assigneeId'])
type Choice = typeof Choice.Type
const Draft = Schema.Struct({
  title: Schema.String,
  description: Schema.String,
})
const emptyDraft = { title: '', description: '' }
const IssueSchema = Schema.Struct({
  id: Schema.String,
  teamId: Schema.String,
  title: Schema.String,
  description: Schema.String,
  status: Schema.Literals(STATUSES),
  priority: Schema.Literals(PRIORITIES),
  assigneeId: Schema.NullOr(Schema.String),
  labels: Schema.Array(Schema.String),
  updated: Schema.String,
})
const StoredIssues = Schema.Struct({
  issues: Schema.Array(IssueSchema),
  nextNumber: Schema.Int,
})
type StoredIssues = typeof StoredIssues.Type
const inPageStore = new Map<string, StoredIssues>()

const Message = UiSchema.TaggedEnum({
  OpenedPicker: { key: Schema.String },
  ClosedPicker: { key: Schema.String },
  ChangedProperty: { id: Schema.String, field: Choice, value: Schema.String },
  OpenedView: { view: Schema.String },
  OpenedIssue: { id: Schema.String },
  EditedIssue: {
    id: Schema.String,
    field: Schema.Literals(['title', 'description']),
    value: Schema.String,
  },
  ToggledGroupBy: {},
  ToggledGroup: { status: Schema.String },
  ToggledTheme: {},
  ToggledStorage: { fails: Schema.Boolean },
  OpenedComposer: {},
  ClosedComposer: {},
  EditedDraft: {
    field: Schema.Literals(['title', 'description']),
    value: Schema.String,
  },
  SubmittedDraft: {},
  OpenedCommand: {},
  ClosedCommand: {},
  EditedQuery: { query: Schema.String },
  PickedCommand: { value: Schema.String },
  Saved: { revision: Schema.Int },
  SaveFailed: { revision: Schema.Int },
  RetriedSave: {},
})
type Message = typeof Message.Type

const SaveIssues = EffectCommand.make(
  'SaveTutorialIssues',
  {
    args: {
      chapter: Schema.String,
      snapshot: StoredIssues,
      revision: Schema.Int,
      fails: Schema.Boolean,
    },
    mode: 'switch',
  },
  ({ chapter, snapshot, revision, fails }) =>
    Effect.sync(() => {
      if (fails) return Message.SaveFailed({ revision })
      inPageStore.set(chapter, snapshot)
      return Message.Saved({ revision })
    }),
)

const views = [
  { id: 'mine', label: 'My issues', icon: 'circle-user', section: 'Workspace' },
  { id: 'all', label: 'All issues', icon: 'list', section: 'Workspace' },
  { id: 'eng', label: 'Issues', icon: 'list', section: 'Engineering' },
  { id: 'des', label: 'Issues', icon: 'list', section: 'Design' },
  { id: 'urgent', label: 'Urgent & high', icon: 'zap', section: 'Saved views' },
  {
    id: 'unassigned',
    label: 'Unassigned',
    icon: 'user',
    section: 'Saved views',
  },
] as const
const viewTitle = (id: string) =>
  id === 'eng'
    ? 'Engineering issues'
    : id === 'des'
      ? 'Design issues'
      : (views.find(view => view.id === id)?.label ?? 'All issues')
const issueInView = (issue: Issue, view: string) => {
  switch (view) {
    case 'mine':
      return issue.assigneeId === ME
    case 'eng':
    case 'des':
      return issue.teamId === view
    case 'urgent':
      return issue.priority === 'urgent' || issue.priority === 'high'
    case 'unassigned':
      return issue.assigneeId === null
    default:
      return true
  }
}

const seedFor = (chapter: string): StoredIssues => {
  const statuses: readonly Status[] =
    chapter === '07'
      ? ['in_review', 'in_progress', 'done']
      : ['in_review', 'in_progress', 'todo']
  return {
    issues: SEED.filter(issue => statuses.includes(issue.status)),
    nextNumber: 143,
  }
}

const statusIcon = {
  backlog: 'circle',
  todo: 'circle',
  in_progress: 'circle-dot',
  in_review: 'clock',
  done: 'circle-check',
} as const
const priorityIcon = {
  urgent: 'triangle-alert',
  high: 'chevron-up',
  medium: 'minus',
  low: 'chevron-down',
  none: 'minus',
} as const

const optionsFor = (field: Choice) => {
  if (field === 'status')
    return STATUSES_IN_ORDER.map(value => ({
      value,
      label: STATUS_LABEL[value],
    }))
  if (field === 'priority')
    return PRIORITIES.map(value => ({ value, label: PRIORITY_LABEL[value] }))
  return [
    { value: '', label: 'Unassigned' },
    ...PEOPLE.map(person => ({ value: person.id, label: person.name })),
  ]
}

const withProperty = (issue: Issue, field: Choice, value: string): Issue => {
  switch (field) {
    case 'status':
      return STATUSES.includes(value as Status)
        ? { ...issue, status: value as Status }
        : issue
    case 'priority':
      return PRIORITIES.includes(value as Priority)
        ? { ...issue, priority: value as Priority }
        : issue
    case 'assigneeId':
      return { ...issue, assigneeId: value === '' ? null : value }
  }
}

const store = (
  chapter: string,
  issues: readonly Issue[],
  nextNumber: number,
  revision: number,
  fails: boolean,
) =>
  SaveIssues.make({
    chapter,
    snapshot: { issues, nextNumber },
    revision,
    fails,
  })

export const TutorialTasks = Html.component({
  name: 'TutorialCreaseTasks',
  props: Schema.Struct({ chapter: Schema.String }),
  events: UiSchema.TaggedEnum({ ToggledTheme: {} }),
  model: Schema.Struct({
    issues: Schema.Array(IssueSchema),
    nextNumber: Schema.Int,
    view: Schema.String,
    activeIssue: Schema.NullOr(Schema.String),
    picker: Schema.NullOr(Schema.String),
    grouped: Schema.Boolean,
    collapsed: Schema.Array(Schema.String),
    storageFails: Schema.Boolean,
    revision: Schema.Int,
    saveFailed: Schema.Boolean,
    composerOpen: Schema.Boolean,
    draft: Draft,
    draftError: Schema.Boolean,
    commandOpen: Schema.Boolean,
    query: Schema.String,
  }),
  message: Message,
}).make({
  init: ({ props }) => ({
    ...(inPageStore.get(props.chapter) ?? seedFor(props.chapter)),
    view: 'all',
    activeIssue: null,
    picker: null,
    grouped: true,
    collapsed: [],
    storageFails: false,
    revision: 0,
    saveFailed: false,
    composerOpen: false,
    draft: emptyDraft,
    draftError: false,
    commandOpen: false,
    query: '',
  }),
  update: {
    OpenedPicker: ($, { key }) => $.evolve({ picker: key }),
    ClosedPicker: ($, { key }) =>
      $.model.picker === key ? $.evolve({ picker: null }) : $.model,
    ChangedProperty: ($, { id, field, value }) => {
      const issues = $.model.issues.map(issue =>
        issue.id === id ? withProperty(issue, field, value) : issue,
      )
      const revision = $.model.revision + 1
      const updated = $.evolve({ issues, revision })
      return $.props.chapter === '07'
        ? updated
        : updated.run(
            store(
              $.props.chapter,
              issues,
              $.model.nextNumber,
              revision,
              $.model.storageFails,
            ),
          )
    },
    OpenedView: ($, { view }) => $.evolve({ view, activeIssue: null }),
    OpenedIssue: ($, { id }) => $.evolve({ activeIssue: id }),
    EditedIssue: ($, { id, field, value }) => {
      if (field === 'title' && value.trim() === '') return $.model
      const issues = $.model.issues.map(issue =>
        issue.id === id ? { ...issue, [field]: value } : issue,
      )
      const revision = $.model.revision + 1
      return $.evolve({ issues, revision }).run(
        store(
          $.props.chapter,
          issues,
          $.model.nextNumber,
          revision,
          $.model.storageFails,
        ),
      )
    },
    ToggledGroupBy: $ => $.evolve({ grouped: !$.model.grouped }),
    ToggledGroup: ($, { status }) =>
      $.evolve({
        collapsed: $.model.collapsed.includes(status)
          ? $.model.collapsed.filter(item => item !== status)
          : [...$.model.collapsed, status],
      }),
    ToggledTheme: ($, event) => $.emit(event),
    ToggledStorage: ($, { fails }) => $.evolve({ storageFails: fails }),
    OpenedComposer: $ => $.evolve({ composerOpen: true }),
    ClosedComposer: $ => $.evolve({ composerOpen: false }),
    EditedDraft: ($, { field, value }) =>
      $.evolve({
        draft: { ...$.model.draft, [field]: value },
        draftError: field === 'title' ? false : $.model.draftError,
      }),
    SubmittedDraft: $ => {
      const title = $.model.draft.title.trim()
      if (title === '') return $.evolve({ draftError: true })
      const nextNumber = $.model.nextNumber + 1
      const revision = $.model.revision + 1
      const issues: readonly Issue[] = [
        {
          id: 'CRE-' + String($.model.nextNumber),
          teamId: $.model.view === 'des' ? 'des' : 'eng',
          title,
          description: $.model.draft.description,
          status: 'todo',
          priority: 'none',
          assigneeId: $.model.view === 'mine' ? ME : null,
          labels: [],
          updated: 'Now',
        },
        ...$.model.issues,
      ]
      return $.evolve({
        composerOpen: false,
        draftError: false,
        draft: emptyDraft,
        issues,
        nextNumber,
        revision,
      }).run(
        store(
          $.props.chapter,
          issues,
          nextNumber,
          revision,
          $.model.storageFails,
        ),
      )
    },
    OpenedCommand: $ => $.evolve({ commandOpen: true, query: '' }),
    ClosedCommand: $ => $.evolve({ commandOpen: false }),
    EditedQuery: ($, { query }) => $.evolve({ query }),
    PickedCommand: ($, { value }) => {
      if (value === 'new')
        return $.evolve({ commandOpen: false, composerOpen: true })
      if (value.startsWith('view:'))
        return $.evolve({
          commandOpen: false,
          view: value.slice(5),
          activeIssue: null,
        })
      return $.evolve({ commandOpen: false, activeIssue: value })
    },
    Saved: ($, { revision }) =>
      revision === $.model.revision ? $.evolve({ saveFailed: false }) : $.model,
    SaveFailed: ($, { revision }) =>
      revision === $.model.revision ? $.evolve({ saveFailed: true }) : $.model,
    RetriedSave: $ => {
      const revision = $.model.revision + 1
      return $.evolve({ revision }).run(
        store(
          $.props.chapter,
          $.model.issues,
          $.model.nextNumber,
          revision,
          $.model.storageFails,
        ),
      )
    },
  },
  view: (h, model): View.Content<typeof Message.Type> => {
    const chapter = h.props.chapter
    const workflows = chapter === '08'
    const idPrefix = 'tutorial-tasks-' + chapter
    const filtered = model.issues.filter(issue =>
      issueInView(issue, model.view),
    )
    const current = model.issues.find(issue => issue.id === model.activeIssue)
    const picker = (issue: Issue, field: Choice) => {
      const key = issue.id + '-' + field
      const items = optionsFor(field)
      const value = issue[field] ?? ''
      const label =
        items.find(item => item.value === value)?.label ?? 'Unassigned'
      const name =
        (field === 'status'
          ? 'Status'
          : field === 'priority'
            ? 'Priority'
            : 'Assignee') +
        ': ' +
        label
      return DropdownMenu(h, {
        key,
        label: name,
        trigger: Button(h, {
          variant: 'ghost',
          size: 'icon-xs',
          element: h.button.attrs({ 'aria-label': name, title: name }),
        }).children(
          field === 'assigneeId' && value !== ''
            ? h.span
                .class('rounded-full bg-muted px-0.5 text-[9px] font-semibold')
                .children(PEOPLE.find(person => person.id === value)?.initials)
            : Icon(h, {
                name:
                  field === 'status'
                    ? statusIcon[issue.status]
                    : field === 'priority'
                      ? priorityIcon[issue.priority]
                      : 'user',
                size: 'xs',
              }),
        ),
        props: { items, open: model.picker === key, align: 'start' },
        decorateItem: () => ({
          kind: 'radio',
          selectedValue: value,
          inset: true,
          closeOnClick: true,
        }),
        onEmit: event => {
          if (event._tag === 'RequestedOpen')
            return Message.OpenedPicker({ key })
          if (event._tag === 'RequestedClose')
            return Message.ClosedPicker({ key })
          if (event._tag === 'Picked')
            return Message.ChangedProperty({
              id: issue.id,
              field,
              value: event.value,
            })
          return undefined
        },
      })
    }
    const row = (issue: Issue) =>
      h.div
        .key(issue.id)
        .class(
          'flex min-w-0 items-center gap-1 border-b border-border/60 px-2 py-1.5 text-xs sm:gap-2 sm:px-3',
        )
        .attrs({ 'data-issue': issue.id })
        .children(
          picker(issue, 'priority'),
          h.span
            .class('shrink-0 font-mono text-[10.5px] text-muted-foreground')
            .children(issue.id),
          picker(issue, 'status'),
          workflows
            ? h.button
                .class(
                  'min-w-0 flex-1 truncate text-start font-medium hover:underline',
                )
                .attrs({ type: 'button', title: issue.title })
                .on('click', Message.OpenedIssue({ id: issue.id }))
                .children(issue.title)
            : h.span
                .class('min-w-0 flex-1 truncate font-medium')
                .attr('title', issue.title)
                .children(issue.title),
          h.div
            .class('hidden shrink-0 gap-1 sm:flex')
            .children(
              issue.labels.map(label =>
                Badge(h, { variant: 'outline', children: [label] }),
              ),
            ),
          h.span
            .class(
              'hidden shrink-0 text-[10.5px] text-muted-foreground min-[930px]:inline',
            )
            .children(issue.updated),
          picker(issue, 'assigneeId'),
        )
    const sectionLinks = (section: string) =>
      h.div
        .key(section)
        .class('grid gap-1')
        .children(
          h.p
            .class('px-2 text-[11px] font-medium text-muted-foreground')
            .children(section),
          views
            .filter(view => view.section === section)
            .map(view =>
              h.button
                .key(view.id)
                .class(
                  'flex items-center gap-2 rounded-md px-2 py-1.5 text-start text-xs hover:bg-accent',
                  model.view === view.id && current === undefined
                    ? 'bg-accent font-medium'
                    : undefined,
                )
                .attrs({
                  type: 'button',
                  'aria-current':
                    model.view === view.id && current === undefined
                      ? 'page'
                      : undefined,
                })
                .on('click', Message.OpenedView({ view: view.id }))
                .children(Icon(h, { name: view.icon, size: 'xs' }), view.label),
            ),
        )
    const composer = () =>
      Dialog(h, {
        key: idPrefix + '-composer',
        title: 'New issue',
        description: 'Add a title and a description for the issue.',
        trigger: Button(h, { size: 'sm' }).children(
          model.draft.title === '' ? 'New issue' : 'New issue (draft)',
        ),
        content: h.form
          .class('grid gap-3')
          .on('submit', Message.SubmittedDraft(), { preventDefault: true })
          .children(
            Input(h, {
              id: idPrefix + '-draft-title',
              label: 'Title',
              element: h.input.attr('autofocus', ''),
              invalid: model.draftError,
              props: { value: model.draft.title },
              onUpdate: ({ value }) =>
                Message.EditedDraft({ field: 'title', value }),
            }),
            model.draftError
              ? h.p
                  .class('text-sm text-destructive')
                  .attr('role', 'alert')
                  .children('Enter a title.')
              : undefined,
            Textarea(h, {
              id: idPrefix + '-draft-description',
              label: 'Description',
              value: model.draft.description,
              onInput: value =>
                Message.EditedDraft({ field: 'description', value }),
            }),
            h.div.class('flex justify-end gap-2').children(
              Button(h, {
                variant: 'outline',
                onPress: Message.ClosedComposer(),
              }).children('Cancel'),
              Button(h, { type: 'submit' }).children('Create issue'),
            ),
          ),
        props: { open: model.composerOpen },
        onEmit: {
          Opened: () => Message.OpenedComposer(),
          Closed: () => Message.ClosedComposer(),
        },
      })
    const command = () =>
      Dialog(h, {
        key: idPrefix + '-command-dialog',
        title: 'Command menu',
        trigger: Button(h, {
          variant: 'outline',
          size: 'sm',
          element: h.button.attr('aria-label', 'Command menu (Ctrl+K)'),
        }).children(Icon(h, { name: 'search', size: 'xs' }), 'Command menu'),
        content: Command(h, {
          key: idPrefix + '-command',
          label: 'Search commands and issues',
          placeholder: 'Type a command or search…',
          props: {
            items: [
              { value: 'new', label: 'New issue', group: 'Actions' },
              ...views
                .filter(view => view.id !== 'eng' && view.id !== 'des')
                .map(view => ({
                  value: 'view:' + view.id,
                  label: view.label,
                  group: 'Navigation',
                })),
              ...model.issues.map(issue => ({
                value: issue.id,
                label: issue.id + ' ' + issue.title,
                group: 'Issues',
              })),
            ],
            value: null,
            query: model.query,
          },
          groupHeading: group => group,
          onEmit: event => {
            if (event._tag === 'Edited')
              return Message.EditedQuery({ query: event.query })
            if (event._tag === 'Picked' && event.value !== null)
              return Message.PickedCommand({ value: event.value })
            return undefined
          },
        }),
        props: { open: model.commandOpen },
        onEmit: {
          Opened: () => Message.OpenedCommand(),
          Closed: () => Message.ClosedCommand(),
        },
      })
    const detail = (issue: Issue) =>
      h.div.class('grid gap-3 p-3').children(
        Button(h, {
          variant: 'ghost',
          size: 'sm',
          className: 'w-fit',
          onPress: Message.OpenedView({ view: model.view }),
        }).children('← Back to issues'),
        h.p.class('font-mono text-xs text-muted-foreground').children(issue.id),
        Input(h, {
          id: idPrefix + '-issue-title',
          label: 'Issue title',
          props: { value: issue.title },
          onUpdate: ({ value }) =>
            Message.EditedIssue({ id: issue.id, field: 'title', value }),
        }),
        Textarea(h, {
          id: idPrefix + '-issue-description',
          label: 'Description',
          value: issue.description,
          onInput: value =>
            Message.EditedIssue({ id: issue.id, field: 'description', value }),
        }),
        h.div
          .class('flex items-center gap-2 text-xs text-muted-foreground')
          .children(
            'Properties',
            picker(issue, 'priority'),
            picker(issue, 'status'),
            picker(issue, 'assigneeId'),
          ),
      )
    return h.div
      .class('flex flex-col gap-3')
      .on(
        'keydown',
        event => {
          if (!workflows || event.composing || event.repeat) return undefined
          if (
            event.key.toLowerCase() === 'k' &&
            event.ctrl !== event.meta &&
            !event.alt
          )
            return Message.OpenedCommand()
          if (
            event.key.toLowerCase() === 'c' &&
            !event.editable &&
            !event.ctrl &&
            !event.meta &&
            !event.alt &&
            !model.commandOpen &&
            model.picker === null
          )
            return Message.OpenedComposer()
          return undefined
        },
        { preventDefault: true },
      )
      .children(
        workflows
          ? h.div.class('flex flex-wrap items-center gap-2').children(
              h.div
                .class(
                  'flex max-w-full flex-wrap rounded-lg border border-border bg-background p-0.5 text-[13px]',
                )
                .attrs({ role: 'group', 'aria-label': 'Storage' })
                .children(
                  [
                    { label: 'Storage works', fails: false },
                    { label: 'Storage refuses writes', fails: true },
                  ].map(option =>
                    h.button
                      .key(option.label)
                      .class(
                        'rounded-md px-3 py-1 font-medium',
                        model.storageFails === option.fails
                          ? 'bg-foreground text-background'
                          : 'text-muted-foreground',
                      )
                      .attrs({
                        type: 'button',
                        'aria-pressed':
                          model.storageFails === option.fails
                            ? 'true'
                            : 'false',
                      })
                      .on(
                        'click',
                        Message.ToggledStorage({ fails: option.fails }),
                      )
                      .children(option.label),
                  ),
                ),
              command(),
            )
          : undefined,
        h.div
          .class(
            'flex h-[560px] min-w-0 flex-col overflow-auto rounded-xl border border-border bg-background text-foreground min-[680px]:flex-row',
          )
          .attrs({
            'data-tutorial-app': chapter,
            role: 'region',
            'aria-label': 'Crease Tasks',
          })
          .children(
            h.aside
              .class(
                'flex shrink-0 flex-col gap-4 border-b border-border bg-sidebar p-2 text-sidebar-foreground min-[680px]:w-40 min-[680px]:border-r min-[680px]:border-b-0',
              )
              .children(
                h.p
                  .class('px-2 pt-1 text-sm font-semibold')
                  .children('Crease Tasks'),
                h.nav
                  .class('grid grid-cols-2 gap-3 min-[680px]:grid-cols-1')
                  .attr('aria-label', 'Crease Tasks')
                  .children(
                    ['Workspace', 'Engineering', 'Design', 'Saved views'].map(
                      sectionLinks,
                    ),
                  ),
                Button(h, {
                  variant: 'ghost',
                  size: 'sm',
                  className: 'w-fit',
                  onPress: Message.ToggledTheme(),
                }).children(
                  h.span.class('dark:hidden').children('Use dark theme'),
                  h.span
                    .class('hidden dark:inline')
                    .children('Use light theme'),
                ),
              ),
            h.div.class('min-w-0 flex-1').children(
              h.div
                .class(
                  'flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2',
                )
                .children(
                  h.h3
                    .class('text-sm font-semibold')
                    .children(viewTitle(model.view)),
                  workflows ? composer() : undefined,
                ),
              model.saveFailed
                ? h.div
                    .class(
                      'flex items-center justify-between gap-2 border-b border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive',
                    )
                    .attr('role', 'alert')
                    .children(
                      'Could not save changes.',
                      Button(h, {
                        variant: 'outline',
                        size: 'xs',
                        onPress: Message.RetriedSave(),
                      }).children('Retry'),
                    )
                : undefined,
              current === undefined
                ? h.div.children(
                    h.div.class('px-2 py-1').children(
                      Button(h, {
                        variant: 'ghost',
                        size: 'xs',
                        onPress: Message.ToggledGroupBy(),
                      }).children(
                        model.grouped ? 'Grouped by status' : 'Group by status',
                      ),
                    ),
                    filtered.length === 0
                      ? h.p
                          .class('px-3 py-6 text-sm text-muted-foreground')
                          .children('No issues in this view.')
                      : model.grouped
                        ? STATUSES.map(status => {
                            const grouped = filtered.filter(
                              issue => issue.status === status,
                            )
                            if (grouped.length === 0) return null
                            const open = !model.collapsed.includes(status)
                            return h.div.key(status).children(
                              h.button
                                .class(
                                  'flex w-full items-center gap-2 bg-muted/70 px-3 py-2 text-start text-xs font-medium',
                                )
                                .attrs({
                                  type: 'button',
                                  'aria-expanded': open ? 'true' : 'false',
                                  'aria-label':
                                    (open ? 'Collapse ' : 'Expand ') +
                                    STATUS_LABEL[status],
                                })
                                .on('click', Message.ToggledGroup({ status }))
                                .children(
                                  Icon(h, {
                                    name: open
                                      ? 'chevron-down'
                                      : 'chevron-right',
                                    size: 'xs',
                                  }),
                                  STATUS_LABEL[status],
                                  h.span
                                    .class('text-muted-foreground')
                                    .children(String(grouped.length)),
                                ),
                              open ? grouped.map(row) : undefined,
                            )
                          })
                        : filtered.map(row),
                  )
                : detail(current),
            ),
          ),
      )
  },
})

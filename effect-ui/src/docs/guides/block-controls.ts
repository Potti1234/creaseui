import { UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import {
  Button,
  Calendar,
  DropdownMenu,
  Field,
  Form,
  Icon,
  Input,
  Switch,
} from '#components'
import { DocsMessage } from '../types'
import { renderSerialized } from './tutorial'
import type { SerializedNode } from './tutorial-static'

const CalendarMessage = UiSchema.TaggedEnum({ Picked: { date: Schema.String } })
const BlockCalendar = Html.component({
  name: 'BlockCalendar',
  model: Schema.Struct({ selected: Schema.String }),
  message: CalendarMessage,
}).make({
  init: () => ({ selected: '2024-10-12' }),
  update: { Picked: ($, { date }) => $.evolve({ selected: date }) },
  view: (h, { selected }) =>
    h.div.class('grid min-w-0 justify-center').children(
      Calendar(h, {
        key: 'preview-calendar',
        props: { today: '2024-10-12', value: selected, locale: 'en-US' },
        onEmit: { Picked: ({ date }) => CalendarMessage.Picked({ date }) },
      }),
    ),
})

const LoginMessage = UiSchema.TaggedEnum({
  EditedEmail: { value: Schema.String },
  EditedPassword: { value: Schema.String },
  Submitted: {},
  PickedGitHub: {},
  PickedSignUp: {},
})
const BlockLogin = Html.component({
  name: 'BlockLogin',
  model: Schema.Struct({
    email: Schema.String,
    password: Schema.String,
    submitted: Schema.Boolean,
    feedback: Schema.String,
  }),
  message: LoginMessage,
}).make({
  init: () => ({ email: '', password: '', submitted: false, feedback: '' }),
  update: {
    EditedEmail: ($, { value }) => $.evolve({ email: value, feedback: '' }),
    EditedPassword: ($, { value }) =>
      $.evolve({ password: value, feedback: '' }),
    Submitted: $ => $.evolve({ submitted: true, feedback: 'login' }),
    PickedGitHub: $ => $.evolve({ feedback: 'github' }),
    PickedSignUp: $ => $.evolve({ feedback: 'signup' }),
  },
  view: (h, { email, password, submitted, feedback }) => {
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    const emailError =
      submitted && !validEmail ? 'Enter a valid email address.' : undefined
    const passwordError =
      submitted && password === '' ? 'Enter a password.' : undefined
    return Form(h, {
      key: 'demo-login',
      className: 'gap-4',
      element: h.form.attr('aria-label', 'Demo login'),
      validate: false,
      onSubmit: () => LoginMessage.Submitted(),
      children: [
        h.div
          .class('grid gap-1 text-center')
          .children(
            h.h3.class('text-xl font-semibold').children('Welcome back'),
            h.p
              .class('text-sm text-muted-foreground')
              .children('Login to your Acme Inc. account'),
          ),
        Field(h, {
          label: 'Email',
          props: { id: 'blocks-email', invalid: emailError !== undefined },
          error: emailError,
          control: field =>
            Input(h, {
              id: 'blocks-email',
              element: field.control(h.input).attrs({
                type: 'email',
                placeholder: 'm@example.com',
                autocomplete: 'off',
              }),
              props: { value: email },
              onUpdate: ({ value }) => LoginMessage.EditedEmail({ value }),
            }),
        }),
        Field(h, {
          label: 'Password',
          props: {
            id: 'blocks-password',
            invalid: passwordError !== undefined,
          },
          error: passwordError,
          control: field =>
            Input(h, {
              id: 'blocks-password',
              element: field
                .control(h.input)
                .attrs({ type: 'password', autocomplete: 'off' }),
              props: { value: password },
              onUpdate: ({ value }) => LoginMessage.EditedPassword({ value }),
            }),
        }),
        Button(h, { type: 'submit' }).children('Login'),
        h.div
          .class('flex items-center gap-3 text-xs text-muted-foreground')
          .children(
            h.span.class('h-px flex-1 bg-border'),
            'Or continue with',
            h.span.class('h-px flex-1 bg-border'),
          ),
        Button(h, {
          variant: 'outline',
          onPress: LoginMessage.PickedGitHub(),
        }).children(
          Icon(h, { name: 'github', size: 'sm' }),
          'Login with GitHub',
        ),
        h.div
          .class('text-center text-sm')
          .children(
            "Don't have an account? ",
            h.button
              .attr('type', 'button')
              .class('underline underline-offset-4')
              .on('click', LoginMessage.PickedSignUp())
              .children('Sign up'),
          ),
        feedback === 'github'
          ? h.p
              .class('text-sm text-muted-foreground')
              .attr('role', 'status')
              .children('This demo uses a placeholder for GitHub sign-in.')
          : feedback === 'signup'
            ? h.p
                .class('text-sm text-muted-foreground')
                .attr('role', 'status')
                .children('Account creation is a demo placeholder.')
            : feedback === 'login' && validEmail && password !== ''
              ? h.p
                  .class('text-sm text-muted-foreground')
                  .attr('role', 'status')
                  .children('Demo sign-in validated.')
              : undefined,
      ],
    })
  },
})

const text = (node: SerializedNode): string =>
  typeof node === 'string' ? node : (node.children ?? []).map(text).join('')

const ToggleMessage = UiSchema.TaggedEnum({ Toggled: {} })
const SidebarToggle = Html.component({
  name: 'BlockSidebarToggle',
  props: Schema.Struct({
    id: Schema.String,
    label: Schema.String,
    initial: Schema.Boolean,
    unreadSwitch: Schema.Boolean,
  }),
  model: Schema.Struct({ checked: Schema.Boolean }),
  message: ToggleMessage,
}).make({
  init: $ => ({ checked: $.props.initial }),
  update: { Toggled: $ => $.evolve({ checked: checked => !checked }) },
  view: (h, { checked }) =>
    h.props.unreadSwitch
      ? Switch(h, {
          id: h.props.id,
          ariaLabel: h.props.label,
          props: { checked },
          onToggle: () => ToggleMessage.Toggled(),
        })
      : h.button
          .class(
            'flex h-8 w-full items-center gap-2 rounded-md p-2 text-start text-sm hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring',
          )
          .attrs({ type: 'button', 'aria-pressed': checked ? 'true' : 'false' })
          .on('click', ToggleMessage.Toggled())
          .children(
            h.span
              .class(
                'flex size-4 items-center justify-center rounded-sm border border-sidebar-border',
                checked
                  ? 'border-sidebar-primary bg-sidebar-primary text-sidebar-primary-foreground'
                  : '',
              )
              .attr('aria-hidden', 'true')
              .children(
                checked ? Icon(h, { name: 'check', size: 'xs' }) : undefined,
              ),
            h.props.label,
          ),
})

const docsSections = [
  ['Installation', 'Project Structure'],
  [
    'Routing',
    'Data Fetching',
    'Rendering',
    'Caching',
    'Styling',
    'Optimizing',
    'Configuring',
    'Testing',
    'Authentication',
    'Deploying',
    'Upgrading',
    'Examples',
  ],
  [
    'Components',
    'File Conventions',
    'Functions',
    'next.config.js Options',
    'CLI',
    'Edge Runtime',
  ],
  [
    'Accessibility',
    'Fast Refresh',
    'Next.js Compiler',
    'Supported Browsers',
    'Turbopack',
  ],
]
const teamNames = ['Acme Inc', 'Acme Corp.', 'Evil Corp.']
const menuItems = (id: string): readonly string[] | undefined => {
  const section = /^sidebar-06-section-menu-(\d+)-trigger$/.exec(id)
  if (section) return docsSections[Number(section[1])]
  if (id.endsWith('user-menu-trigger'))
    return ['Upgrade to Pro', 'Account', 'Billing', 'Notifications', 'Log out']
  if (id.endsWith('team-menu-trigger') || id.endsWith('team-switcher-trigger'))
    return [...teamNames, 'Add team']
  if (id.startsWith('sidebar-08-project-menu-'))
    return ['View Project', 'Share Project', 'Delete Project']
  if (id.startsWith('sidebar-10-favorite-menu-'))
    return ['Remove from Favorites', 'Copy Link', 'Open in New Tab', 'Delete']
  if (id === 'sidebar-10-actions-popover-button')
    return [
      'Customize Page',
      'Turn into wiki',
      'Copy Link',
      'Duplicate',
      'Move to',
      'Move to Trash',
      'Undo',
      'View analytics',
      'Version History',
      'Show delete pages',
      'Notifications',
      'Import',
      'Export',
    ]
  return undefined
}

const MenuMessage = UiSchema.TaggedEnum({
  Opened: {},
  Closed: {},
  Picked: { value: Schema.String },
})
type SerializedElement = Exclude<SerializedNode, string>
const SidebarMenu = Html.component({
  name: 'BlockSidebarMenu',
  props: Schema.Struct({
    button: Schema.declare<SerializedElement>(
      (value): value is SerializedElement =>
        typeof value === 'object' &&
        value !== null &&
        'tag' in value &&
        value.tag === 'button',
    ),
    items: Schema.Array(Schema.String),
  }),
  model: Schema.Struct({ open: Schema.Boolean, team: Schema.String }),
  message: MenuMessage,
}).make({
  init: () => ({ open: false, team: 'Acme Inc' }),
  update: {
    Opened: $ => $.evolve({ open: true }),
    Closed: $ => $.evolve({ open: false }),
    Picked: ($, { value }) =>
      $.evolve({
        open: false,
        team: team => (teamNames.includes(value) ? value : team),
      }),
  },
  view: (h, { open, team }) => {
    const { button, items } = h.props
    const attrs = button.attrs ?? {}
    const id = attrs['id'] ?? ''
    const teamMenu = items[0] === teamNames[0]
    const isUserMenu = id.endsWith('user-menu-trigger')
    const isPageActions = id === 'sidebar-10-actions-popover-button'
    const label = teamMenu
      ? 'Switch team'
      : isUserMenu
        ? 'Account menu'
        : isPageActions
          ? 'Page actions'
          : text(button).trim()
    const teamTriggerText = (node: SerializedNode): SerializedNode => {
      if (typeof node === 'string') {
        if (node === teamNames[0]) return team
        if (node === 'Enterprise')
          return (
            ['Enterprise', 'Startup', 'Free'][teamNames.indexOf(team)] ?? node
          )
        return node
      }
      return { ...node, children: (node.children ?? []).map(teamTriggerText) }
    }
    return DropdownMenu(h, {
      key: 'menu',
      label,
      trigger: h.button
        .class(button.className)
        .attrs({
          ...attrs,
          id: undefined,
          'aria-expanded': undefined,
          'aria-controls': undefined,
          'data-block-menu-trigger': id,
          'aria-label': label,
        })
        .children(
          (button.children ?? []).map(child =>
            renderSerialized(
              h as unknown as Html.H<DocsMessage>,
              teamMenu ? teamTriggerText(child) : child,
            ),
          ),
        ),
      props: {
        open,
        items: items.map(label => ({ value: label, label })),
        side: isUserMenu || isPageActions ? 'bottom' : 'right',
        align: isPageActions ? 'end' : 'start',
        positionMethod: 'fixed',
        sideOffset: 4,
        modal: false,
      },
      onEmit: {
        RequestedOpen: () => MenuMessage.Opened(),
        RequestedClose: () => MenuMessage.Closed(),
        Picked: ({ value }) => MenuMessage.Picked({ value }),
        Settled: () => undefined,
        Highlighted: () => undefined,
        RequestedQuery: () => undefined,
      },
    })
  },
})

export const renderBlockControl = (
  h: Html.H<DocsMessage>,
  path: string,
  node: Exclude<SerializedNode, string>,
) => {
  const attrs = node.attrs ?? {}
  const keySuffix =
    attrs['data-block-mobile-copy'] === undefined ? '' : '-mobile'
  if (
    attrs['data-slot'] === 'switch-field' &&
    node.children?.some(
      child =>
        typeof child !== 'string' &&
        child.attrs?.['id'] === 'sidebar-09-unread-switch-control',
    )
  ) {
    const id = 'sidebar-09-unread-switch' + keySuffix
    return SidebarToggle(h, {
      key: id,
      props: {
        id,
        label: 'Toggle unread mail',
        initial: false,
        unreadSwitch: true,
      },
    })
  }
  const calendarMarker =
    attrs['data-slot'] === 'sidebar-menu-button'
      ? node.children?.find(
          child =>
            typeof child !== 'string' &&
            child.className?.includes('group/calendar-item'),
        )
      : undefined
  if (typeof calendarMarker === 'object') {
    const label = text(node).trim()
    const id = `calendar-item-${label}${keySuffix}`
    return SidebarToggle(h, {
      key: id,
      props: {
        id,
        label,
        initial: calendarMarker.attrs?.['data-active'] !== undefined,
        unreadSwitch: false,
      },
    })
  }
  if (
    attrs['data-slot'] === 'dropdown-menu' ||
    attrs['data-slot'] === 'popover'
  ) {
    const button = node.children?.find(
      child => typeof child === 'object' && child.tag === 'button',
    )
    const buttonId =
      typeof button === 'object' ? button.attrs?.['id'] : undefined
    if (typeof button === 'object' && buttonId !== undefined) {
      const items = menuItems(buttonId)
      if (items !== undefined)
        return SidebarMenu(h, {
          key: buttonId + keySuffix,
          props: { button, items },
        })
    }
  }
  if (
    attrs['data-slot'] === 'calendar' &&
    (attrs['id'] === 'sidebar-12-calendar' ||
      attrs['id'] === 'sidebar-15-right-calendar')
  )
    return BlockCalendar(h, { key: attrs['id'] + keySuffix })

  if (path.endsWith('--sidebar-13') && node.tag === 'button') {
    const dialogId = 'sidebar-13-settings-dialog'
    const dialog = () =>
      document.getElementById(dialogId) as HTMLDialogElement | null
    if (text(node) === 'Open Dialog')
      return Button(h, { size: 'sm' })
        .on('click', () => {
          dialog()?.showModal()
          return DocsMessage.ChartEvent()
        })
        .attrs({ 'aria-haspopup': 'dialog', 'aria-controls': dialogId })
        .children('Open Dialog')
    if (attrs['data-slot'] === 'dialog-close')
      return Button(h, {
        size: 'icon-sm',
        variant: 'ghost',
        className: node.className ?? '',
      })
        .on('click', () => {
          dialog()?.close()
          return DocsMessage.ChartEvent()
        })
        .attr('aria-label', 'Close')
        .children(Icon(h, { name: 'x', size: 'sm' }))
  }

  if (
    /--login-0[34]$/.test(path) &&
    node.children?.some(
      child =>
        typeof child === 'object' &&
        child.tag === 'button' &&
        text(child) === 'Login',
    )
  )
    return BlockLogin(h, { key: 'block-login' })
  return undefined
}

import { Command, Mount, UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { DialogTrigger, Drawer } from 'effect/ui/kit'
import { Effect, Queue, Schema, Stream } from 'effect'

const Side = Schema.Literals(['left', 'right'])
const Props = Schema.Struct({
  id: Schema.String,
  open: Schema.optional(Schema.Boolean),
  defaultOpen: Schema.optional(Schema.Boolean),
  mobileOpen: Schema.optional(Schema.Boolean),
  responsive: Schema.optional(Schema.Boolean),
  side: Schema.optional(Side),
  storageKey: Schema.optional(Schema.String),
  shortcut: Schema.optional(Schema.Boolean),
})
const Message = UiSchema.TaggedEnum({
  Toggled: {},
  OpenMobile: {
    open: Schema.Boolean,
    triggerId: Schema.optional(Schema.NullOr(Schema.String)),
  },
  Resized: { mobile: Schema.Boolean },
  Restored: { open: Schema.Boolean },
  Saved: {},
})
type Message = typeof Message.Type
const Events = UiSchema.TaggedEnum({
  Changed: { open: Schema.Boolean },
  MobileChanged: { open: Schema.Boolean },
})
const Persist = Command.make(
  'CreaseSidebarPersist',
  { args: { key: Schema.String, open: Schema.Boolean }, mode: 'switch' },
  ({ key, open }) =>
    Effect.sync(() => {
      document.cookie = `${encodeURIComponent(key)}=${String(open)}; Path=/; Max-Age=604800; SameSite=Lax`
      return Message.Saved()
    }),
)
const Watch = Mount.makeStream(
  'ObserveCreaseSidebar',
  {
    args: {
      key: Schema.NullOr(Schema.String),
      responsive: Schema.Boolean,
      shortcut: Schema.Boolean,
    },
  },
  (root: HTMLDivElement, initial, changes) =>
    Stream.callback<Message>(queue =>
      Effect.gen(function* () {
        const doc = root.ownerDocument
        const browser = doc.defaultView
        if (browser === null) return yield* Effect.never
        let settings = initial
        const media = browser.matchMedia('(max-width: 767px)')
        const resize = () =>
          Queue.offerUnsafe(
            queue,
            Message.Resized({ mobile: settings.responsive && media.matches }),
          )
        const restore = () => {
          if (settings.key === null) return
          const prefix = `${encodeURIComponent(settings.key)}=`
          const found = doc.cookie
            .split(';')
            .map(pair => pair.trim())
            .find(pair => pair.startsWith(prefix))
            ?.slice(prefix.length)
          if (found === 'true' || found === 'false')
            Queue.offerUnsafe(
              queue,
              Message.Restored({ open: found === 'true' }),
            )
        }
        const key = (event: KeyboardEvent) => {
          if (
            !settings.shortcut ||
            event.defaultPrevented ||
            (!event.ctrlKey && !event.metaKey) ||
            event.altKey ||
            event.key.toLowerCase() !== 'b' ||
            (event.target instanceof HTMLElement &&
              (event.target.isContentEditable ||
                event.target.matches('input, textarea')))
          )
            return
          const scopes = doc.querySelectorAll('[data-slot="sidebar-wrapper"]')
          if (
            scopes.length > 1 &&
            (doc.activeElement?.closest('[data-slot="sidebar-wrapper"]') ??
              scopes.item(0)) !== root
          )
            return
          event.preventDefault()
          Queue.offerUnsafe(queue, Message.Toggled())
        }
        yield* Effect.acquireRelease(
          Effect.sync(() => {
            media.addEventListener('change', resize)
            doc.addEventListener('keydown', key)
            restore()
            resize()
          }),
          () =>
            Effect.sync(() => {
              media.removeEventListener('change', resize)
              doc.removeEventListener('keydown', key)
            }),
        )
        yield* Stream.runForEach(changes, args =>
          Effect.sync(() => {
            const previous = settings
            settings = args
            if (previous.key !== args.key) restore()
            if (previous.responsive !== args.responsive) resize()
          }),
        )
        return yield* Effect.never
      }),
    ),
)

const Shared = Schema.Struct({
  id: Schema.String,
  side: Side,
  mobile: Schema.Boolean,
  mobileOpen: Schema.Boolean,
  triggerId: Schema.NullOr(Schema.String),
})

/* Owns the sidebar state. The mobile drawer is a separate reader below it
   (`SidebarDrawerBehavior`), not a headless child: a child would wrap the
   whole view, so every dialog in the inset would count as nested in the
   drawer's dialog and lose its backdrop. */
export const SidebarBehavior = Html.component({
  name: 'CreaseSidebar',
  props: Props,
  model: Schema.Struct({
    open: Schema.Boolean,
    mobile: Schema.Boolean,
    mobileOpen: Schema.Boolean,
    triggerId: Schema.NullOr(Schema.String),
  }),
  message: Message,
  events: Events,
  shares: {
    value: ({ model, props }) => ({
      id: props.id,
      side: props.side ?? 'left',
      mobile: model.mobile,
      mobileOpen: props.mobileOpen ?? model.mobileOpen,
      triggerId: model.triggerId,
    }),
    schema: Shared,
    receives: ['OpenMobile'],
  },
}).make({
  init: ({ props }) => ({
    open: props.defaultOpen ?? true,
    mobile: false,
    mobileOpen: false,
    triggerId: null,
  }),
  update: {
    Toggled: $ => {
      if ($.model.mobile) {
        const open = !($.props.mobileOpen ?? $.model.mobileOpen)
        return $.evolve({ mobileOpen: open }).emit(
          Events.MobileChanged({ open }),
        )
      }
      const open = !($.props.open ?? $.model.open)
      const step = $.evolve({ open }).emit(Events.Changed({ open }))
      return $.props.storageKey === undefined
        ? step
        : step.run(Persist.make({ key: $.props.storageKey, open }))
    },
    OpenMobile: ($, { open, triggerId }) =>
      $.evolve({
        mobileOpen: open,
        triggerId: triggerId ?? $.model.triggerId,
      }).emit(Events.MobileChanged({ open })),
    Resized: ($, { mobile }) =>
      $.model.mobile === mobile
        ? $.model
        : $.evolve({ mobile, mobileOpen: false }),
    Restored: ($, { open }) =>
      $.props.open === undefined ? $.evolve({ open }) : $.model,
    Saved: $ => $.model,
  },
  parts: (p, model) => {
    const open = p.props.open ?? model.open
    const mobileOpen = p.props.mobileOpen ?? model.mobileOpen
    const panelId = `${p.props.id}-panel`
    return {
      open,
      mobile: model.mobile,
      mobileOpen,
      root: p.part('div', element =>
        element.onMount(
          Watch({
            key: p.props.storageKey ?? null,
            responsive: p.props.responsive !== false,
            shortcut: p.props.shortcut !== false,
          }),
        ),
      ),
      /* On mobile the toggle is the drawer's external trigger: the drawer
         counts a press on it as its own and returns focus to it. */
      toggle: p.part('button', element =>
        model.mobile
          ? DialogTrigger(
              { button: element },
              {
                element: element.attr('type', 'button'),
                props: { open: mobileOpen, popupId: panelId },
                onPress: ({ triggerId }) =>
                  Message.OpenMobile({ open: true, triggerId }),
              },
            )
          : element
              .attrs({
                type: 'button',
                'aria-controls': panelId,
                'aria-expanded': open ? 'true' : 'false',
              })
              .on('click', Message.Toggled()),
      ),
    }
  },
})

const DrawerMessage = UiSchema.TaggedEnum({
  RequestedOpen: { triggerId: Schema.NullOr(Schema.String) },
  RequestedClose: {},
})

/** The mobile drawer of the nearest `SidebarBehavior` above it. Render it
    where the drawer belongs; the inset stays outside its dialog. */
export const SidebarDrawerBehavior = Html.component({
  name: 'CreaseSidebarDrawer',
  model: Schema.Struct({}),
  message: DrawerMessage,
  reads: { sidebar: SidebarBehavior },
}).make({
  init: () => ({}),
  update: {
    RequestedOpen: ($, { triggerId }) =>
      $.send(SidebarBehavior, Message.OpenMobile({ open: true, triggerId })),
    RequestedClose: $ =>
      $.send(SidebarBehavior, Message.OpenMobile({ open: false })),
  },
  parts: p => {
    const sidebar = p.reads.sidebar
    return p.child(Drawer, {
      props: {
        id: `${sidebar.id}-panel`,
        open: sidebar.mobile && sidebar.mobileOpen,
        triggerId: sidebar.triggerId,
        swipeDirection: sidebar.side,
      },
      onEmit: {
        RequestedOpen: ({ triggerId }) =>
          DrawerMessage.RequestedOpen({ triggerId }),
        RequestedClose: () => DrawerMessage.RequestedClose(),
        Settled: () => undefined,
        Snapped: () => undefined,
      },
      parts: drawer => drawer,
    })
  },
})

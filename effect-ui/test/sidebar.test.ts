import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { AlertDialog } from '../src/ui/alert-dialog'
import { Dialog } from '../src/ui/dialog'
import { Sidebar } from '../src/ui/sidebar'

const Page = Html.component({
  name: 'SidebarPage',
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h =>
    Sidebar(h, {
      props: { id: 'app' },
      navigation: sidebar => sidebar.content({ children: 'Navigation' }),
      children: [
        Dialog(h, {
          key: 'edit',
          props: { defaultOpen: true },
          title: 'Edit booking',
          trigger: h.button.children('Edit'),
        }),
      ],
    }),
})

test('a dialog in the sidebar inset is a top-level dialog', async () => {
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Page, {}))
  const portal = /<div[^>]*data-slot="dialog"[^>]*>[\s\S]*?role="dialog"/.exec(
    html,
  )?.[0]
  assert.ok(portal, 'the open dialog renders')
  assert.doesNotMatch(portal, /\sdata-nested(?:=""|[\s>])/)
  assert.match(portal, /bg-black\/50/, 'the dialog draws its backdrop')
  assert.match(html, /data-slot="sidebar-inset"/)
})

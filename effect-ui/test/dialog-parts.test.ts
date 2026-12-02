import assert from 'node:assert/strict'
import { test } from 'node:test'

import type { View } from 'effect/ui'
import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { AlertDialog } from '../src/ui/alert-dialog'
import { Dialog } from '../src/ui/dialog'

const render = (view: (h: Html.H<'Saved'>) => View.Content<'Saved', never>) =>
  Effect.runPromise(
    HtmlServer.renderToHtml(
      Html.component({
        name: 'DialogParts',
        model: Schema.Null,
        message: Schema.Literal('Saved'),
      }).make({ init: () => null, update: $ => $.model, view }),
      {},
    ),
  ).then(({ html }) => html)

test('Dialog content and footer can use the dialog parts', async () => {
  const html = await render(h =>
    Dialog(h, {
      props: { defaultOpen: true },
      title: 'Edit profile',
      trigger: h.button.children('Edit'),
      content: dialog =>
        dialog.initialFocus(h.input.attr('name', 'display-name')),
      footer: dialog => [
        dialog.close(h.button).children('Cancel'),
        h.button.attr('type', 'submit').children('Save'),
      ],
    }),
  )
  assert.match(html, /data-slot="dialog-footer"[^>]*>[\s\S]*Cancel[\s\S]*Save/)
  assert.match(html, /<input[^>]*name="display-name"/)
})

test('Dialog content still accepts plain content', async () => {
  const html = await render(h =>
    Dialog(h, {
      props: { defaultOpen: true },
      title: 'Plain',
      trigger: h.button.children('Open'),
      content: h.p.children('Body text'),
    }),
  )
  assert.match(html, /<p>Body text<\/p>/)
  assert.doesNotMatch(html, /data-slot="dialog-footer"/)
})

test('AlertDialog footer replaces the default actions', async () => {
  const html = await render(h =>
    AlertDialog(h, {
      props: { open: true },
      title: 'Delete?',
      description: 'This cannot be undone.',
      actionLabel: 'Delete',
      onAction: 'Saved',
      content: 'Three files are affected.',
      footer: alert => alert.close(h.button).children('Understood'),
    }),
  )
  assert.match(html, /Three files are affected\./)
  assert.match(
    html,
    /data-slot="alert-dialog-footer"[^>]*><button[^>]*>Understood/,
  )
  assert.doesNotMatch(html, />Delete<\/button>/)
})

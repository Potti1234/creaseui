// A dialog drawn next to a closed drawer's popup, but inside the drawer
// component's view, counts as nested: it gets `data-nested` and no backdrop.
// Run: node effect-ui/repros/dialog-inside-closed-drawer.mjs [--no-drawer | --not-nested]
import assert from 'node:assert/strict'

import { Html, HtmlServer } from 'effect/ui/html'
import { Dialog, Drawer } from 'effect/ui/kit'
import { Effect, Schema } from 'effect'

const withoutDrawer = process.argv.includes('--no-drawer')
const notNested = process.argv.includes('--not-nested')
const ignore = {
  RequestedOpen: () => undefined,
  RequestedClose: () => undefined,
  Settled: () => undefined,
}

const Page = Html.component({
  name: 'Page',
  model: Schema.Null,
  message: Schema.Never,
}).make({
  init: () => null,
  update: $ => $.model,
  view: h => {
    const pageDialog = Dialog(h, {
      key: 'page-dialog',
      props: { open: true, ...(notNested ? { nested: false } : {}) },
      onEmit: ignore,
      view: dialog =>
        dialog
          .portal(h.div)
          ?.children(
            dialog.backdrop(h.div.attr('data-repro', 'backdrop')),
            dialog
              .viewport(h.div.attr('data-repro', 'viewport'))
              .children(
                dialog
                  .popup(h.div)
                  .children(dialog.title(h.h2).children('Edit')),
              ),
          ),
    })
    return withoutDrawer
      ? h.main(pageDialog)
      : Drawer(h, {
          key: 'navigation-drawer',
          props: { open: false },
          onEmit: { ...ignore, Snapped: () => undefined },
          // The closed drawer's popup is not drawn; the page content sits
          // beside it, as in an app shell with a mobile navigation drawer.
          view: drawer =>
            h.div(
              drawer.trigger(h.button).children('Menu'),
              h.main(pageDialog),
            ),
        })
  },
})

const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Page, {}))
const viewport = /<div[^>]*data-repro="viewport"[^>]*>/.exec(html)?.[0] ?? ''
const nested = /\sdata-nested(?:=""|\s|>)/.test(viewport)
const backdrop = html.includes('data-repro="backdrop"')
console.log(
  `${withoutDrawer ? 'Top-level' : 'Inside closed drawer'}${notNested ? ' with nested: false' : ''}: data-nested=${nested}, backdrop=${backdrop}`,
)
assert.equal(nested, false, 'the page dialog is marked as nested')
assert.equal(backdrop, true, 'the page dialog has no backdrop')

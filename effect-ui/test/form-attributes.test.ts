import assert from 'node:assert/strict'
import { test } from 'node:test'

import { Html, HtmlServer } from 'effect/ui/html'
import { Effect, Schema } from 'effect'

import { Input } from '../src/ui/input'
import { NativeSelect } from '../src/ui/native-select'
import { Textarea } from '../src/ui/textarea'

const Message = Schema.Literals(['Changed', 'Blurred'])

const render = Effect.runPromise(
  HtmlServer.renderToHtml(
    Html.component({
      name: 'FormAttributes',
      model: Schema.Null,
      message: Message,
    }).make({
      init: () => null,
      update: $ => $.model,
      view: h =>
        h.form(
          Input(h, {
            id: 'email',
            type: 'email',
            name: 'email',
            autoComplete: 'email',
            inputMode: 'email',
            ariaLabel: 'Email address',
            placeholder: 'you@example.com',
            attrs: { spellcheck: 'false' },
            description: 'We never share it.',
            invalid: true,
            props: { value: '' },
          }),
          Input(h, {
            id: 'start',
            type: 'time',
            element: h.input.attrs({ step: '900', name: 'kept' }),
            onChange: () => 'Changed',
            onBlur: 'Blurred',
            props: { value: '09:00' },
          }),
          Textarea(h, {
            id: 'note',
            value: '',
            name: 'note',
            rows: 3,
            ariaLabel: 'Note',
            attrs: { maxlength: '200' },
          }),
          NativeSelect(h, {
            id: 'role',
            name: 'role',
            ariaLabel: 'Role',
            value: 'a',
            options: [{ value: 'a', label: 'A' }],
          }),
        ),
    }),
    {},
  ),
).then(({ html }) => html)

const tag = (html: string, id: string) =>
  new RegExp(`<[a-z]+(?=[^>]* id="${id}")[^>]*>`).exec(html)?.[0] ?? ''

test('Input takes typed native attributes and keeps its own', async () => {
  const email = tag(await render, 'email')
  for (const attribute of [
    'type="email"',
    'name="email"',
    'autocomplete="email"',
    'inputmode="email"',
    'aria-label="Email address"',
    'placeholder="you@example.com"',
    'spellcheck="false"',
    'aria-invalid="true"',
    'aria-describedby="email-description"',
  ])
    assert.ok(email.includes(attribute), `${attribute} in ${email}`)
  const start = tag(await render, 'start')
  for (const attribute of ['type="time"', 'step="900"', 'name="kept"'])
    assert.ok(start.includes(attribute), `${attribute} in ${start}`)
})

test('Textarea and NativeSelect take typed native attributes', async () => {
  const note = tag(await render, 'note')
  for (const attribute of [
    'name="note"',
    'rows="3"',
    'aria-label="Note"',
    'maxlength="200"',
  ])
    assert.ok(note.includes(attribute), `${attribute} in ${note}`)
  const role = tag(await render, 'role')
  for (const attribute of ['name="role"', 'aria-label="Role"'])
    assert.ok(role.includes(attribute), `${attribute} in ${role}`)
})

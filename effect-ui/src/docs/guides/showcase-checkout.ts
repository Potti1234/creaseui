import { Command, UiSchema, type View } from '@effect/ui'
import { Html, HtmlCommand } from '@effect/ui/html'
import { Schema } from 'effect'

import {
  Button,
  Field,
  Form,
  Icon,
  Input,
  RadioGroup,
  Select,
} from '#components'

const Delivery = Schema.Literals(['standard', 'express', 'pickup'])
const deliveries = [
  {
    value: 'standard',
    label: 'Standard',
    description: '$8.00 · arrives Sep 28',
    price: 8,
  },
  {
    value: 'express',
    label: 'Express',
    description: '$12.00 · arrives Sep 22',
    price: 12,
  },
  {
    value: 'pickup',
    label: 'Store pickup',
    description: 'Free · South End depot',
    price: 0,
  },
] as const
const countries = ['United States', 'Canada', 'United Kingdom', 'Germany'].map(
  value => ({ value, label: value }),
)
const products = [
  { name: 'Canvas Field Jacket', quantity: 1, total: 168 },
  { name: 'Merino Crew Sock · 3 pack', quantity: 2, total: 64 },
  { name: 'Enamel Camp Mug', quantity: 1, total: 16 },
] as const
const subtotal = products.reduce((sum, item) => sum + item.total, 0)
const tax = 12.4
const money = (value: number) => `$${value.toFixed(2)}`
const AddressFields = [
  'firstName',
  'lastName',
  'address',
  'city',
  'postal',
] as const
const contact = [
  ['email', 'Email', 'email', 'you@example.com'],
  ['phone', 'Phone (optional)', 'tel', ''],
] as const
const shipping = [
  ['firstName', 'First name', 'text', ''],
  ['lastName', 'Last name', 'text', ''],
  ['address', 'Street address', 'text', ''],
  ['city', 'City', 'text', ''],
  ['postal', 'Postal code', 'text', ''],
] as const
const payment = [
  ['card', 'Card number', 'text', '4242 4242 4242 4242'],
  ['expiry', 'Expiry', 'text', 'MM/YY'],
  ['cvc', 'CVC', 'text', '123'],
] as const
const Fields = Schema.Record(Schema.String, Schema.String)
const CheckoutInput = Html.ref('ShowcaseCheckoutInput', 'input')
const Events = UiSchema.TaggedEnum({
  ToggledSidebar: { mobile: Schema.Boolean },
})
const Message = UiSchema.TaggedEnum({
  ToggledSidebar: { mobile: Schema.Boolean },
  Edited: { name: Schema.String, value: Schema.String },
  SelectedCountry: { value: Schema.String },
  ToggledCountry: { open: Schema.Boolean },
  SelectedDelivery: { value: Delivery },
  Submitted: {},
  Reset: {},
})
const initial = () => ({
  fields: {},
  errors: {},
  country: countries[0]!.value,
  countryOpen: false,
  delivery: 'standard' as const,
  confirmed: false,
})

export const ShowcaseCheckout = Html.component({
  name: 'ShowcaseCheckout',
  model: Schema.Struct({
    fields: Fields,
    errors: Fields,
    country: Schema.String,
    countryOpen: Schema.Boolean,
    delivery: Delivery,
    confirmed: Schema.Boolean,
  }),
  message: Message,
  events: Events,
}).make({
  init: initial,
  update: {
    ToggledSidebar: ($, event) => $.emit(event),
    Edited: ($, { name, value }) => {
      const { [name]: _cleared, ...errors } = $.model.errors
      return $.evolve({ fields: { ...$.model.fields, [name]: value }, errors })
    },
    SelectedCountry: ($, { value }) =>
      $.evolve({ country: value, countryOpen: false }),
    ToggledCountry: ($, { open }) => $.evolve({ countryOpen: open }),
    SelectedDelivery: ($, { value }) =>
      $.evolve({
        delivery: value,
        errors:
          value === 'pickup'
            ? Object.fromEntries(
                Object.entries($.model.errors).filter(
                  ([field]) => !AddressFields.some(name => name === field),
                ),
              )
            : $.model.errors,
      }),
    Submitted: $ => {
      const { fields, delivery } = $.model
      const errors: Record<string, string> = {}
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email?.trim() ?? ''))
        errors.email = 'Enter a valid email address.'
      if (delivery !== 'pickup') {
        for (const [name, label] of shipping) {
          if (!fields[name]?.trim()) errors[name] = `${label} is required.`
        }
      }
      if (!/^\d{12,19}$/.test(fields.card?.replaceAll(/[ -]/g, '') ?? ''))
        errors.card = 'Enter a card number with 12 to 19 digits.'
      if (!/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(fields.expiry?.trim() ?? ''))
        errors.expiry = 'Use MM/YY.'
      if (!/^\d{3,4}$/.test(fields.cvc?.trim() ?? ''))
        errors.cvc = 'Enter a 3- or 4-digit security code.'
      const firstInvalid = Object.keys(errors)[0]
      return firstInvalid === undefined
        ? $.evolve({ confirmed: true, fields: {}, errors: {} })
        : $.evolve({ errors }).run(
            HtmlCommand.Focus.make({
              ref: CheckoutInput.at(firstInvalid),
            }).pipe(Command.asNoop),
          )
    },
    Reset: $ => $.evolve(initial()),
  },
  view: (h, model) => {
    const delivery =
      deliveries.find(item => item.value === model.delivery) ?? deliveries[0]
    const total = money(subtotal + delivery.price + tax)
    const field = ([name, label, type, placeholder]: readonly [
      string,
      string,
      string,
      string,
    ]) => {
      const id = `checkout-${name}`
      const error = model.errors[name]
      return Field(h, {
        key: name,
        props: { id, invalid: error !== undefined },
        label,
        error,
        control: field =>
          Input(h, {
            id,
            element: field.control(h.input.ref(CheckoutInput.at(name))).attrs({
              type,
              placeholder,
              inputmode:
                name === 'card' || name === 'cvc' ? 'numeric' : undefined,
              autocomplete: 'off',
            }),
            props: { value: model.fields[name] ?? '' },
            onUpdate: ({ value }) => Message.Edited({ name, value }),
          }),
      })
    }
    const group = (
      title: string,
      ...children: View.Children<typeof Message.Type>
    ) =>
      h.section
        .class('grid min-w-0 gap-4 rounded-xl border bg-card p-4')
        .children(h.h2.class('font-semibold').children(title), ...children)
    const sidebar = (mobile: boolean) =>
      Button(h, {
        variant: 'ghost',
        size: 'icon-sm',
        className: mobile ? 'md:hidden' : 'hidden md:inline-flex',
        onPress: Message.ToggledSidebar({ mobile }),
      })
        .attr('aria-label', 'Toggle Sidebar')
        .children(Icon(h, { name: 'panel-left', size: 'sm' }))
    const line = (label: string, price: string) =>
      h.div
        .class('flex items-baseline justify-between gap-3')
        .children(
          h.dt.children(label),
          h.dd.class('shrink-0 tabular-nums').children(price),
        )
    return h.div
      .class('min-w-0')
      .attr('data-showcase-block', 'checkout')
      .children(
        h.header
          .class('flex items-center gap-2 border-b p-4')
          .children(
            sidebar(true),
            sidebar(false),
            h.h1.class('font-semibold').children('Checkout'),
          ),
        model.confirmed
          ? h.section
              .class('m-4 grid max-w-lg gap-4 rounded-xl border bg-card p-5')
              .attr('role', 'status')
              .children(
                h.h2
                  .class('text-lg font-semibold')
                  .children('Demo order confirmed'),
                h.p
                  .class('text-sm text-muted-foreground')
                  .children(`${delivery.label} · ${total}`),
                Button(h, {
                  variant: 'outline',
                  className: 'justify-self-start',
                  onPress: Message.Reset(),
                }).children('Reset checkout'),
              )
          : Form(h, {
              key: 'checkout',
              element: h.form.attr('aria-label', 'Demo checkout'),
              className:
                'grid min-w-0 items-start gap-4 p-4 min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)]',
              onSubmit: () => Message.Submitted(),
              validate: false,
              children: [
                h.div.class('grid min-w-0 gap-4').children(
                  group(
                    'Contact',
                    h.div
                      .class('grid gap-3 sm:grid-cols-2')
                      .children(contact.map(field)),
                  ),
                  group(
                    'Delivery method',
                    RadioGroup(h, {
                      id: 'checkout-delivery',
                      ariaLabel: 'Delivery method',
                      props: { value: model.delivery },
                      items: deliveries,
                      onEmit: {
                        Picked: ({ value }) =>
                          Schema.is(Delivery)(value)
                            ? Message.SelectedDelivery({ value })
                            : undefined,
                      },
                    }),
                  ),
                  model.delivery === 'pickup'
                    ? undefined
                    : group(
                        'Shipping',
                        h.div
                          .class('grid min-w-0 gap-3 sm:grid-cols-2')
                          .children(
                            shipping.map(field),
                            Field(h, {
                              key: 'country',
                              props: { id: 'checkout-country' },
                              label: 'Country',
                              control: () =>
                                Select(h, {
                                  ariaLabel: 'Country',
                                  className: 'w-full!',
                                  props: {
                                    id: 'checkout-country',
                                    items: countries,
                                    value: model.country,
                                    open: model.countryOpen,
                                    modal: false,
                                    alignItemWithTrigger: false,
                                    positionMethod: 'fixed',
                                  },
                                  onEmit: {
                                    Picked: ({ value }) =>
                                      typeof value === 'string'
                                        ? Message.SelectedCountry({ value })
                                        : undefined,
                                    RequestedOpen: () =>
                                      Message.ToggledCountry({ open: true }),
                                    RequestedClose: () =>
                                      Message.ToggledCountry({ open: false }),
                                    Settled: () => undefined,
                                  },
                                }),
                            }),
                          ),
                      ),
                  group(
                    'Payment',
                    h.p
                      .class('text-sm text-muted-foreground')
                      .children('Use test details for this demo.'),
                    h.div
                      .class('grid min-w-0 gap-3 sm:grid-cols-2')
                      .children(payment.map(field)),
                  ),
                ),
                group(
                  'Order summary',
                  h.ul.class('grid gap-3 text-sm').children(
                    products.map(item =>
                      h.li
                        .key(item.name)
                        .class('flex items-start justify-between gap-3')
                        .children(
                          h.div
                            .class('min-w-0')
                            .children(
                              h.p.class('font-medium').children(item.name),
                              h.p
                                .class('text-xs text-muted-foreground')
                                .children(`Qty ${item.quantity}`),
                            ),
                          h.span
                            .class('shrink-0 tabular-nums')
                            .children(money(item.total)),
                        ),
                    ),
                  ),
                  h.dl
                    .class('grid gap-2 border-t pt-3 text-sm')
                    .children(
                      line('Subtotal', money(subtotal)),
                      line('Shipping', money(delivery.price)),
                      line('Tax', money(tax)),
                      h.div
                        .class('border-t pt-2 font-semibold')
                        .children(line('Total', total)),
                    ),
                  Button(h, { type: 'submit', className: 'w-full' }).children(
                    `Pay ${total}`,
                  ),
                ),
              ],
            }),
      )
  },
})

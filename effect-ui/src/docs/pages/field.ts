import { UiSchema, type View } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import {
  Button,
  Checkbox,
  Field,
  Form,
  Input,
  RadioGroup,
  Select,
  Slider,
  Switch,
  Textarea,
} from '#components'
import type { FieldParts } from '../../behaviors/field'
import { defineComponentDocs, type DocsExampleImplementation } from '../types'
import { exampleApplicationSource } from './source'

const Message = UiSchema.TaggedEnum({
  ChangedText: { field: Schema.String, value: Schema.String },
  ToggledCheck: { field: Schema.String, checked: Schema.Boolean },
  ChangedPrice: { price: Schema.Array(Schema.Number) },
  Submitted: {},
  Reset: {},
})
type Message = typeof Message.Type

const initialModel = () => ({
  text: { plan: 'monthly', environment: 'kubernetes' },
  checks: {
    sameAsShipping: true,
    hardDisks: true,
    syncFolders: true,
    push: true,
  },
  price: [200, 800],
  submitted: false,
})

const selectItems = (values: readonly string[]) =>
  values.map(value => ({ value, label: value }))
const months = selectItems(
  Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0')),
)
const years = selectItems(['2024', '2025', '2026', '2027', '2028', '2029'])
const expirySelectClass =
  'w-full! text-base! md:text-sm! max-[359px]:gap-1! max-[359px]:px-1.5!'
const departments = [
  { value: 'engineering', label: 'Engineering' },
  { value: 'design', label: 'Design' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'sales', label: 'Sales' },
  { value: 'support', label: 'Customer Support' },
  { value: 'hr', label: 'Human Resources' },
  { value: 'finance', label: 'Finance' },
  { value: 'operations', label: 'Operations' },
]

const FieldDemo = Html.component({
  name: 'DocsFieldDemo',
  props: Schema.Struct({ kind: Schema.String, idPrefix: Schema.String }),
  model: Schema.Struct({
    text: Schema.Record(Schema.String, Schema.String),
    checks: Schema.Record(Schema.String, Schema.Boolean),
    price: Schema.Array(Schema.Number),
    submitted: Schema.Boolean,
  }),
  message: Message,
}).make({
  init: initialModel,
  update: {
    ChangedText: ($, { field, value }) =>
      $.evolve({ text: { ...$.model.text, [field]: value } }),
    ToggledCheck: ($, { field, checked }) =>
      $.evolve({ checks: { ...$.model.checks, [field]: checked } }),
    ChangedPrice: ($, { price }) => $.evolve({ price }),
    Submitted: $ => $.evolve({ submitted: true }),
    Reset: $ => $.evolve(initialModel()),
  },
  view: (h, model) => {
    const { kind, idPrefix: id } = h.props
    const fieldId = (key: string) => `${id}-${key}`
    const field = (
      key: string,
      label: string,
      control: (parts: FieldParts) => View.Input<Message>,
      description?: string,
    ) =>
      Field(h, {
        props: { id: fieldId(key) },
        label,
        description,
        control,
      })
    const input = (
      key: string,
      placeholder: string,
      extra: {
        type?: string
        required?: boolean
        inputmode?: 'numeric'
        'aria-describedby'?: string
      } = {},
      parts?: FieldParts,
    ) =>
      Input(h, {
        id: fieldId(key),
        element: (parts?.control(h.input) ?? h.input).attrs({
          type: extra.type,
          placeholder,
          inputmode: extra.inputmode,
          ...(extra.required ? { required: '' } : {}),
          ...(extra['aria-describedby'] === undefined
            ? {}
            : { 'aria-describedby': extra['aria-describedby'] }),
        }),
        props: { value: model.text[key] ?? '' },
        onUpdate: ({ value }) => Message.ChangedText({ field: key, value }),
      })
    const textarea = (
      key: string,
      placeholder: string,
      resize: 'vertical' | 'none' = 'vertical',
      parts?: FieldParts,
      rows?: number,
    ) =>
      Textarea(h, {
        id: fieldId(key),
        element: (parts?.control(h.textarea) ?? h.textarea).attrs({
          placeholder,
          rows: rows === undefined ? undefined : String(rows),
        }),
        resize,
        value: model.text[key] ?? '',
        onInput: value => Message.ChangedText({ field: key, value }),
      })
    const select = (
      key: string,
      label: string,
      placeholder: string,
      items: readonly { value: string; label: string }[],
      className = 'w-full!',
    ) =>
      Select(h, {
        key,
        ariaLabel: label,
        direction: kind === 'rtl' ? 'rtl' : 'ltr',
        className,
        props: {
          id: fieldId(key),
          items,
          value: model.text[key] ?? null,
          placeholder,
        },
        onEmit: event =>
          event._tag === 'Picked' && typeof event.value === 'string'
            ? Message.ChangedText({ field: key, value: event.value })
            : undefined,
      })
    const checkbox = (
      key: string,
      label: string,
      disabled = false,
      description?: string,
    ) =>
      Checkbox(h, {
        key,
        id: fieldId(key),
        label,
        description,
        props: {
          checked: model.checks[key] ?? false,
          disabled,
          name: key,
          value: 'on',
        },
        onEmit: {
          Toggled: ({ checked }) =>
            Message.ToggledCheck({ field: key, checked }),
        },
      })
    if (kind === 'payment' || kind === 'rtl') {
      const rtl = kind === 'rtl'
      const copy = rtl
        ? {
            paymentMethod: 'طريقة الدفع',
            secureTransactions: 'جميع المعاملات آمنة ومشفرة',
            nameOnCard: 'الاسم على البطاقة',
            cardNumber: 'رقم البطاقة',
            cardNumberDescription: 'أدخل رقم البطاقة المكون من 16 رقمًا',
            month: 'الشهر',
            year: 'السنة',
            billingAddress: 'عنوان الفوترة',
            billingAddressDescription:
              'عنوان الفوترة المرتبط بطريقة الدفع الخاصة بك',
            sameAsShipping: 'نفس عنوان الشحن',
            comments: 'تعليقات',
            commentsPlaceholder: 'أضف أي تعليقات إضافية',
            submit: 'إرسال',
            cancel: 'إلغاء',
          }
        : {
            paymentMethod: 'Payment Method',
            secureTransactions: 'All transactions are secure and encrypted',
            nameOnCard: 'Name on Card',
            cardNumber: 'Card Number',
            cardNumberDescription: 'Enter your 16-digit card number',
            month: 'Month',
            year: 'Year',
            billingAddress: 'Billing Address',
            billingAddressDescription:
              'The billing address associated with your payment method',
            sameAsShipping: 'Same as shipping address',
            comments: 'Comments',
            commentsPlaceholder: 'Add any additional comments',
            submit: 'Submit',
            cancel: 'Cancel',
          }
      return Form(h, {
        element: h.form
          .attrs({
            dir: rtl ? 'rtl' : undefined,
            'aria-label': copy.paymentMethod,
          })
          .class('flex w-full max-w-md flex-col gap-7')
          .on('reset', Message.Reset(), { preventDefault: 'always' }),
        validate: true,
        onSubmit: () => Message.Submitted(),
        children: [
          h.fieldset
            .class('m-0 flex min-w-0 flex-col gap-6 border-0 p-0')
            .children(
              h.legend
                .class('mb-1.5 text-base font-medium')
                .children(copy.paymentMethod),
              h.p
                .class('m-0 text-sm text-muted-foreground')
                .children(copy.secureTransactions),
              h.div.class('flex w-full flex-col gap-7').children(
                field('card-name', copy.nameOnCard, parts =>
                  input('card-name', 'Evil Rabbit', { required: true }, parts),
                ),
                field(
                  'card-number',
                  copy.cardNumber,
                  parts =>
                    input(
                      'card-number',
                      '1234 5678 9012 3456',
                      {
                        required: true,
                        inputmode: 'numeric',
                      },
                      parts,
                    ),
                  copy.cardNumberDescription,
                ),
                h.div
                  .class('grid grid-cols-3 items-end gap-4 max-[359px]:gap-2')
                  .children(
                    field('month', copy.month, () =>
                      select(
                        'month',
                        copy.month,
                        'MM',
                        months,
                        expirySelectClass,
                      ),
                    ),
                    field('year', copy.year, () =>
                      select(
                        'year',
                        copy.year,
                        'YYYY',
                        years,
                        expirySelectClass,
                      ),
                    ),
                    field('cvv', 'CVV', parts =>
                      input(
                        'cvv',
                        '123',
                        {
                          required: true,
                          inputmode: 'numeric',
                        },
                        parts,
                      ),
                    ),
                  ),
              ),
            ),
          h.hr.class('m-0 h-px border-0 bg-border'),
          h.fieldset
            .class('m-0 flex min-w-0 flex-col gap-6 border-0 p-0')
            .children(
              h.legend
                .class('mb-1.5 text-base font-medium')
                .children(copy.billingAddress),
              h.p
                .class('m-0 text-sm text-muted-foreground')
                .children(copy.billingAddressDescription),
              checkbox('sameAsShipping', copy.sameAsShipping),
            ),
          field('comments', copy.comments, parts =>
            textarea('comments', copy.commentsPlaceholder, 'none', parts),
          ),
          h.div.class('flex items-center gap-2').children(
            Button(h, { type: 'submit' }).children(copy.submit),
            Button(h, {
              variant: 'outline',
              type: 'reset',
            }).children(copy.cancel),
          ),
          model.submitted
            ? h.p
                .attrs({ role: 'status' })
                .class('text-sm text-muted-foreground')
                .children(
                  rtl ? 'تمت تجربة نموذج الدفع.' : 'Payment form submitted.',
                )
            : undefined,
        ],
      })
    }
    if (kind === 'input') {
      const inputField = (
        key: string,
        label: string,
        placeholder: string,
        description: string,
        type?: string,
        descriptionFirst = false,
      ) =>
        h.div.class('flex w-full flex-col gap-2').children(
          h.label
            .class(
              'flex w-fit items-center gap-2 text-sm leading-snug font-medium',
            )
            .attr('for', fieldId(key))
            .children(label),
          descriptionFirst
            ? h.p
                .class('m-0 text-sm leading-normal text-muted-foreground')
                .attr('id', fieldId(`${key}-description`))
                .children(description)
            : undefined,
          input(key, placeholder, {
            ...(type === undefined ? {} : { type }),
            'aria-describedby': fieldId(`${key}-description`),
          }),
          descriptionFirst
            ? undefined
            : h.p
                .class('m-0 text-sm leading-normal text-muted-foreground')
                .attr('id', fieldId(`${key}-description`))
                .children(description),
        )
      return h.fieldset
        .class('m-0 flex w-full max-w-xs flex-col gap-6 border-0 p-0')
        .children(
          h.div
            .class('@container/field-group flex w-full flex-col gap-7')
            .children(
              inputField(
                'username',
                'Username',
                'Max Leiter',
                'Choose a unique username for your account.',
              ) as never,
              inputField(
                'password',
                'Password',
                '••••••••',
                'Must be at least 8 characters long.',
                'password',
                true,
              ) as never,
            ),
        )
    }
    if (kind === 'textarea')
      return h.div
        .class('w-full max-w-xs')
        .children(
          field(
            'feedback',
            'Feedback',
            parts =>
              textarea(
                'feedback',
                'Your feedback helps us improve...',
                'vertical',
                parts,
                4,
              ),
            'Share your thoughts about our service.',
          ),
        )
    if (kind === 'select')
      return h.div
        .class('w-full max-w-xs')
        .children(
          field(
            'department',
            'Department',
            () =>
              select(
                'department',
                'Department',
                'Choose department',
                departments,
              ),
            'Select your department or area of work.',
          ),
        )
    if (kind === 'slider') {
      const [min, max] = model.price
      return h.div.class('grid w-full max-w-xs gap-2').children(
        h.div.class('text-sm font-medium').children('Price Range'),
        h.p
          .class('text-sm text-muted-foreground')
          .children(`Set your budget range ($${min} - ${max}).`),
        Slider(h, {
          key: 'price',
          ariaLabel: 'Price Range',
          thumbLabels: ['Minimum price', 'Maximum price'],
          props: { value: model.price, min: 0, max: 1000, step: 10 },
          onEmit: {
            Moved: ({ value }) =>
              Message.ChangedPrice({
                price: typeof value === 'number' ? [value] : value,
              }),
            Committed: () => undefined,
          },
        }),
      )
    }
    if (kind === 'checkbox') {
      return h.div
        .class('@container/field-group flex w-full max-w-xs flex-col gap-7')
        .children(
          h.fieldset
            .class('m-0 flex flex-col gap-6 border-0 p-0')
            .children(
              h.legend
                .class('mb-3 text-sm font-medium')
                .children('Show these items on the desktop'),
              h.p
                .class(
                  'm-0 -mt-1.5 text-sm leading-normal text-muted-foreground',
                )
                .children('Select the items you want to show on the desktop.'),
              h.div
                .class('flex w-full flex-col gap-3')
                .children(
                  checkbox('hardDisks', 'Hard disks'),
                  checkbox('externalDisks', 'External disks'),
                  checkbox('cdsDvds', 'CDs, DVDs, and iPods'),
                  checkbox('connectedServers', 'Connected servers'),
                ),
            ),
          h.hr.class('m-0 h-px border-0 bg-border'),
          checkbox(
            'syncFolders',
            'Sync Desktop & Documents folders',
            false,
            'Your Desktop & Documents folders are being synced with iCloud Drive. You can access them from other devices.',
          ),
        )
    }
    if (kind === 'radio' || kind === 'choice') {
      const plan = kind === 'radio'
      const key = plan ? 'plan' : 'environment'
      const label = plan ? 'Subscription Plan' : 'Compute Environment'
      const description = plan
        ? 'Yearly and lifetime plans offer significant savings.'
        : 'Select the compute environment for your cluster.'
      const items = plan
        ? [
            { value: 'monthly', label: 'Monthly ($9.99/month)' },
            { value: 'yearly', label: 'Yearly ($99.99/year)' },
            { value: 'lifetime', label: 'Lifetime ($299.99)' },
          ]
        : [
            {
              value: 'kubernetes',
              label: 'Kubernetes',
              description: 'Run GPU workloads on a K8s cluster.',
            },
            {
              value: 'vm',
              label: 'Virtual Machine',
              description: 'Access a cluster to run GPU workloads.',
            },
          ]
      return h.fieldset
        .class('m-0 grid w-full max-w-xs gap-3 border-0 p-0')
        .children(
          h.legend.class('mb-1 text-sm font-medium').children(label),
          h.p.class('m-0 text-sm text-muted-foreground').children(description),
          RadioGroup(h, {
            id: fieldId(key),
            ariaLabel: label,
            items,
            props: { name: key, value: model.text[key] ?? null },
            onEmit: {
              Picked: ({ value }) => Message.ChangedText({ field: key, value }),
            },
          }),
        )
    }
    if (kind === 'switch')
      return Switch(h, {
        id: fieldId('mfa'),
        label: 'Multi-factor authentication',
        props: { checked: model.checks.mfa ?? false, value: 'mfa' },
        onToggle: ({ checked }) =>
          Message.ToggledCheck({ field: 'mfa', checked }),
      })
    if (kind === 'group') {
      const section = (
        title: string,
        description: View.Input<Message>,
        children: readonly View.Input<Message>[],
      ) =>
        h.fieldset
          .class('m-0 flex flex-col gap-6 border-0 p-0')
          .children(
            h.legend
              .class(
                'mb-1.5 flex w-fit items-center gap-2 text-sm leading-snug font-medium',
              )
              .children(title),
            h.p
              .class('m-0 text-sm leading-normal text-muted-foreground')
              .children(description),
            h.div.class('flex w-full flex-col gap-3').children(...children),
          )
      return h.div
        .class('@container/field-group flex w-full max-w-xs flex-col gap-7')
        .children(
          section(
            'Responses',
            'Get notified when ChatGPT responds to requests that take time, like research or image generation.',
            [checkbox('push', 'Push notifications', true)],
          ) as never,
          h.hr.class('m-0 h-px border-0 bg-border'),
          section(
            'Tasks',
            h.span.children(
              "Get notified when tasks you've created have updates. ",
              h.a
                .class('underline underline-offset-4')
                .attr('href', '#')
                .children('Manage tasks'),
            ),
            [
              checkbox('pushTasks', 'Push notifications'),
              checkbox('emailTasks', 'Email notifications'),
            ],
          ) as never,
        )
    }
    if (kind === 'responsive') {
      const responsiveField =
        'group/field flex w-full flex-col gap-2 @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto'
      return h.div.class('w-full max-w-lg').children(
        h.fieldset.class('m-0 flex flex-col gap-6 border-0 p-0').children(
          h.legend.class('mb-3 text-base font-medium').children('Profile'),
          h.p
            .class('m-0 -mt-1.5 text-sm leading-normal text-muted-foreground')
            .children('Fill in your profile information.'),
          h.div
            .class('@container/field-group flex w-full flex-col gap-7')
            .children(
              h.div.class(responsiveField).children(
                h.div
                  .class('flex flex-1 flex-col gap-1.5 leading-snug')
                  .children(
                    h.label
                      .class(
                        'flex w-fit items-center gap-2 text-sm leading-snug font-medium',
                      )
                      .attr('for', fieldId('name'))
                      .children('Name'),
                    h.p
                      .class('m-0 text-sm leading-normal text-muted-foreground')
                      .attr('id', fieldId('name-description'))
                      .children('Provide your full name for identification'),
                  ),
                input('name', 'Evil Rabbit', {
                  'aria-describedby': fieldId('name-description'),
                }),
              ),
              h.div.class(responsiveField).children(
                Button(h, {})
                  .attrs({ type: 'submit' })
                  .children('Submit') as never,
                Button(h, {
                  variant: 'outline',
                  onPress: Message.Reset(),
                })
                  .attrs({ type: 'button' })
                  .children('Cancel') as never,
              ),
            ),
        ),
      )
    }
    if (kind === 'fieldset')
      return h.fieldset
        .class('m-0 flex w-full max-w-sm flex-col gap-6 border-0 p-0')
        .children(
          h.legend
            .class('mb-3 text-base font-medium')
            .children('Address Information'),
          h.p
            .class('m-0 -mt-3 text-sm leading-normal text-muted-foreground')
            .children('We need your address to deliver your order.'),
          h.div
            .class('@container/field-group flex w-full flex-col gap-7')
            .children(
              field('street', 'Street Address', parts =>
                input('street', '123 Main St', {}, parts),
              ),
              h.div.class('grid grid-cols-2 gap-4').children(
                field('city', 'City', parts =>
                  input('city', 'New York', {}, parts),
                ),
                field('zip', 'Postal Code', parts =>
                  input('zip', '90502', {}, parts),
                ),
              ),
            ),
        )
    return field(
      'email',
      'Email',
      parts => input('email', 'name@example.com', { type: 'email' }, parts),
      'We only send product updates.',
    )
  },
})

const view =
  (kind: string): DocsExampleImplementation['view'] =>
  (h, { idPrefix }) =>
    FieldDemo(h, { key: idPrefix, props: { kind, idPrefix } })

export const paymentView = view('payment')

const source = exampleApplicationSource({
  imports: `import { UiSchema } from '@effect/ui'
import { Field, Input } from '@/ui/effect/ui'`,
  state: {
    declarations: `const Message = UiSchema.TaggedEnum({ Changed: { value: Schema.String } })`,
    model: 'Schema.Struct({ value: Schema.String })',
    message: 'Message',
    init: "() => ({ value: '' })",
    update: '{ Changed: ($, { value }) => $.evolve({ value }) }',
  },
  body: `Field(h, {
  props: { id: 'email' },
  label: 'Email',
  description: 'We only send product updates.',
  control: field => Input(h, {
    id: 'email',
    element: field.control(h.input.attrs({ type: 'email' })),
    props: { value: model.value },
    onUpdate: ({ value }) => Message.Changed({ value }),
  }),
})`,
})

const selectSource = exampleApplicationSource({
  imports: `import { UiSchema } from '@effect/ui'
import { Field, Select } from '@/ui/effect/ui'`,
  state: {
    declarations: `const items = ${JSON.stringify(departments, null, 2)}
const Message = UiSchema.TaggedEnum({ Picked: { value: Schema.String } })`,
    model: 'Schema.Struct({ value: Schema.NullOr(Schema.String) })',
    message: 'Message',
    init: '() => ({ value: null })',
    update: '{ Picked: ($, { value }) => $.evolve({ value }) }',
  },
  body: `Field(h, {
  props: { id: 'department' },
  label: 'Department',
  description: 'Select your department or area of work.',
  control: () => Select(h, {
    ariaLabel: 'Department',
    props: { id: 'department', items, value: model.value, placeholder: 'Choose department' },
    onEmit: event =>
      event._tag === 'Picked' && typeof event.value === 'string'
        ? Message.Picked({ value: event.value })
        : undefined,
  }),
})`,
})

export const paymentSource = exampleApplicationSource({
  imports: `import { UiSchema } from '@effect/ui'
import { Field, Select } from '@/ui/effect/ui'`,
  state: {
    declarations: `const months = Array.from({ length: 12 }, (_, index) => {
  const value = String(index + 1).padStart(2, '0')
  return { value, label: value }
})
const years = ['2024', '2025', '2026', '2027', '2028', '2029'].map(value => ({ value, label: value }))
const Message = UiSchema.TaggedEnum({
  Picked: { field: Schema.Literals(['month', 'year']), value: Schema.String },
})`,
    model:
      'Schema.Struct({ month: Schema.NullOr(Schema.String), year: Schema.NullOr(Schema.String) })',
    message: 'Message',
    init: '() => ({ month: null, year: null })',
    update: '{ Picked: ($, { field, value }) => $.evolve({ [field]: value }) }',
  },
  body: `h.div.class('grid grid-cols-2 gap-4').children(
  (['month', 'year'] as const).map(field => {
    const label = field === 'month' ? 'Month' : 'Year'
    return Field(h, {
      props: { id: field },
      label,
      control: () => Select(h, {
        ariaLabel: label,
        props: {
          id: field,
          items: field === 'month' ? months : years,
          value: model[field],
          placeholder: field === 'month' ? 'MM' : 'YYYY',
        },
        onEmit: event =>
          event._tag === 'Picked' && typeof event.value === 'string'
            ? Message.Picked({ field, value: event.value })
            : undefined,
      }),
    })
  }),
)`,
})

export const componentDocs = defineComponentDocs({
  usage: `import { Field } from '@/ui/effect/ui'\n\nField(h, { props: { id }, label, control })`,
  examples: [
    { title: 'Payment Method', view: paymentView, source: paymentSource },
    { title: 'Input', view: view('input'), source },
    { title: 'Textarea', view: view('textarea'), source },
    { title: 'Select', view: view('select'), source: selectSource },
    { title: 'Slider', view: view('slider'), source },
    { title: 'Fieldset', view: view('fieldset'), source },
    { title: 'Checkbox', view: view('checkbox'), source },
    { title: 'Radio', view: view('radio'), source },
    { title: 'Switch', view: view('switch'), source },
    { title: 'Choice Card', view: view('choice'), source },
    { title: 'Field Group', view: view('group'), source },
    { title: 'RTL', view: view('rtl'), source: paymentSource },
    { title: 'Responsive Layout', view: view('responsive'), source },
  ],
})

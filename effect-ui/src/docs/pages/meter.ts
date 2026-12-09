import { Meter } from '#components'
import { defineComponentDocs } from '../types'
import { exampleApplicationSource } from './source'
import './meter.css'

const meterSource = (body: string) =>
  exampleApplicationSource({
    imports: `import { Meter } from '@/ui/effect/ui'
import './meter.css'`,
    body,
  })

const staff = [
  { name: 'Anna', value: 100 },
  { name: 'Ben', value: 72 },
  { name: 'Cleo', value: 18 },
]

export const componentDocs = defineComponentDocs({
  usage: `import { Meter } from '@/ui/effect/ui'

Meter(h, { label: 'Storage', showValue: true, props: { value: 64 } })`,
  examples: [
    {
      title: 'Basic',
      view: (h, context) =>
        Meter(h, {
          id: `${context.idPrefix}-basic`,
          ariaLabel: 'Storage used',
          className: 'meter-docs-wide',
          props: { value: 64 },
        }),
      source: meterSource(`Meter(h, {
  ariaLabel: 'Storage used',
  className: 'meter-docs-wide',
  props: { value: 64 },
})`),
    },
    {
      title: 'Label and value',
      view: (h, context) =>
        Meter(h, {
          id: `${context.idPrefix}-label`,
          label: 'Storage',
          showValue: true,
          className: 'meter-docs-wide',
          props: { value: 64 },
        }),
      source: meterSource(`Meter(h, {
  label: 'Storage',
  showValue: true,
  props: { value: 64 },
})`),
    },
    {
      title: 'Thresholds',
      view: (h, context) =>
        h.div.class('meter-docs-column').children(
          staff.map(person =>
            Meter(h, {
              id: `${context.idPrefix}-${person.name.toLowerCase()}`,
              label: person.name,
              showValue: true,
              thresholds: { low: 40, high: 90, optimum: 70 },
              props: { value: person.value },
            }),
          ),
        ),
      source: meterSource(`h.div.class('meter-docs-column').children(
  staff.map(person =>
    Meter(h, {
      id: person.id,
      label: person.name,
      showValue: true,
      thresholds: { low: 40, high: 90, optimum: 70 },
      props: { value: person.value },
    }),
  ),
)`),
    },
    {
      title: 'Custom range',
      view: (h, context) =>
        Meter(h, {
          id: `${context.idPrefix}-range`,
          label: 'Mailbox',
          showValue: true,
          className: 'meter-docs-wide',
          thresholds: { high: 14, optimum: 0 },
          levelLabels: { high: 'Almost full' },
          props: { value: 15, max: 16, valueText: '15 of 16 GB' },
        }),
      source: meterSource(`Meter(h, {
  label: 'Mailbox',
  showValue: true,
  thresholds: { high: 14, optimum: 0 },
  levelLabels: { high: 'Almost full' },
  props: { value: 15, max: 16, valueText: '15 of 16 GB' },
})`),
    },
    {
      title: 'RTL',
      view: (h, context) =>
        Meter(h, {
          id: `${context.idPrefix}-rtl`,
          label: 'التخزين',
          showValue: true,
          direction: 'rtl',
          className: 'meter-docs-wide',
          props: { value: 64, valueText: '٦٤٪' },
        }),
      source: meterSource(`Meter(h, {
  label: 'التخزين',
  showValue: true,
  direction: 'rtl',
  props: { value: 64, valueText: '٦٤٪' },
})`),
    },
  ],
})

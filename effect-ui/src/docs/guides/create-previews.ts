import type { Html } from 'effect/ui/html'
import { Option } from 'effect'

import { ColorPicker, Select } from '#components'
import {
  FONT_HEADINGS,
  FONTS,
  fontLabel,
  type Config,
} from '../../../../src/demo/create-preset'
import { colorToString, parseColorString } from '../../behaviors/color-picker'
import { DocsMessage } from '../types'
import { SizeShowcaseFrame } from './showcase-frame'
import type { SerializedNode } from './tutorial-static'

import './create-previews.css'

const blocks = [
  ['Kanban board', 'creaseui-kanban-board'],
  ['Incident console', 'creaseui-incident-console'],
  ['Order detail', 'creaseui-order-detail'],
] as const

export const createBlocksPreview = (
  h: Html.H<DocsMessage>,
  theme: string,
  dark: boolean,
) =>
  h.div
    .class('create-preview-stage')
    .attrs({
      'data-create-canvas': 'blocks',
      'data-create-preview-theme': theme,
      'data-create-preview-dark': String(dark),
    })
    .children(
      blocks.map(([title, id]) =>
        h.section
          .key(id)
          .class('create-preview-block')
          .children(
            h.h2.children(title),
            h.iframe
              .key(id)
              .class('create-preview-frame')
              .attrs({
                src: `/blocks/preview/tailwind--${id}?showcase=1`,
                title,
                loading: 'lazy',
              })
              .onMount(SizeShowcaseFrame()),
          ),
      ),
    )

const colorFields = {
  'create-accent-picker-popover-button': ['accent', 'Accent'],
  'create-surface-light-picker-popover-button': [
    'surfaceLight',
    'Surface — light',
  ],
  'create-surface-dark-picker-popover-button': [
    'surfaceDark',
    'Surface — dark',
  ],
  'create-chart-picker-popover-button': ['chart', 'Chart'],
} as const

export const createThemeControl = (
  h: Html.H<DocsMessage>,
  node: Exclude<SerializedNode, string>,
  config: Config,
  colorHex: (target: string) => string,
) => {
  const id = node.attrs?.['id']
  if (
    id === 'create-font-picker-button' ||
    id === 'create-heading-picker-button'
  ) {
    const body = id === 'create-font-picker-button'
    const field = body ? 'font' : 'fontHeading'
    return Select(h, {
      key: id,
      label: body ? 'Font' : 'Heading font',
      className: 'w-full!',
      props: {
        id,
        value: config[field],
        items: (body ? FONTS : FONT_HEADINGS).map(value => ({
          value,
          label: fontLabel(value),
        })),
        modal: false,
        positionMethod: 'fixed',
      },
      onEmit: {
        Picked: ({ value }) =>
          typeof value === 'string'
            ? DocsMessage.SelectedCreateOption({ field, value })
            : undefined,
        RequestedOpen: () => undefined,
        RequestedClose: () => undefined,
        Settled: () => undefined,
      },
    })
  }
  if (id === undefined || !Object.hasOwn(colorFields, id)) return
  const [target, label] = colorFields[id as keyof typeof colorFields]
  return h.div.class('create-theme-color').children(
    h.span.class('text-sm font-medium').children(label),
    ColorPicker(h, {
      id,
      label,
      triggerVariant: 'input',
      props: { value: colorHex(target) },
      showAlpha: false,
      onEmit: {
        Picked: ({ color }) =>
          Option.match(parseColorString(color), {
            onNone: () => undefined,
            onSome: parsed =>
              DocsMessage.ChangedCreateColor({
                target,
                value: colorToString({ ...parsed, a: 1 }, 'hex'),
              }),
          }),
        OpenChanged: () => undefined,
      },
    }),
  )
}

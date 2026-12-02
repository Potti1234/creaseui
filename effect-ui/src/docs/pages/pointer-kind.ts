import {
  pointerKindOf,
  PointerKindBehavior,
} from '../../behaviors/pointer-kind'
import { defineComponentDocs, type DocsExampleImplementation } from '../types'
import { exampleApplicationSource } from './source'

const features = ['pointer', 'hover', 'anyPointer', 'anyHover'] as const

const view =
  (serverHint: boolean): DocsExampleImplementation['view'] =>
  (h, context) =>
    PointerKindBehavior(h, {
      key: `${context.idPrefix}-pointer-kind`,
      props: serverHint ? { initial: pointerKindOf('?1') } : {},
      view: kind =>
        h.div
          .class('grid w-full max-w-sm gap-4')
          .attr('data-pointer-kind-demo', '')
          .children(
            h.p
              .class('m-0 text-sm font-medium')
              .children('Your pointer capabilities'),
            h.div
              .class('grid gap-2')
              .children(
                features.map(feature =>
                  h.div
                    .key(feature)
                    .class('flex items-center justify-between gap-4')
                    .children(
                      h.span
                        .class('text-sm text-muted-foreground')
                        .children(feature),
                      h.code
                        .class(
                          'rounded-md bg-muted px-2 py-1 font-mono text-xs',
                        )
                        .attr('data-pointer-feature', feature)
                        .children(kind[feature]),
                    ),
                ),
              ),
            h.p
              .class('m-0 border-t pt-4 text-sm font-medium')
              .attr('data-pointer-policy', '')
              .children(kind.canHover ? 'Hover to open' : 'Tap to open'),
            h.p
              .class('m-0 text-xs text-muted-foreground')
              .children(
                serverHint
                  ? 'Seeded with Sec-CH-UA-Mobile: ?1, then reconciled with this device.'
                  : 'Connect a mouse or switch devices. The values update automatically.',
              ),
          ),
    })

const source = (serverHint: boolean) =>
  exampleApplicationSource({
    imports: serverHint
      ? `import {
  pointerKindOf,
  PointerKindBehavior,
} from '@/ui/effect/behaviors/pointer-kind'`
      : `import { PointerKindBehavior } from '@/ui/effect/behaviors/pointer-kind'`,
    body: `PointerKindBehavior(h, {
${
  serverHint
    ? `  // Seed the first render from the Sec-CH-UA-Mobile header; live
  // media-query values replace it after mounting.
  props: { initial: pointerKindOf('?1') },`
    : `  // Media-query values arrive after mounting and follow device changes.
  props: {},`
}
  view: kind =>
    h.div.children(
      h.p.children('pointer: ' + kind.pointer),
      h.p.children('hover: ' + kind.hover),
      h.p.children('anyPointer: ' + kind.anyPointer),
      h.p.children('anyHover: ' + kind.anyHover),
      h.p.children(kind.canHover ? 'Hover to open' : 'Tap to open'),
    ),
})`,
  })

export const componentDocs = defineComponentDocs({
  usage: `import { PointerKindBehavior } from '@/ui/effect/behaviors/pointer-kind'

PointerKindBehavior(h, {
  view: kind => (kind.canHover ? hoverCard : tapButton),
})

// Or keep it in your own Model:
import * as PointerKind from '@/ui/effect/behaviors/pointer-kind'

subscriptions: () => [
  PointerKind.track(kind => Message.ChangedPointerKind({ kind })),
]`,
  examples: [
    { title: 'Live capabilities', view: view(false), source: source(false) },
    { title: 'Server hints', view: view(true), source: source(true) },
  ],
})

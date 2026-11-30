import { UiSchema } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { NavigationMenu } from '#components'

const Kind = Schema.Literals(['semantic', 'disclosure', 'responsive', 'rtl'])
export type NavigationMenuDemoKind = typeof Kind.Type

const Message = UiSchema.TaggedEnum({
  ChangedRoute: { route: Schema.String },
  ChangedProductsOpen: { open: Schema.Boolean },
})

export const NavigationMenuDemo = Html.component({
  name: 'DocsNavigationMenuDemo',
  props: Schema.Struct({ kind: Kind }),
  model: Schema.Struct({ route: Schema.String, productsOpen: Schema.Boolean }),
  message: Message,
}).make({
  init: () => ({ route: 'home', productsOpen: false }),
  update: {
    ChangedRoute: ($, { route }) => $.evolve({ route, productsOpen: false }),
    ChangedProductsOpen: ($, { open }) => $.evolve({ productsOpen: open }),
  },
  view: (h, model) => {
    const { kind } = h.props
    const labels =
      kind === 'rtl'
        ? [
            'Home',
            'Products',
            'Solutions',
            'Customers',
            'Resources',
            'Company',
            'Docs',
          ]
        : kind === 'disclosure'
          ? ['Home']
          : ['Home', 'Components', 'Docs']
    const entries = labels.map(label => {
      const route = label.toLowerCase()
      return {
        key: route,
        label,
        href: '#',
        active: model.route === route,
        onNavigate: Message.ChangedRoute({ route }),
      }
    })
    const menu = NavigationMenu(h, {
      label: 'Primary',
      layout:
        kind === 'rtl'
          ? 'scroll'
          : kind === 'responsive'
            ? 'responsive'
            : 'inline',
      direction: kind === 'rtl' ? 'rtl' : 'ltr',
      entries:
        kind !== 'disclosure'
          ? entries
          : [
              ...entries,
              {
                key: 'products',
                label: 'Products',
                openOnHover: true,
                open: model.productsOpen,
                onOpenChange: open => Message.ChangedProductsOpen({ open }),
                children: h.ul.class('m-0 grid list-none gap-1 p-0').children(
                  ['Analytics', 'Reports'].map(label => {
                    const route = label.toLowerCase()
                    return h.li.key(route).children(
                      h.a
                        .class(
                          'block rounded p-2 text-inherit no-underline hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-accent',
                        )
                        .attrs({
                          href: '#',
                          'aria-current':
                            model.route === route ? 'page' : undefined,
                        })
                        .on('click', Message.ChangedRoute({ route }), {
                          preventDefault: 'always',
                        })
                        .children(label),
                    )
                  }),
                ),
              },
            ],
    })
    return kind === 'semantic'
      ? h.div.class('grid gap-3').children(
          menu,
          h.button
            .class('w-fit rounded border px-3 py-1 text-sm')
            .attr('type', 'button')
            .on(
              'click',
              Message.ChangedRoute({
                route: model.route === 'home' ? 'docs' : 'home',
              }),
            )
            .children('Reflect external route'),
        )
      : menu
  },
})

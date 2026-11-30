import { UiSchema, type View } from '@effect/ui'
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

import { Icon, Pagination, Select } from '#components'
import './pagination.css'

const Kind = Schema.Literals([
  'addressable',
  'in-place',
  'compact',
  'disabled',
  'simple',
  'icons',
  'rtl',
])
export type PaginationDemoKind = typeof Kind.Type

const settings = {
  addressable: { initialPage: 6, totalPages: 12, siblingCount: 1 },
  'in-place': { initialPage: 2, totalPages: 5, siblingCount: 1 },
  compact: { initialPage: 6, totalPages: 12, siblingCount: 0 },
  disabled: { initialPage: 1, totalPages: 5, siblingCount: 1 },
  simple: { initialPage: 2, totalPages: 5, siblingCount: 1 },
  icons: { initialPage: 2, totalPages: 5, siblingCount: 1 },
  rtl: { initialPage: 2, totalPages: 12, siblingCount: 1 },
} satisfies Record<
  PaginationDemoKind,
  { initialPage: number; totalPages: number; siblingCount: number }
>

const Message = UiSchema.TaggedEnum({
  ChangedPage: { page: Schema.Number },
  ChangedRows: { value: Schema.String },
})

export const PaginationDemo = Html.component({
  name: 'DocsPaginationDemo',
  props: Schema.Struct({ kind: Kind, id: Schema.String }),
  model: Schema.Struct({ page: Schema.Number, rows: Schema.String }),
  message: Message,
}).make({
  init: ({ props }) => ({ page: settings[props.kind].initialPage, rows: '25' }),
  update: {
    ChangedPage: ($, { page }) => $.evolve({ page }),
    ChangedRows: ($, { value }) => $.evolve({ rows: value, page: 1 }),
  },
  view: (h, { page, rows }) => {
    const { kind, id } = h.props
    const { totalPages, siblingCount } = settings[kind]
    const changePage = (nextPage: number) =>
      Message.ChangedPage({ page: nextPage })
    const control = (
      target: number,
      label: string,
      children: View.Input<typeof Message.Type>,
      direction?: 'prev' | 'next',
    ) =>
      h.button
        .class('pagination-docs-link')
        .attrs({
          type: 'button',
          'data-slot': 'pagination-link',
          'data-direction': direction,
          'aria-label': label,
          'aria-current':
            direction === undefined && target === page ? 'page' : undefined,
        })
        .disabled(target < 1 || target > totalPages)
        .on('click', changePage(target))
        .children(children)

    if (kind === 'icons') {
      return h.div.class('pagination-docs-icons').children(
        h.div.class('pagination-docs-field').children(
          h.label
            .class('pagination-docs-label')
            .attr('for', id)
            .children('Rows per page'),
          h.div.class('pagination-docs-select-wrap').children(
            Select(h, {
              ariaLabel: 'Rows per page',
              className: 'w-full!',
              props: {
                id,
                value: rows,
                modal: false,
                positionMethod: 'fixed',
                items: ['10', '25', '50', '100'].map(value => ({
                  value,
                  label: value,
                })),
              },
              onEmit: event =>
                event._tag === 'Picked' && typeof event.value === 'string'
                  ? Message.ChangedRows({ value: event.value })
                  : undefined,
            }),
          ),
        ),
        h.nav
          .class('pagination-docs-nav', 'pagination-docs-compact')
          .attr('aria-label', 'Pagination')
          .children(
            h.ul
              .class('pagination-docs-list')
              .children(
                h.li.children(
                  control(
                    page - 1,
                    'Previous',
                    Icon(h, { name: 'chevron-left', size: 'sm' }),
                    'prev',
                  ),
                ),
                h.li.children(
                  control(
                    page + 1,
                    'Next',
                    Icon(h, { name: 'chevron-right', size: 'sm' }),
                    'next',
                  ),
                ),
              ),
            h.output.class('sr-only').children(`Page ${page} of ${totalPages}`),
          ),
      )
    }

    if (kind === 'simple' || kind === 'rtl') {
      const rtl = kind === 'rtl'
      const start = rtl ? Math.max(1, Math.min(page - 1, totalPages - 2)) : 1
      const length = rtl ? 3 : totalPages
      const ellipsis = () =>
        h.li.children(
          h.span
            .class('pagination-docs-ellipsis')
            .attr('aria-hidden', 'true')
            .children('…'),
        )
      return h.nav
        .class('pagination-docs-nav')
        .attrs({
          'aria-label': rtl ? 'ترقيم الصفحات' : 'Pagination',
          dir: rtl ? 'rtl' : undefined,
        })
        .children(
          h.ul.class('pagination-docs-list').children(
            rtl
              ? h.li.children(control(page - 1, 'السابق', 'السابق', 'prev'))
              : undefined,
            start > 1 ? ellipsis() : undefined,
            ...Array.from({ length }, (_, offset) => {
              const target = start + offset
              return h.li
                .key(String(target))
                .children(
                  control(
                    target,
                    rtl ? `الصفحة ${target}` : `Page ${target}`,
                    String(target),
                  ),
                )
            }),
            start + length <= totalPages ? ellipsis() : undefined,
            rtl
              ? h.li.children(control(page + 1, 'التالي', 'التالي', 'next'))
              : undefined,
          ),
        )
    }

    return Pagination(h, {
      page,
      totalPages,
      siblingCount,
      boundaryCount: 1,
      navigation: { kind: 'action', onNavigate: changePage },
      ariaLabel:
        kind === 'addressable' || kind === 'compact'
          ? 'Invoice pages'
          : 'Search result pages',
    })
  },
})

import type { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { ChevronRight, GripVertical } from '../behaviors/icon-nodes'
import { IconSvgBehavior } from '../behaviors/icon-svg'
import {
  TreeListBehavior,
  defaultTreeListBehaviorLabels,
  type TreeListNode,
} from '../behaviors/tree-list'
import { cn } from '../lib/cn'
import { definedProps } from '../lib/defined'

type Options<Msg> = Parameters<typeof TreeListBehavior<Msg>>[1]
export type TreeListItem<Msg, R = never> = {
  readonly id: string
  readonly label: View.Input<Msg, R>
  readonly description?: string
  readonly typeaheadText?: string
  readonly startContent?: View.Input<Msg, R>
  readonly endContent?: View.Input<Msg, R>
  readonly children?: readonly TreeListItem<Msg, R>[]
  readonly onSelect?: boolean
  readonly href?: string
  readonly target?: string
  readonly isDisabled?: boolean
  readonly isSelected?: boolean
  readonly isExpanded?: boolean
}
export type TreeListProps<Msg, R = never> = Omit<
  Options<Msg>,
  'view' | 'fallback' | 'props'
> & {
  readonly props: Omit<Options<Msg>['props'], 'items' | AnnouncementKey> & {
    readonly items: readonly TreeListItem<Msg, R>[]
  }
  readonly header?: View.Input<Msg, R>
  readonly ariaLabel?: string
  readonly density?: 'compact' | 'balanced' | 'spacious'
  readonly variant?: 'lineGuides' | 'noGuides'
  readonly className?: string
  /** Accessible name of a collapsed branch's toggle; `Expand` by default. */
  readonly expandLabel?: string
  /** Accessible name of an expanded branch's toggle; `Collapse` by default. */
  readonly collapseLabel?: string
  /** Tooltip of a reorderable item's drag handle; `Drag to reorder` by default. */
  readonly dragLabel?: string
  /** Keyboard reordering instructions for screen readers. */
  readonly instructionsText?: string
  /** Announced when an item is grabbed for keyboard reordering. */
  readonly grabbedText?: string
  /** Announced when a grabbed item moves; `Item moved.` by default. */
  readonly movedText?: string
  /** Announced when a grabbed item cannot move farther. */
  readonly blockedText?: string
  /** Announced when an item is dropped; `Item dropped.` by default. */
  readonly droppedText?: string
  /** Announced when keyboard reordering is cancelled; `Reordering cancelled.` by default. */
  readonly cancelledText?: string
}
type AnnouncementKey = keyof typeof defaultTreeListBehaviorLabels

/** The texts Tree List shows and announces, to translate them in one place. */
export type TreeListLabels = Pick<
  TreeListProps<never>,
  | 'expandLabel'
  | 'collapseLabel'
  | 'dragLabel'
  | 'instructionsText'
  | AnnouncementKey
>

/** The English texts Tree List uses when no others are given. */
export const defaultTreeListLabels = {
  ...defaultTreeListBehaviorLabels,
  expandLabel: 'Expand',
  collapseLabel: 'Collapse',
  dragLabel: 'Drag to reorder',
  instructionsText:
    'Press Shift and Space to grab an item, arrow keys to move it, and Enter to drop. Press Escape to cancel.',
} satisfies Required<TreeListLabels>

const tailwind = {
  shell: 'grid min-w-0 gap-2',
  header: 'text-sm font-medium',
  root: 'm-0 min-w-0 list-none p-0',
  item: 'relative py-px outline-none focus-visible:[&>[data-slot=tree-list-row]]:ring-2 focus-visible:[&>[data-slot=tree-list-row]]:ring-ring',
  row: 'relative flex min-w-0 items-center gap-2 overflow-hidden rounded-md px-2 text-start text-sm text-foreground data-[density=compact]:py-1 data-[density=balanced]:py-2 data-[density=spacious]:py-3 data-disabled:opacity-50 data-selected:bg-accent data-grabbed:bg-accent data-[drop=before]:shadow-[inset_0_2px_var(--ring)] data-[drop=after]:shadow-[inset_0_-2px_var(--ring)] data-[drop=inside]:ring-1 data-[drop=inside]:ring-ring',
  children:
    'm-0 ms-3 list-none ps-2 data-guides:border-s data-guides:border-border',
  expand:
    'ms-1 -me-1 inline-grid size-4 shrink-0 place-items-center rounded-sm border-0 bg-transparent text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring',
  spacer: 'h-4 w-6 shrink-0',
  action:
    'flex min-w-0 flex-1 items-center gap-2 rounded-sm border-0 bg-transparent text-start text-inherit no-underline hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring',
  content: 'grid min-w-0 flex-1 text-start',
  title: 'truncate',
  description: 'truncate text-xs text-muted-foreground',
  prefix: 'inline-flex shrink-0 text-muted-foreground',
  end: 'ms-auto shrink-0',
  grip: 'inline-grid size-5 shrink-0 cursor-grab place-items-center text-muted-foreground',
  hidden: 'sr-only',
}

export const TreeList = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    header,
    ariaLabel,
    density = 'balanced',
    variant = 'lineGuides',
    className,
    expandLabel = defaultTreeListLabels.expandLabel,
    collapseLabel = defaultTreeListLabels.collapseLabel,
    dragLabel = defaultTreeListLabels.dragLabel,
    instructionsText = defaultTreeListLabels.instructionsText,
    grabbedText,
    movedText,
    blockedText,
    droppedText,
    cancelledText,
    ...options
  }: TreeListProps<NoInfer<Msg>, R>,
  styles: typeof tailwind = tailwind,
) => {
  const { id, items, dir, reorderable } = options.props
  const visual = new Map<string, TreeListItem<Msg, R>>()
  const describe = (
    items: readonly TreeListItem<Msg, R>[],
  ): readonly TreeListNode[] =>
    items.map(item => {
      visual.set(item.id, item)
      return {
        id: item.id,
        text:
          item.typeaheadText ??
          (typeof item.label === 'string' ? item.label : item.id),
        isDisabled: item.isDisabled,
        isSelected: item.isSelected,
        isExpanded: item.isExpanded,
        actionable: item.onSelect,
        linked: item.href !== undefined,
        children:
          item.children === undefined ? undefined : describe(item.children),
      }
    })
  const nodes = describe(items)
  const headerId = `${id}-header`
  return TreeListBehavior(h, {
    ...options,
    key: options.key ?? id,
    props: {
      ...options.props,
      items: nodes,
      ...definedProps({
        grabbedText,
        movedText,
        blockedText,
        droppedText,
        cancelledText,
      }),
    },
    view: tree => {
      const byId = new Map(tree.rows.map(row => [row.node.id, row]))
      const render = (node: TreeListNode): View.Content<Msg, R> | undefined => {
        const row = byId.get(node.id)
        const item = visual.get(node.id)
        if (row === undefined || item === undefined) return undefined
        const branch = (node.children?.length ?? 0) > 0
        const disabled = node.isDisabled === true
        const selected = node.isSelected === true
        const grabbed = tree.draftId === node.id
        const labelId = `${id}-label-${encodeURIComponent(node.id)}`
        const descId = `${id}-description-${encodeURIComponent(node.id)}`
        const body = [
          item.startContent === undefined
            ? undefined
            : h.span.class(styles.prefix).children(item.startContent),
          h.span
            .class(styles.content)
            .children(
              h.span
                .class(styles.title)
                .attr('id', labelId)
                .children(item.label),
              item.description === undefined
                ? undefined
                : h.span
                    .class(styles.description)
                    .attr('id', descId)
                    .children(item.description),
            ),
        ] as const
        const control =
          item.href !== undefined && !disabled
            ? tree
                .link(
                  h.a.class(styles.action).attrs({
                    href: item.href,
                    target: item.target,
                    rel:
                      item.target === '_blank'
                        ? 'noopener noreferrer'
                        : undefined,
                    tabindex: '-1',
                    'data-slot': 'tree-list-link',
                  }),
                  node.id,
                )
                .children(body)
            : (node.actionable || branch) && !disabled
              ? (node.actionable ? tree.action : tree.toggle)(
                  h.button.class(styles.action).attrs({
                    type: 'button',
                    tabindex: '-1',
                    'data-slot': 'tree-list-action',
                  }),
                  node.id,
                ).children(body)
              : h.div.class(styles.action).children(body)
        return tree
          .row(
            h.li
              .key(node.id)
              .class(styles.item)
              .attrs({
                role: 'treeitem',
                tabindex: tree.focused === node.id ? '0' : '-1',
                'data-slot': 'tree-list-item',
                'data-grabbed': grabbed ? '' : undefined,
                'aria-expanded': branch
                  ? row.expanded
                    ? 'true'
                    : 'false'
                  : undefined,
                'aria-selected':
                  node.isSelected === undefined
                    ? undefined
                    : selected
                      ? 'true'
                      : 'false',
                'aria-disabled': disabled ? 'true' : undefined,
                'aria-level': String(row.depth),
                'aria-posinset': String(row.position),
                'aria-setsize': String(row.count),
                'aria-labelledby': labelId,
                'aria-describedby':
                  item.description === undefined ? undefined : descId,
              }),
            node.id,
          )
          .children(
            tree
              .itemBody(
                h.div.class(styles.row).attrs({
                  'data-slot': 'tree-list-row',
                  'data-density': density,
                  'data-disabled': disabled ? '' : undefined,
                  'data-selected': selected ? '' : undefined,
                  'data-grabbed': grabbed ? '' : undefined,
                  'data-drop':
                    tree.dropMark?.id === node.id
                      ? tree.dropMark.edge
                      : undefined,
                }),
                node.id,
              )
              .children(
                branch
                  ? tree
                      .toggle(
                        h.button
                          .class(styles.expand)
                          .attrs({
                            type: 'button',
                            tabindex: '-1',
                            'aria-label': row.expanded
                              ? collapseLabel
                              : expandLabel,
                            'data-slot': 'tree-list-toggle',
                          })
                          .disabled(disabled),
                        node.id,
                      )
                      .children(
                        IconSvgBehavior(h, {
                          icon: ChevronRight,
                          size: 'sm',
                          rotation: row.expanded ? 90 : dir === 'rtl' ? 180 : 0,
                        }),
                      )
                  : h.span.class(styles.spacer).attr('aria-hidden', 'true'),
                control,
                item.endContent === undefined
                  ? undefined
                  : h.span.class(styles.end).children(item.endContent),
                reorderable && !disabled
                  ? tree
                      .grip(
                        h.span.class(styles.grip).attrs({
                          'aria-hidden': 'true',
                          'data-slot': 'tree-list-grip',
                          title: dragLabel,
                        }),
                        node.id,
                      )
                      .children(
                        IconSvgBehavior(h, { icon: GripVertical, size: 'xs' }),
                      )
                  : undefined,
              ),
            !row.expanded || node.children === undefined
              ? undefined
              : h.ul
                  .class(styles.children)
                  .attrs({
                    role: 'group',
                    'data-slot': 'tree-list-group',
                    'data-guides': variant === 'lineGuides' ? '' : undefined,
                  })
                  .children(node.children.map(render)),
          )
      }
      return h.div
        .class(cn(styles.shell, className))
        .attrs({ 'data-slot': 'tree-list', dir })
        .children(
          header === undefined
            ? undefined
            : h.div.class(styles.header).attr('id', headerId).children(header),
          tree
            .root(
              h.ul.class(styles.root).attrs({
                id,
                role: 'tree',
                'data-slot': 'tree-list-root',
                'aria-label': ariaLabel,
                'aria-labelledby':
                  ariaLabel !== undefined || header === undefined
                    ? undefined
                    : headerId,
                'aria-describedby': reorderable
                  ? `${id}-instructions`
                  : undefined,
              }),
            )
            .children(tree.items.map(render)),
          reorderable
            ? h.span
                .class(styles.hidden)
                .attr('id', `${id}-instructions`)
                .children(instructionsText)
            : undefined,
          h.span
            .class(styles.hidden)
            .attrs({ 'aria-live': 'polite', 'aria-atomic': 'true' })
            .children(tree.announcement),
        )
    },
  })
}

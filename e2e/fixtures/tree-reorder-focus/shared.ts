import { Command, Runtime } from 'foldkit'
import { Schema as S } from 'effect'
import type { Html, HtmlBuilder, SubmodelView } from 'foldkit/html'
import { defineMessageUnion } from 'foldkit/message'

import * as TreeListBehavior from '../../../src/lib/tree-list'

/* Tree reorder focus fixture: one reorderable Tree List whose App.ts row is
   a real link, outside the docs shell and its APG-checked showcase. Proves
   beta.13-style nested-focus restoration through a mouse reorder and the row
   focus tracking that subsequent Arrow keys rely on. The renderer entry
   points only pass their styled submodel view. */
export type Kit = Readonly<{
  treeListView: SubmodelView<
    TreeListBehavior.Model,
    TreeListBehavior.Message,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    any
  >
}>

const Message = defineMessageUnion({
  GotTreeMessage: { message: TreeListBehavior.Message },
})
type Message = typeof Message.Type

const Model = S.Struct({
  tree: TreeListBehavior.Model,
})
type Model = typeof Model.Type

const items: ReadonlyArray<TreeListBehavior.TreeListItemData> = [
  {
    id: 'src',
    label: 'src',
    isExpanded: true,
    children: [
      {
        id: 'components',
        label: 'components',
        isExpanded: true,
        children: [
          { id: 'button', label: 'Button.ts', onSelect: true },
          { id: 'card', label: 'Card.ts', onSelect: true },
        ],
      },
      { id: 'app', label: 'App.ts', href: '#app' },
      { id: 'index', label: 'index.ts', onSelect: true },
    ],
  },
  { id: 'public', label: 'public' },
]

const update = (model: Model, message: Message) => {
  const next = TreeListBehavior.update(model.tree, message.message)
  return {
    model: { ...model, tree: next.model },
    commands: Command.mapMessages(next.commands ?? [], child =>
      Message.GotTreeMessage({ message: child }),
    ),
  }
}

const view =
  (kit: Kit) =>
  (model: Model, h: HtmlBuilder<Message>): Html =>
    h.div(
      [h.Style({ width: '20rem', padding: '1rem' })],
      [
        h.submodel({
          slotId: 'fixture-tree',
          model: model.tree,
          view: kit.treeListView,
          viewInputs: {
            items,
            variant: 'lineGuides',
            reorderable: true,
            ariaLabel: 'Project files',
          },
          toParentMessage: message => Message.GotTreeMessage({ message }),
        }),
      ],
    )

export const runFixture = (kit: Kit) =>
  Runtime.run(
    Runtime.makeElement({
      Model,
      init: () => ({
        model: { tree: TreeListBehavior.init({ id: 'fixture-tree' }) },
      }),
      update,
      view: view(kit),
      container: document.getElementById('root'),
      devTools: false,
    }),
  )

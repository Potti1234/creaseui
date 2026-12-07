import { Option } from 'effect'
import * as Combobox from '@/lib/behaviors/combobox'
import { defineView } from 'foldkit/submodel'
import type { Html } from 'foldkit/html'
import type { Update } from 'foldkit'
import { describeList, liveRegionAttributes } from './behaviors/announce'
import {
  foldText,
  fuzzyFilter,
  fuzzyScore,
  matchRanges,
  matchSegments,
  type MatchSegment,
} from './behaviors/text-match'
import * as Listbox from './behaviors/listbox'

export const commandAnnouncement = (
  query: string,
  count: number,
  status?: string,
): string =>
  query.trim()
    ? describeList({ type: 'results', count, loading: status === 'loading' })
    : ''

export const normalizeCommandQuery = (value: string): string =>
  foldText(value).trim()

export const commandLabelSegments = (
  label: string,
  inputValue: string,
  restingInputValue: string,
): ReadonlyArray<MatchSegment> =>
  matchSegments(
    label,
    matchRanges(
      label,
      inputValue === restingInputValue ? '' : inputValue,
      'fuzzy',
    ),
  )

export const filterCommandItems = <Item>(
  items: ReadonlyArray<Item>,
  queryValue: string,
  restingInputValue: string,
  itemToSearchText: (item: Item) => string,
  options: Readonly<{
    itemToKeywords?: (item: Item) => ReadonlyArray<string>
    itemToFallbackKeywords?: (item: Item) => ReadonlyArray<string>
    itemGroupKey?: (item: Item) => string
  }> = {},
): ReadonlyArray<Item> => {
  const query = normalizeCommandQuery(queryValue)
  const filtered =
    query === '' || queryValue === restingInputValue
      ? items
      : Listbox.filter(items, query, itemToSearchText, item =>
          Math.max(
            fuzzyFilter(
              {
                label: itemToSearchText(item),
                keywords: options.itemToKeywords?.(item) ?? [],
              },
              query,
            ),
            ...(options.itemToFallbackKeywords?.(item) ?? []).map(
              keyword => fuzzyScore(keyword, query) * 0.9,
            ),
          ),
        )
  if (options.itemGroupKey === undefined) return filtered
  const groups = new Map<string, Array<Item>>()
  filtered.forEach(item => {
    const key = options.itemGroupKey?.(item) ?? ''
    const group = groups.get(key)
    if (group === undefined) groups.set(key, [item])
    else group.push(item)
  })
  return Array.from(groups.values()).flat()
}

type CommandViewInputs<Item extends string> = Combobox.ViewInputs<Item> & {
  announcement: string
  statusContent?: Html | string
  statusClassName?: string
  itemToKeys?: (item: Item) => string | undefined
}

/** Renders Command's always-visible list in document flow. */
export const createInlineCommandView = <Item extends string>() =>
  defineView<Combobox.Model, Combobox.Message, CommandViewInputs<Item>>(
    (model, props, h) => {
      const inputId = Combobox.inputId(model.id)
      const listId = `${model.id}-items`
      const itemId = (index: number): string =>
        Listbox.itemId(model.id, String(index))
      const valueAt = (item: Item, index: number): Item =>
        props.itemToValue(item, index)
      const isDisabled = (index: number): boolean => {
        const item = props.items[index]
        return (
          item === undefined || props.isItemDisabled?.(item, index) === true
        )
      }
      const enabledIndices = props.items
        .map((_, index) => index)
        .filter(index => !isDisabled(index))
      const activeIndex = Option.getOrUndefined(model.maybeActiveItemIndex)
      const active =
        activeIndex !== undefined && !isDisabled(activeIndex)
          ? activeIndex
          : enabledIndices[0]
      const keyMessage = (key: string): Option.Option<Combobox.Message> => {
        if (key === 'Enter') {
          return Option.some(
            active === undefined
              ? Combobox.Message.SuppressedItemCommit()
              : Combobox.Message.RequestedItemClick({ index: active }),
          )
        }
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key))
          return Option.none()
        if (enabledIndices.length === 0)
          return Option.some(Combobox.Message.SuppressedEmptyItemNavigation())
        const index = Option.getOrUndefined(
          Listbox.navigate({
            keys: props.items.map((_, index) => String(index)),
            currentKey: active === undefined ? undefined : String(active),
            pressedKey: key,
            focus: 'Virtual',
            homeEnd: true,
            isDisabled: key => isDisabled(Number(key)),
          }).pipe(Option.map(Number)),
        )
        return index === undefined
          ? Option.none()
          : Option.some(
              Combobox.Message.ActivatedItem({
                index,
                activationTrigger: 'Keyboard',
                maybeImmediateSelection: Option.none(),
              }),
            )
      }
      const renderedItems = props.items.map((item, index) => {
        const disabled = isDisabled(index)
        const selected = Option.exists(
          props.maybeSelectedValue,
          value => value === valueAt(item, index),
        )
        const keys = props.itemToKeys?.(item)
        const config = props.itemToConfig(item, {
          isActive: active === index,
          isDisabled: disabled,
          isReadOnly: props.isReadOnly === true,
          isSelected: selected,
        })
        return h.keyed('div')(
          itemId(index),
          [
            h.Id(itemId(index)),
            h.Role('option'),
            h.AriaSelected(selected),
            ...(keys === undefined ? [] : [h.AriaKeyshortcuts(keys)]),
            ...(active === index ? [h.DataAttribute('active', '')] : []),
            ...(selected ? [h.DataAttribute('selected', '')] : []),
            ...(disabled
              ? [h.AriaDisabled(true), h.DataAttribute('disabled', '')]
              : [
                  h.OnClick(
                    Combobox.Message.SelectedItem({
                      item: valueAt(item, index),
                      displayText: props.itemToDisplayText(item, index),
                      wasSelected: selected,
                    }),
                  ),
                  h.OnPointerMove((screenX, screenY, pointerType) =>
                    pointerType === 'touch'
                      ? Option.none()
                      : Option.some(
                          Combobox.Message.MovedPointerOverItem({
                            index,
                            screenX,
                            screenY,
                          }),
                        ),
                  ),
                ]),
            ...(config.className === undefined
              ? []
              : [h.Class(config.className)]),
          ],
          [config.content],
        )
      })
      const renderGroups = (): ReadonlyArray<Html> => {
        if (props.itemGroupKey === undefined) return renderedItems
        const groups = new Map<string, Array<Html>>()
        props.items.forEach((item, index) => {
          const group = props.itemGroupKey?.(item, index) ?? ''
          const child = renderedItems[index]
          if (child === undefined) return
          const children = groups.get(group)
          if (children === undefined) groups.set(group, [child])
          else children.push(child)
        })
        return Array.from(groups).flatMap(([key, children], index) => {
          const heading = props.groupToHeading?.(key)
          const headingId = `${model.id}-group-${String(index)}-heading`
          return [
            ...(index === 0
              ? []
              : [
                  h.div(
                    [
                      h.Role('separator'),
                      ...(props.separatorClassName === undefined
                        ? []
                        : [h.Class(props.separatorClassName)]),
                      ...(props.separatorAttributes ?? []),
                    ],
                    [],
                  ),
                ]),
            h.div(
              [
                h.Role('group'),
                ...(heading === undefined ? [] : [h.AriaLabelledBy(headingId)]),
                ...(props.groupClassName === undefined
                  ? []
                  : [h.Class(props.groupClassName)]),
                ...(props.groupAttributes ?? []),
              ],
              [
                ...(heading === undefined
                  ? []
                  : [
                      h.div(
                        [
                          h.Id(headingId),
                          ...(heading.className === undefined
                            ? []
                            : [h.Class(heading.className)]),
                        ],
                        [heading.content],
                      ),
                    ]),
                ...children,
              ],
            ),
          ]
        })
      }
      return h.div(
        [
          ...(props.className === undefined ? [] : [h.Class(props.className)]),
          ...(props.attributes ?? []),
        ],
        [
          h.div(liveRegionAttributes('polite', h), [props.announcement]),
          h.div(
            [
              ...(props.inputWrapperClassName === undefined
                ? []
                : [h.Class(props.inputWrapperClassName)]),
              ...(props.inputWrapperAttributes ?? []),
            ],
            [
              ...(props.buttonContent === undefined
                ? []
                : [
                    h.span(
                      [
                        h.AriaHidden(true),
                        ...(props.buttonClassName === undefined
                          ? []
                          : [h.Class(props.buttonClassName)]),
                      ],
                      [props.buttonContent],
                    ),
                  ]),
              Combobox.guardComboboxComposition(
                h.input([
                  h.Id(inputId),
                  h.Role('combobox'),
                  h.AriaExpanded(true),
                  h.AriaControls(listId),
                  h.Attribute('aria-autocomplete', 'list'),
                  ...(props.ariaLabel === undefined
                    ? []
                    : [h.AriaLabel(props.ariaLabel)]),
                  ...(props.ariaLabelledBy === undefined
                    ? []
                    : [h.AriaLabelledBy(props.ariaLabelledBy)]),
                  ...(active === undefined
                    ? []
                    : [h.AriaActiveDescendant(itemId(active))]),
                  h.Autocomplete('off'),
                  h.Value(model.inputValue),
                  ...(props.inputPlaceholder === undefined
                    ? []
                    : [h.Placeholder(props.inputPlaceholder)]),
                  h.OnInput(value =>
                    Combobox.Message.UpdatedInputValue({ value }),
                  ),
                  h.OnKeyDownPreventDefault(keyMessage),
                  ...(model.selectInputOnFocus
                    ? [h.OnMount(Combobox.AttachComboboxSelectOnFocus())]
                    : []),
                  ...(props.inputClassName === undefined
                    ? []
                    : [h.Class(props.inputClassName)]),
                  ...(props.inputAttributes ?? []),
                ]),
              ),
            ],
          ),
          h.div(
            [
              h.Id(listId),
              h.Role('listbox'),
              h.AriaLabelledBy(inputId),
              h.OnMount(Combobox.AttachComboboxPreventBlur()),
              ...(props.itemsClassName === undefined
                ? []
                : [h.Class(props.itemsClassName)]),
              ...(props.itemsAttributes ?? []),
            ],
            [
              h.div(
                [
                  ...(props.itemsScrollClassName === undefined
                    ? []
                    : [h.Class(props.itemsScrollClassName)]),
                  ...(props.itemsScrollAttributes ?? []),
                ],
                [...renderGroups()],
              ),
              ...(props.statusContent === undefined
                ? []
                : [
                    h.div(
                      [
                        h.Role('status'),
                        h.AriaLive('polite'),
                        ...(props.statusClassName === undefined
                          ? []
                          : [h.Class(props.statusClassName)]),
                      ],
                      [props.statusContent],
                    ),
                  ]),
            ],
          ),
        ],
      )
    },
  )
// Command actions keep their search query when committed; a selected label
// does not replace the search input as it would in a selection combobox.
export const retainCommandQuery = <Item extends string>(
  previous: Combobox.Model,
  next: Update.ReturnWithOutMessage<
    Combobox.Model,
    Combobox.Message,
    Combobox.OutMessage<Item>
  >,
): Update.ReturnWithOutMessage<
  Combobox.Model,
  Combobox.Message,
  Combobox.OutMessage<Item>
> =>
  next.outMessage?._tag === 'Selected'
    ? { ...next, model: { ...next.model, inputValue: previous.inputValue } }
    : next

const resetInteraction = (model: Combobox.Model): Combobox.Model => ({
  ...model,
  isOpen: false,
  maybeActiveItemIndex: Option.none(),
  activationTrigger: 'Keyboard',
  maybeLastPointerPosition: Option.none(),
})

export const createCommandState = <Item extends string>() => {
  // Keep the Combobox contract for callers that use its popup lifecycle.
  const popup = Combobox.create<Item>()
  const update: typeof popup.update = (model, message) => {
    switch (message._tag) {
      case 'UpdatedInputValue':
        if (!model.isOpen && (model.isModal || model.isAnimated))
          return popup.update(model, message)
        return {
          model: {
            ...model,
            isOpen: true,
            inputValue: message.value,
            maybeActiveItemIndex: Option.some(0),
            activationTrigger: 'Keyboard',
            maybeLastPointerPosition: model.isOpen
              ? model.maybeLastPointerPosition
              : Option.none(),
          },
          ...(model.isOpen ? {} : { commands: [] }),
        }
      case 'ActivatedItem':
        if (Option.isSome(message.maybeImmediateSelection))
          return popup.update(model, message)
        return {
          model: {
            ...model,
            maybeActiveItemIndex: Option.some(message.index),
            activationTrigger: message.activationTrigger,
          },
          ...(message.activationTrigger === 'Keyboard'
            ? {
                commands: [
                  Combobox.ScrollIntoView({
                    id: model.id,
                    index: message.index,
                  }),
                ],
              }
            : {}),
        }
      case 'MovedPointerOverItem': {
        const { index, screenX, screenY } = message
        if (
          Option.exists(
            model.maybeLastPointerPosition,
            position =>
              position.screenX === screenX && position.screenY === screenY,
          )
        )
          return { model }
        return {
          model: {
            ...model,
            maybeActiveItemIndex: Option.some(index),
            activationTrigger: 'Pointer',
            maybeLastPointerPosition: Option.some({ screenX, screenY }),
          },
        }
      }
      case 'SelectedItem':
        if (model.isOpen && (model.isModal || model.isAnimated))
          return retainCommandQuery(model, popup.update(model, message))
        return {
          model: resetInteraction(model),
          commands: [Combobox.FocusInput({ id: model.id })],
          // The renderer supplies a value from the consumer's Item union.
          // eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- reason: the type parameter exists only at the type level; the model and messages store plain strings, so nothing at runtime can prove the narrower type (needs a guard or value list on create, API change).
          outMessage: Combobox.OutMessage.Selected({
            value: message.item,
          }) as Combobox.Selected<Item>,
        }
      case 'RequestedItemClick':
        return {
          model,
          commands: [
            Combobox.ClickItem({ id: model.id, index: message.index }),
          ],
        }
      case 'SuppressedItemCommit':
      case 'SuppressedEmptyItemNavigation':
      case 'CompletedClickItem':
      case 'CompletedFocusInput':
      case 'CompletedScrollIntoView':
      case 'CompletedAttachComboboxPreventBlur':
      case 'CompletedAttachComboboxSelectOnFocus':
        return { model }
      default:
        return popup.update(model, message)
    }
  }

  const selectItem: typeof popup.selectItem = (model, item, displayText) =>
    update(
      model,
      Combobox.Message.SelectedItem({ item, displayText, wasSelected: false }),
    )

  return { update, selectItem, open: popup.open, close: popup.close }
}

// Adapted from @ui-sdk/core 0.1.0-beta.13 (Apache-2.0), Copyright 2026 Vercel, Inc.
import { activate } from './portal'

const sides = ['top', 'right', 'bottom', 'left']
const copiedStyles = [
  'color',
  'font-family',
  'font-size',
  'font-style',
  'font-weight',
  'letter-spacing',
  'line-height',
  'text-align',
  'text-transform',
  'direction',
  'background-color',
  ...sides.flatMap(side => [
    `padding-${side}`,
    `border-${side}-width`,
    `border-${side}-style`,
    `border-${side}-color`,
  ]),
  ...['top-left', 'top-right', 'bottom-right', 'bottom-left'].map(
    corner => `border-${corner}-radius`,
  ),
]

export type DragPreview = Readonly<{
  el: HTMLElement
  move: (x: number, y: number) => void
  remove: () => void
}>

/* Realm-safe check: a clone of an HTML element is itself an HTML element. */
const isHTMLElement = (node: Node): node is HTMLElement =>
  node.nodeType === 1 && 'inert' in node && 'style' in node

/** Create a decorative copy that follows client coordinates, not document scroll. */
export const bindDragPreview = (
  source: HTMLElement,
  from: Readonly<{ x: number; y: number }>,
): DragPreview => {
  const doc = source.ownerDocument
  const { left, top, width, height } = source.getBoundingClientRect()
  const computed = doc.defaultView?.getComputedStyle(source)
  const el = source.cloneNode(true)
  if (!isHTMLElement(el)) throw new TypeError('Cloning an HTMLElement failed')

  for (const node of [el, ...el.querySelectorAll('[id]')])
    node.removeAttribute('id')
  const grouped = 'input[type="radio"][name], details[name]'
  for (const node of [el, ...el.querySelectorAll(grouped)]) {
    if (node.matches(grouped)) node.removeAttribute('name')
  }
  el.removeAttribute('tabindex')
  el.removeAttribute('popover')
  el.setAttribute('aria-hidden', 'true')
  el.setAttribute('data-drag-preview', '')
  el.inert = true

  if (computed) {
    for (const property of copiedStyles)
      el.style.setProperty(property, computed.getPropertyValue(property))
  }
  Object.assign(el.style, {
    position: 'fixed',
    inset: 'auto',
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
    minWidth: '0',
    minHeight: '0',
    maxWidth: 'none',
    maxHeight: 'none',
    margin: '0',
    boxSizing: 'border-box',
    overflow: 'visible',
    pointerEvents: 'none',
    zIndex: '2147483647',
    transform: 'none',
    translate: 'none',
    rotate: 'none',
    scale: 'none',
    transition: 'none',
    animation: 'none',
  })

  doc.body.append(el)
  const deactivate = activate(el)
  const { x: startX, y: startY } = from
  return {
    el,
    move: (x, y) => {
      el.style.translate = `${x - startX}px ${y - startY}px`
    },
    remove: () => {
      try {
        deactivate()
      } finally {
        el.remove()
      }
    },
  }
}

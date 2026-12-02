import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { Window } from 'happy-dom'

import { bindDragPreview } from '../src/lib/behaviors/drag-preview'

const asElement = (element: object): HTMLElement => element as HTMLElement

describe('DragPreview', () => {
  it('positions an inert copy from the owner document and moves by client deltas', async () => {
    const window = new Window()
    const { document } = window
    try {
      const source = document.createElement('article')
      source.id = 'source'
      source.tabIndex = 0
      source.style.color = 'rgb(20, 30, 40)'
      source.style.paddingLeft = '12px'
      source.style.transform = 'translateX(10px)'
      source.innerHTML =
        '<input id="choice" type="radio" name="group" checked><details name="accordion" open>Content</details>'
      document.body.append(source)
      source.getBoundingClientRect = () => new window.DOMRect(30, 40, 180, 90)

      const preview = bindDragPreview(asElement(source), { x: 58, y: 65 })
      const { el } = preview
      assert.deepEqual(
        [el.style.left, el.style.top, el.style.width, el.style.height],
        ['30px', '40px', '180px', '90px'],
      )
      assert.equal(el.style.position, 'fixed')
      assert.equal(el.style.color, 'rgb(20, 30, 40)')
      assert.equal(el.style.paddingLeft, '12px')
      assert.equal(el.style.transform, 'none')
      assert.equal(el.style.pointerEvents, 'none')
      assert.equal(el.getAttribute('aria-hidden'), 'true')
      assert.equal(el.inert, true)
      assert.equal(el.ownerDocument, document)
      assert.equal(el.parentNode, document.body)
      assert.equal(
        el.matches('[data-drag-preview]:not([id]):not([tabindex])'),
        true,
      )
      assert.equal(el.querySelector('[id], [name]'), null)
      assert.equal(source.id, 'source')
      assert.equal(source.tabIndex, 0)
      assert.equal(source.querySelector('#choice')?.checked, true)
      assert.equal(source.querySelector('input')?.name, 'group')
      assert.equal(
        source.querySelector('details')?.getAttribute('name'),
        'accordion',
      )
      assert.equal(source.querySelector('details')?.open, true)

      preview.move(53, 90)
      assert.equal(el.style.translate, '-5px 25px')
      preview.move(58, 65)
      assert.equal(el.style.translate, '0px 0px')
      preview.remove()
      preview.remove()
      assert.equal(el.isConnected, false)
      assert.equal(source.isConnected, true)
    } finally {
      await window.happyDOM.close()
    }
  })

  it('keeps a fixed fallback when the native top layer is unavailable or refused', async () => {
    const window = new Window()
    const { document } = window
    try {
      const source = document.createElement('div')
      document.body.append(source)
      for (const showPopover of [
        undefined,
        () => {
          throw new Error('refused')
        },
      ]) {
        Object.defineProperty(window.HTMLElement.prototype, 'showPopover', {
          value: showPopover,
          configurable: true,
        })
        const preview = bindDragPreview(asElement(source), { x: 0, y: 0 })
        assert.equal(preview.el.parentNode, document.body)
        assert.equal(preview.el.hasAttribute('popover'), false)
        assert.equal(preview.el.style.position, 'fixed')
        preview.remove()
        assert.equal(preview.el.isConnected, false)
      }
    } finally {
      await window.happyDOM.close()
    }
  })
})

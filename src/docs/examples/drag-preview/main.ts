import { bindDrag, dragThreshold } from '../../../lib/behaviors/drag'
import {
  bindDragPreview,
  type DragPreview,
} from '../../../lib/behaviors/drag-preview'

const source = document.getElementById('source')
const dialog = document.querySelector('dialog')
if (source && dialog) {
  let stop: (() => void) | undefined
  let preview: DragPreview | undefined

  const cleanup = () => {
    stop?.()
    stop = undefined
    preview?.remove()
    preview = undefined
  }

  document.getElementById('open')?.addEventListener('click', () => {
    dialog.showModal()
  })
  dialog.addEventListener('close', cleanup)
  source.addEventListener('pointerdown', down => {
    if (stop || down.button !== 0 || !down.isPrimary) return
    stop = bindDrag(source, down, {
      threshold: dragThreshold,
      cancelOnEscape: true,
      onStart: () => {
        preview = bindDragPreview(source, { x: down.clientX, y: down.clientY })
      },
      onMove: ({ x, y }) => preview?.move(x, y),
      onEnd: cleanup,
    })
  })
}

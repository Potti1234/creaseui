import { Component, Mount } from '@effect/ui'
import { Effect } from 'effect'

export const SizeShowcaseFrame = Mount.make(
  'SizeShowcaseFrame',
  { args: {} },
  (frame: HTMLIFrameElement) =>
    Effect.acquireRelease(
      Effect.sync(() => {
        let resize: ResizeObserver | undefined
        let ready: MutationObserver | undefined
        const connect = () => {
          resize?.disconnect()
          ready?.disconnect()
          const doc = frame.contentDocument
          if (doc === null) return
          const observe = () => {
            const preview = doc.querySelector('.block-showcase-page')
            if (preview === null) return false
            ready?.disconnect()
            const fit = () => {
              const height = Math.ceil(preview.getBoundingClientRect().height)
              if (height > 0) frame.style.height = `${height}px`
            }
            resize = new ResizeObserver(fit)
            resize.observe(preview)
            fit()
            return true
          }
          if (!observe()) {
            ready = new MutationObserver(observe)
            ready.observe(doc, { childList: true, subtree: true })
          }
        }
        frame.addEventListener('load', connect)
        connect()
        return () => {
          frame.removeEventListener('load', connect)
          resize?.disconnect()
          ready?.disconnect()
        }
      }),
      disconnect => Effect.sync(disconnect),
    ).pipe(
      Effect.flatMap(() => Effect.never),
      Effect.map(() => Component.noop),
    ),
)

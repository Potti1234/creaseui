import { Component, Mount } from 'effect/ui'
import { Effect } from 'effect'

export const SizeShowcaseFrame = Mount.make(
  'SizeShowcaseFrame',
  { args: {} },
  (frame: HTMLIFrameElement) =>
    Effect.acquireRelease(
      Effect.sync(() => {
        let resize: ResizeObserver | undefined
        let ready: MutationObserver | undefined
        let stylesheet: HTMLStyleElement | undefined
        const themeHost = frame.closest<HTMLElement>(
          '[data-create-preview-theme]',
        )
        const updateTheme = () => {
          if (themeHost === null) return
          const doc = frame.contentDocument
          const preview = doc?.querySelector('.block-showcase-page')
          if (doc === null || preview == null) return
          if (stylesheet?.ownerDocument !== doc) {
            stylesheet?.remove()
            stylesheet = doc.createElement('style')
            doc.head.append(stylesheet)
          }
          const theme = themeHost.dataset['createPreviewTheme'] ?? ''
          if (stylesheet.textContent !== theme) stylesheet.textContent = theme
          const dark = themeHost.dataset['createPreviewDark'] === 'true'
          preview.classList.add('create-board-theme')
          for (const element of [preview, preview.parentElement]) {
            element?.classList.toggle('dark', dark)
            element?.classList.toggle('light', !dark)
          }
        }
        const themeChanges =
          themeHost === null ? undefined : new MutationObserver(updateTheme)
        if (themeHost !== null)
          themeChanges?.observe(themeHost, {
            attributeFilter: [
              'data-create-preview-theme',
              'data-create-preview-dark',
            ],
          })
        const connect = () => {
          resize?.disconnect()
          ready?.disconnect()
          const doc = frame.contentDocument
          if (doc === null) return
          const observe = () => {
            const preview = doc.querySelector('.block-showcase-page')
            if (preview === null) return false
            ready?.disconnect()
            updateTheme()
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
          themeChanges?.disconnect()
          stylesheet?.remove()
        }
      }),
      disconnect => Effect.sync(disconnect),
    ).pipe(
      Effect.flatMap(() => Effect.never),
      Effect.map(() => Component.noop),
    ),
)

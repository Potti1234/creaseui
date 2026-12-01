import { Component, Mount, Subscription } from '@effect/ui'
import { Effect, Queue, Schema, Stream } from 'effect'

import { componentPath, docsRoute } from './routes'
import { DocsMessage, type DocsLocation } from './types'

export const isBlockPreviewPath = (path: string) =>
  path.startsWith('/blocks/preview/')

const isSitePage = (path: string) =>
  !isBlockPreviewPath(path) &&
  (path === '/' ||
    path === '/docs/index.html' ||
    /^\/(?:docs|charts|blocks|blocks-stylex|blocks-pleat|create)(?:\/[^.?]*)?$/u.test(
      path,
    ))

const canonicalUrl = (url: URL) => {
  const route = docsRoute(url.pathname)
  if (route.tag === 'component') url.pathname = componentPath(route.slug)
  return url
}

const pagePath = (url: URL) => url.pathname + url.search

export const initialDocsLocation = (): DocsLocation => {
  const url = canonicalUrl(new URL(window.location.href))
  if (url.href !== window.location.href)
    window.history.replaceState(window.history.state, '', url)
  return { href: url.href, scrollTop: null, focusPage: false }
}

const clickedUrl = (event: MouseEvent, root: HTMLElement) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  )
    return undefined

  const anchor = event
    .composedPath()
    .find(node => node instanceof HTMLAnchorElement)
  if (
    anchor === undefined ||
    !root.contains(anchor) ||
    !anchor.hasAttribute('href') ||
    (anchor.target !== '' && anchor.target.toLowerCase() !== '_self') ||
    anchor.hasAttribute('download')
  )
    return undefined

  const url = new URL(anchor.href)
  return url.origin === window.location.origin && isSitePage(url.pathname)
    ? canonicalUrl(url)
    : undefined
}

const scrollPage = (
  page: HTMLElement,
  fragment: string,
  top: number | null,
  resetScroll = false,
) => {
  let id = fragment.slice(1)
  try {
    id = decodeURIComponent(id)
  } catch {
    // A malformed fragment can still match a literal id.
  }
  const target = id === '' ? null : page.ownerDocument.getElementById(id)
  if (top === null && target !== null && page.contains(target)) {
    if (target === page) page.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: 'instant' })
  } else if (top !== null || resetScroll) {
    window.scrollTo({ top: top ?? 0, behavior: 'instant' })
  }
}

export const SetDocsPage = Mount.make(
  'SetDocsPage',
  {
    args: {
      title: Schema.String,
      url: Schema.String,
      scrollTop: Schema.NullOr(Schema.Number),
      focusPage: Schema.Boolean,
    },
  },
  (element: HTMLElement, _args, changes) =>
    Stream.runForEach(changes, ({ title, url, scrollTop, focusPage }) =>
      Effect.sync(() => {
        element.ownerDocument.title = title
        const page = element.querySelector<HTMLElement>('#docs-main')
        if (page === null) return
        if (focusPage) page.focus({ preventScroll: true })
        scrollPage(page, new URL(url).hash, scrollTop, focusPage)
      }),
    ).pipe(Effect.as(Component.noop)),
)

export const watchDocsNavigation = (root: HTMLElement) =>
  Subscription.make('DocsNavigation', [], () =>
    Stream.callback<DocsMessage>(queue =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const history = window.history
          const previousRestoration = history.scrollRestoration
          let currentUrl = new URL(window.location.href)
          let sequence = 0
          const nextEntry = () => `${performance.timeOrigin}:${++sequence}`
          let entry = nextEntry()
          const scrollPositions = new Map<string, number>()
          history.replaceState({ ...history.state, creaseDocsEntry: entry }, '')
          // Restore scroll after the incoming page has been rendered.
          history.scrollRestoration = 'manual'

          const navigate = (url: URL, scrollTop: number | null) => {
            const focusPage = pagePath(currentUrl) !== pagePath(url)
            currentUrl = url
            Queue.offerUnsafe(
              queue,
              DocsMessage.Navigated({ href: url.href, scrollTop, focusPage }),
            )
          }

          const click = (event: MouseEvent) => {
            const url = clickedUrl(event, root)
            if (url === undefined) return
            const destinationScroll = url.hash === '' ? 0 : null
            if (url.href === currentUrl.href) {
              event.preventDefault()
              const page = root.querySelector<HTMLElement>('#docs-main')
              if (page !== null) scrollPage(page, url.hash, destinationScroll)
              navigate(url, destinationScroll)
              return
            }
            const id = nextEntry()
            const scrollTop = window.scrollY
            try {
              history.pushState({ creaseDocsEntry: id }, '', url)
            } catch {
              return // Let the browser follow the link if pushState is unavailable.
            }
            event.preventDefault()
            scrollPositions.set(entry, scrollTop)
            entry = id
            navigate(url, destinationScroll)
          }

          const popstate = (event: PopStateEvent) => {
            const url = canonicalUrl(new URL(window.location.href))
            scrollPositions.set(entry, window.scrollY)
            const id: unknown = event.state?.creaseDocsEntry
            entry = typeof id === 'string' ? id : nextEntry()
            if (id !== entry || url.href !== window.location.href)
              history.replaceState(
                { ...event.state, creaseDocsEntry: entry },
                '',
                url,
              )
            navigate(
              url,
              scrollPositions.get(entry) ?? (url.hash === '' ? 0 : null),
            )
          }

          root.addEventListener('click', click)
          window.addEventListener('popstate', popstate)
          return () => {
            root.removeEventListener('click', click)
            window.removeEventListener('popstate', popstate)
            history.scrollRestoration = previousRestoration
          }
        }),
        dispose => Effect.sync(dispose),
      ).pipe(Effect.andThen(Effect.never)),
    ),
  )

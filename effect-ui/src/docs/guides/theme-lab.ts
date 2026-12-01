import { Mount, Subscription, type View } from 'effect/ui'
import type { Html } from 'effect/ui/html'
import { Effect, Stream } from 'effect'

import { Icon } from '#components'
import { decodePreset } from '../../../../src/demo/create-preset'
import { DocsMessage } from '../types'

const storageKey = 'creaseui-effect-theme-lab'

export const loadThemeLab = ():
  | { readonly code: string; readonly applied: boolean }
  | undefined => {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (raw === null) return undefined
    const value: unknown = JSON.parse(raw)
    if (
      typeof value !== 'object' ||
      value === null ||
      !('code' in value) ||
      typeof value.code !== 'string' ||
      decodePreset(value.code)._tag === 'None'
    )
      return undefined
    return {
      code: value.code,
      applied: 'applied' in value && value.applied === true,
    }
  } catch {
    return undefined
  }
}

export const persistThemeLab = (code: string, applied: boolean) =>
  Subscription.make('PersistThemeLab', [code, applied], () =>
    Stream.fromEffect(
      Effect.sync(() => {
        try {
          window.localStorage.setItem(
            storageKey,
            JSON.stringify({ code, applied }),
          )
        } catch {
          // The current page can apply the theme when browser storage is unavailable.
        }
      }),
    ).pipe(Stream.drain),
  )

const FocusPanel = Mount.makeStream(
  'FocusThemeLab',
  { args: {} },
  (node: HTMLElement) =>
    Stream.callback<never>(() =>
      Effect.acquireRelease(
        Effect.sync(() => node.focus({ preventScroll: true })),
        () =>
          Effect.sync(() => {
            const document = node.ownerDocument
            // Restore focus on dismiss unless the user already moved outside the panel.
            if (
              document.activeElement === document.body ||
              node.contains(document.activeElement)
            )
              document
                .querySelector<HTMLElement>('[data-theme-lab="launcher"]')
                ?.focus({ preventScroll: true })
          }),
      ).pipe(Effect.andThen(Effect.never)),
    ),
)

const AlignWithInspector = Mount.makeStream(
  'AlignThemeLabWithInspector',
  { args: {} },
  (button: HTMLButtonElement) => {
    const document = button.ownerDocument
    const window = document.defaultView
    const inspector = document.querySelector<HTMLElement>(
      'iframe[data-effect-ui-devtools]',
    )
    if (window === null || inspector === null) return Stream.empty

    return Stream.callback<never>(() =>
      Effect.acquireRelease(
        Effect.sync(() => {
          const align = () => {
            const rect = inspector.getBoundingClientRect()
            const { clientWidth, clientHeight } = document.documentElement
            const right = clientWidth - rect.right
            const bottom = clientHeight - rect.bottom
            const size = button.offsetHeight
            const gap = 8
            const docked =
              rect.width > 0 &&
              rect.height > 0 &&
              rect.height <= size &&
              right <= 24 &&
              bottom <= 24 &&
              rect.left >= button.offsetWidth + gap

            if (docked) {
              button.style.setProperty(
                '--theme-lab-right',
                `${clientWidth - rect.left + gap}px`,
              )
              button.style.setProperty(
                '--theme-lab-bottom',
                `${bottom + (rect.height - size) / 2}px`,
              )
            } else {
              button.style.removeProperty('--theme-lab-right')
              button.style.removeProperty('--theme-lab-bottom')
            }
          }
          const changes = new MutationObserver(align)
          changes.observe(inspector, {
            attributes: true,
            attributeFilter: ['style'],
          })
          window.addEventListener('resize', align)
          align()
          return () => {
            changes.disconnect()
            window.removeEventListener('resize', align)
          }
        }),
        dispose => Effect.sync(dispose),
      ).pipe(Effect.andThen(Effect.never)),
    )
  },
)

export const ThemeLab = (
  h: Html.H<DocsMessage>,
  open: boolean,
  applied: boolean,
  editor: () => readonly View.Input<DocsMessage>[],
): View.Input<DocsMessage> =>
  h.div.children(
    h.button
      .class('theme-lab-launcher')
      .attrs({
        type: 'button',
        'data-theme-lab': 'launcher',
        'aria-label': open ? 'Close theme lab' : 'Open theme lab',
        'aria-controls': 'site-theme-lab',
        'aria-expanded': open ? 'true' : 'false',
      })
      .on('click', DocsMessage.ToggledThemeLab())
      .onMount(AlignWithInspector())
      .children(
        Icon(h, { name: 'settings', size: 'sm' }),
        applied
          ? h.span.class('theme-lab-dot').attr('aria-hidden', 'true')
          : undefined,
      ),
    open
      ? h.aside
          .class('theme-lab-panel')
          .attrs({
            id: 'site-theme-lab',
            'data-theme-lab': 'panel',
            'aria-labelledby': 'site-theme-lab-title',
            tabindex: '-1',
          })
          .onMount(FocusPanel())
          .children(
            h.div
              .class(
                'flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3',
              )
              .children(
                h.div.children(
                  h.h2
                    .attr('id', 'site-theme-lab-title')
                    .class('text-sm font-semibold')
                    .children('Theme lab'),
                  h.p
                    .class('font-mono text-[10px] text-muted-foreground')
                    .children(
                      applied
                        ? 'applied to every page'
                        : 'editing — not applied',
                    ),
                ),
                h.div.class('flex items-center gap-1').children(
                  h.button
                    .class(
                      'rounded-md px-2 py-1 text-xs font-medium',
                      applied
                        ? 'bg-success/20 text-success'
                        : 'bg-muted text-muted-foreground hover:bg-accent',
                    )
                    .attrs({
                      type: 'button',
                      'data-theme-lab': 'apply',
                      'aria-pressed': applied ? 'true' : 'false',
                    })
                    .on('click', DocsMessage.ToggledThemeLabApply())
                    .children(applied ? 'Applied' : 'Apply'),
                  h.button
                    .class('theme-lab-icon-button')
                    .attrs({
                      type: 'button',
                      'aria-label': 'Reset theme',
                      'data-theme-lab': 'reset',
                    })
                    .on('click', DocsMessage.ResetSiteTheme())
                    .children(Icon(h, { name: 'rotate-ccw', size: 'xs' })),
                  h.button
                    .class('theme-lab-icon-button')
                    .attrs({
                      type: 'button',
                      'aria-label': 'Close theme lab',
                      'data-theme-lab': 'close',
                    })
                    .on('click', DocsMessage.ClosedThemeLab())
                    .children(Icon(h, { name: 'x', size: 'xs' })),
                ),
              ),
            ...editor(),
          )
      : undefined,
  )

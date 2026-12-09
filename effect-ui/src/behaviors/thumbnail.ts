import type { Html } from 'effect/ui/html'

import { Image, LoaderCircle, X } from './icon-nodes'
import { IconSvgBehavior } from './icon-svg'
import { cn } from '../lib/cn'

export type ThumbnailProps<Msg> = {
  readonly src?: string
  readonly alt?: string
  readonly label?: string
  readonly loading?: boolean
  readonly error?: boolean
  readonly disabled?: boolean
  readonly onClick?: Msg
  readonly onRemove?: Msg
  readonly onError?: Msg
  readonly onLoad?: Msg
  readonly showRemoveOn?: 'always' | 'hover'
  readonly className?: string
  /** Accessible name when neither `label` nor `alt` is set; `Thumbnail` by default. */
  readonly fallbackLabel?: string
  /** Accessible name of the open button from the thumbnail's name; `Open {name}` by default. */
  readonly openLabel?: (name: string) => string
  /** Accessible name of the remove button from the thumbnail's name; `Remove {name}` by default. */
  readonly removeLabel?: (name: string) => string
}
type Classes = Partial<
  Record<
    | 'root'
    | 'media'
    | 'img'
    | 'open'
    | 'remove'
    | 'overlay'
    | 'placeholder'
    | 'spinner',
    string
  >
>

export const ThumbnailBehavior = <Msg>(
  h: Html.H<Msg>,
  {
    src,
    alt = '',
    label,
    loading,
    error,
    disabled,
    onClick,
    onRemove,
    onError,
    onLoad,
    showRemoveOn = 'hover',
    className,
    fallbackLabel = 'Thumbnail',
    openLabel = name => `Open ${name}`,
    removeLabel = name => `Remove ${name}`,
  }: ThumbnailProps<NoInfer<Msg>>,
  styles: Classes = {},
) => {
  const name =
    label === undefined
      ? alt || fallbackLabel
      : alt === ''
        ? label
        : `${label} — ${alt}`
  const hasSrc = src !== undefined && src !== ''
  const content =
    hasSrc && !error
      ? h.img
          .class(styles.img)
          .attrs({ src, alt, loading: 'lazy', 'data-slot': 'thumbnail-image' })
          .on('error', () => onError)
          .on('load', () => onLoad)
          .key(src)
      : loading && !hasSrc
        ? undefined
        : h.span
            .class(styles.placeholder)
            .attr('data-slot', 'thumbnail-placeholder')
            .children(IconSvgBehavior(h, { icon: Image, size: 'lg' }))
  return h.div
    .class(cn(styles.root, className))
    .attrs({
      role: 'group',
      'aria-label': name,
      'aria-busy': loading ? 'true' : undefined,
      'data-slot': 'thumbnail',
      'data-disabled': disabled ? '' : undefined,
      'data-remove-on': showRemoveOn,
    })
    .children(
      h.div
        .class(styles.media)
        .attrs({
          'data-slot': 'thumbnail-media',
          'data-loading': loading && !hasSrc ? '' : undefined,
        })
        .children(
          disabled || loading || onClick === undefined
            ? content
            : h.button
                .class(styles.open)
                .attrs({ type: 'button', 'aria-label': openLabel(name) })
                .on('click', onClick)
                .children(content),
          loading && hasSrc
            ? h.span
                .class(styles.overlay)
                .attrs({
                  'aria-hidden': 'true',
                  'data-slot': 'thumbnail-overlay',
                })
                .children(
                  h.span
                    .class(styles.spinner)
                    .children(
                      IconSvgBehavior(h, { icon: LoaderCircle, size: 'sm' }),
                    ),
                )
            : undefined,
        ),
      disabled || onRemove === undefined
        ? undefined
        : h.button
            .class(styles.remove)
            .attrs({
              type: 'button',
              'aria-label': removeLabel(name),
              'data-slot': 'thumbnail-remove',
            })
            .on('click', onRemove)
            .children(IconSvgBehavior(h, { icon: X, size: '2xs' })),
    )
}

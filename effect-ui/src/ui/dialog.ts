import { View } from 'effect/ui'
import type { Html } from 'effect/ui/html'

import { DialogBehavior } from '../behaviors/dialog'
import { X } from '../behaviors/icon-nodes'
import { IconSvgBehavior } from '../behaviors/icon-svg'
import { cn } from '../lib/cn'

type DialogOptions<Msg> = Parameters<typeof DialogBehavior<Msg>>[1]
/** The kit's dialog parts: `close`, `initialFocus`, `finalFocus`, … */
export type DialogParts<Msg> = Parameters<
  NonNullable<DialogOptions<Msg>['view']>
>[0]
type Section<Msg, R> =
  | View.Input<Msg, R>
  | ((dialog: DialogParts<Msg>) => View.Input<Msg, R>)

/* An element builder root such as `h.hr` is callable too; only a plain
   function receives the parts. */
const usesParts = <Msg, R>(
  section: Section<Msg, R>,
): section is (dialog: DialogParts<Msg>) => View.Input<Msg, R> =>
  typeof section === 'function' && !isBuilder(section)
const isBuilder = (value: unknown): boolean => View.isElementBuilder(value)
const render = <Msg, R>(
  section: Section<Msg, R> | undefined,
  dialog: DialogParts<Msg>,
): View.Input<Msg, R> =>
  section === undefined
    ? undefined
    : usesParts(section)
      ? section(dialog)
      : section
const tailwind = {
  backdrop:
    'fixed inset-0 bg-black/50 transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none',
  viewport: 'fixed inset-0 grid place-items-center overflow-y-auto p-4',
  popup:
    'relative grid w-full max-w-lg gap-4 rounded-lg border bg-background p-6 text-start font-normal whitespace-normal text-foreground shadow-lg outline-none transition-[opacity,scale] duration-200 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none',
  title:
    'text-lg leading-none font-semibold data-has-close:px-6 sm:data-has-close:ps-0',
  description: 'text-sm text-muted-foreground',
  footer: 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
  close:
    'absolute top-4 end-4 cursor-pointer rounded-xs opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2',
}

export const Dialog = <Msg, R = never>(
  h: Html.H<Msg>,
  {
    title,
    description,
    trigger,
    content,
    footer,
    className,
    showCloseButton = true,
    closeLabel = 'Close',
    ...options
  }: Omit<DialogOptions<Msg>, 'view' | 'fallback'> & {
    readonly title: string
    readonly description?: string
    readonly trigger: Html.Element<
      NoInfer<Msg>,
      R,
      Html.EventsOf<'button'>,
      HTMLButtonElement,
      'button'
    >
    /** The body; a function receives the dialog parts, such as `close`. */
    readonly content?: Section<NoInfer<Msg>, R>
    /** Actions under the body; a function receives the dialog parts. */
    readonly footer?: Section<NoInfer<Msg>, R>
    readonly className?: string
    readonly showCloseButton?: boolean
    /** Accessible name of the close button. */
    readonly closeLabel?: string
  },
  styles: typeof tailwind = tailwind,
) =>
  DialogBehavior(h, {
    ...options,
    view: dialog =>
      h.div(
        dialog.trigger(trigger),
        dialog.portal(h.div.attr('data-slot', 'dialog'))?.children(
          dialog.backdrop(h.div.class(styles.backdrop)),
          dialog.viewport(h.div.class(styles.viewport)).children(
            dialog.popup(h.div.class(cn(styles.popup, className))).children(
              h.div
                .class('flex flex-col gap-2 text-center sm:text-start')
                .attr('data-slot', 'dialog-header')
                .children(
                  dialog
                    .title(
                      h.h2.class(styles.title).attrs({
                        'data-slot': 'dialog-title',
                        'data-has-close': showCloseButton ? '' : undefined,
                      }),
                    )
                    .children(title),
                  description === undefined
                    ? undefined
                    : dialog
                        .description(h.p.class(styles.description))
                        .children(description),
                ),
              render(content, dialog),
              footer === undefined
                ? undefined
                : h.div
                    .class(styles.footer)
                    .attr('data-slot', 'dialog-footer')
                    .children(render(footer, dialog)),
              showCloseButton
                ? dialog
                    .close(
                      h.button.class(styles.close).attrs({
                        'data-slot': 'dialog-close',
                        'aria-label': closeLabel,
                      }),
                    )
                    .children(IconSvgBehavior(h, { icon: X, size: 'sm' }))
                : undefined,
            ),
          ),
        ),
      ),
  })

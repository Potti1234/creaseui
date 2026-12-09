import type { Html } from 'effect/ui/html'
import { Option } from 'effect'

import {
  ColorPickerBehavior,
  defaultColorPickerAreaValueText,
  colorFormats,
  colorToString,
  hsvToRgb,
  parseColorString,
  type ColorPickerAreaValue,
} from '../behaviors/color-picker'
import { Pipette } from '../behaviors/icon-nodes'
import { IconSvgBehavior } from '../behaviors/icon-svg'
import { cn } from '../lib/cn'
import { definedProps } from '../lib/defined'

type Options<Msg> = Parameters<typeof ColorPickerBehavior<Msg>>[1]
type Parts = Parameters<NonNullable<Options<never>['view']>>[0]
export type ColorPickerProps<Msg> = Omit<Options<Msg>, 'view' | 'fallback'> & {
  readonly id: string
  /** Accessible name of the picker and its trigger; `Color` by default. */
  readonly label?: string
  readonly inline?: boolean
  readonly name?: string
  readonly form?: string
  readonly presets?: readonly {
    readonly label: string
    readonly value: string
  }[]
  readonly showAlpha?: boolean
  readonly showEyeDropper?: boolean
  readonly triggerVariant?: 'swatch' | 'button' | 'input'
  readonly className?: string
  /** Text of the `button` trigger; `Pick a color` by default. */
  readonly triggerText?: string
  /** Accessible name of the saturation and brightness area; `Saturation and brightness` by default. */
  readonly areaLabel?: string
  /**
   * Value text of the saturation and brightness area, from both rounded
   * percentages; `Saturation {saturation}%, brightness {brightness}%` by
   * default.
   */
  readonly areaValueText?: (args: ColorPickerAreaValue) => string
  /** Accessible name of the eye dropper button; `Pick color from screen` by default. */
  readonly eyeDropperLabel?: string
  /** Accessible name of the hue slider; `Hue` by default. */
  readonly hueLabel?: string
  /** Accessible name of the opacity slider; `Opacity` by default. */
  readonly alphaLabel?: string
  /** Accessible name of the format select; `Color format` by default. */
  readonly formatLabel?: string
  /** Accessible name of the text field; `Color value` by default. */
  readonly valueLabel?: string
  /** Message for a value that is not a color; `Enter a valid color.` by default. */
  readonly invalidText?: string
  /** Accessible name of the preset group; `Color presets` by default. */
  readonly presetsLabel?: string
}

/** The texts Color Picker shows and announces, to translate them in one place. */
export type ColorPickerLabels = Pick<
  ColorPickerProps<never>,
  | 'label'
  | 'triggerText'
  | 'areaLabel'
  | 'areaValueText'
  | 'eyeDropperLabel'
  | 'hueLabel'
  | 'alphaLabel'
  | 'formatLabel'
  | 'valueLabel'
  | 'invalidText'
  | 'presetsLabel'
>

/** The English texts Color Picker uses when no others are given. */
export const defaultColorPickerLabels = {
  label: 'Color',
  triggerText: 'Pick a color',
  areaLabel: 'Saturation and brightness',
  areaValueText: defaultColorPickerAreaValueText,
  eyeDropperLabel: 'Pick color from screen',
  hueLabel: 'Hue',
  alphaLabel: 'Opacity',
  formatLabel: 'Color format',
  valueLabel: 'Color value',
  invalidText: 'Enter a valid color.',
  presetsLabel: 'Color presets',
} satisfies Required<ColorPickerLabels>

const checker =
  'repeating-conic-gradient(#e2e8f0 0% 25%, #fff 0% 50%) 0 0 / 8px 8px'
const hueGradient =
  'linear-gradient(to right, red, #ff0, #0f0, #0ff, #00f, #f0f, red)'
const tailwind = {
  root: 'relative inline-flex min-w-0',
  trigger:
    'inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] p-0 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
  triggerSwatch:
    'size-5 shrink-0 overflow-hidden rounded-sm border border-input',
  swatch: 'block size-full',
  positioner: 'data-anchor-hidden:invisible',
  panel:
    'box-border flex w-[17.625rem] max-w-[min(var(--available-width,100vw),calc(100vw-2rem))] max-h-(--available-height) flex-col gap-3 overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-3 text-sm text-popover-foreground shadow-md outline-none [scrollbar-width:none] data-starting-style:opacity-0 data-ending-style:invisible',
  area: 'relative h-44 min-h-12 w-full cursor-crosshair touch-none overflow-hidden rounded-md border border-input outline-none select-none focus-visible:ring-2 focus-visible:ring-ring aria-disabled:cursor-default aria-disabled:opacity-50',
  handle:
    'pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm',
  slider: 'relative h-4 w-full cursor-pointer touch-none select-none',
  sliderLabel: 'sr-only',
  sliderControl: 'absolute inset-0 size-full touch-none',
  track: 'absolute inset-0 h-4 w-full overflow-hidden rounded-full border',
  thumb:
    'absolute top-1/2 left-(--slider-thumb-position) size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-white shadow-sm focus-within:ring-2 focus-within:ring-ring',
  inputs: 'flex min-w-0 items-center gap-2',
  input:
    'h-8 w-full min-w-0 flex-1 rounded-md border bg-transparent px-2 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive',
  format:
    'h-8 w-20 shrink-0 rounded-md border bg-transparent px-2 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring',
  sample:
    'inline-flex size-8 shrink-0 items-center justify-center rounded-md border bg-transparent outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring',
  presets: 'flex flex-wrap gap-1.5',
  preset:
    'size-6 overflow-hidden rounded-sm border border-input p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-ring',
  error: 'text-xs text-destructive',
}
type ColorPickerStyles = Omit<typeof tailwind, 'positioner'> & {
  readonly positioner?: string
}

export const ColorPicker = <Msg>(
  h: Html.H<Msg>,
  {
    id,
    label = defaultColorPickerLabels.label,
    inline,
    name,
    form,
    presets = [],
    showAlpha = true,
    showEyeDropper = true,
    triggerVariant = 'swatch',
    className,
    triggerText = defaultColorPickerLabels.triggerText,
    areaLabel = defaultColorPickerLabels.areaLabel,
    areaValueText,
    eyeDropperLabel = defaultColorPickerLabels.eyeDropperLabel,
    hueLabel = defaultColorPickerLabels.hueLabel,
    alphaLabel = defaultColorPickerLabels.alphaLabel,
    formatLabel = defaultColorPickerLabels.formatLabel,
    valueLabel = defaultColorPickerLabels.valueLabel,
    invalidText = defaultColorPickerLabels.invalidText,
    presetsLabel = defaultColorPickerLabels.presetsLabel,
    ...options
  }: ColorPickerProps<NoInfer<Msg>>,
  styles: ColorPickerStyles = tailwind,
) =>
  ColorPickerBehavior(h, {
    ...options,
    props: {
      ...options.props,
      ...definedProps({ areaValueText }),
    },
    key: options.key ?? id,
    view: picker => {
      const swatch = (color: string) =>
        h.span.class(styles.swatch).style({ backgroundColor: color })
      const tint = `hsl(${picker.color.h} 100% 50%)`
      const rgb = hsvToRgb(picker.color)
      const opaque = colorToString({ ...rgb, a: 1 }, 'rgb')
      const ramp = (
        channel: Parts['hue'],
        slot: 'hue' | 'alpha',
        label: string,
        background: string,
      ) =>
        channel
          .root(
            h.div
              .class(styles.slider)
              .attr('data-slot', `color-picker-${slot}`),
          )
          .children(
            h.span.class(styles.sliderLabel).children(label),
            channel.control(h.div.class(styles.sliderControl)).children(
              channel.track(h.div.class(styles.track).style({ background })),
              channel.thumb({
                index: 0,
                element: h.div.class(styles.thumb),
                input: h.input.attr('aria-label', label),
              }),
            ),
          )
      const panel = h.div
        .class(cn(styles.panel, inline ? className : undefined))
        .attrs({
          'data-slot': 'color-picker-content',
          'data-inline': inline ? '' : undefined,
          'data-disabled': picker.disabled ? '' : undefined,
        })
      const shell = h.div.attr('data-slot', 'color-picker')
      const contents = [
        picker
          .area(
            h.div
              .class(styles.area)
              .attrs({
                'aria-label': areaLabel,
                'data-slot': 'color-picker-area',
              })
              .style({
                background: `linear-gradient(0deg, black, transparent), linear-gradient(90deg, white, ${tint})`,
              }),
          )
          .children(
            h.span
              .class(styles.handle)
              .attr('aria-hidden', 'true')
              .style({
                left: `${picker.color.s}%`,
                top: `${100 - picker.color.v}%`,
                backgroundColor: opaque,
              }),
          ),
        h.div.class('flex items-center gap-2').children(
          !showEyeDropper || !picker.sampler
            ? undefined
            : picker
                .sample(
                  h.button.class(styles.sample).attrs({
                    'aria-label': eyeDropperLabel,
                    'data-slot': 'color-picker-eye-dropper',
                  }),
                )
                .children(IconSvgBehavior(h, { icon: Pipette, size: 'sm' })),
          h.div
            .class('flex min-w-0 flex-1 flex-col gap-2')
            .style({ paddingInline: '0.5rem' })
            .children(
              ramp(picker.hue, 'hue', hueLabel, hueGradient),
              showAlpha
                ? ramp(
                    picker.alpha,
                    'alpha',
                    alphaLabel,
                    `linear-gradient(90deg, transparent, ${opaque}), ${checker}`,
                  )
                : undefined,
            ),
        ),
        h.div.class(styles.inputs).children(
          picker
            .format(
              h.select.class(styles.format).attrs({
                'aria-label': formatLabel,
                'data-slot': 'color-picker-format',
              }),
            )
            .children(
              colorFormats.map(format =>
                h.option
                  .key(format)
                  .attrs({
                    value: format,
                    selected: format === picker.formatValue ? '' : undefined,
                  })
                  .children(format.toUpperCase()),
              ),
            ),
          picker.text(
            h.input.class(styles.input).attrs({
              id: `${id}-value`,
              'aria-label': valueLabel,
              'data-slot': 'color-picker-value',
              'aria-describedby': picker.error ? `${id}-error` : undefined,
            }),
          ),
        ),
        picker.error
          ? h.div
              .class(styles.error)
              .attrs({
                id: `${id}-error`,
                role: 'status',
              })
              .children(invalidText)
          : undefined,
        presets.length === 0
          ? undefined
          : h.div
              .class(styles.presets)
              .attrs({ role: 'group', 'aria-label': presetsLabel })
              .children(
                presets.map(({ label, value }, index) => {
                  const color = Option.getOrUndefined(parseColorString(value))
                  if (color === undefined) return undefined
                  const normalized = colorToString(color, 'hex')
                  return picker
                    .preset(
                      h.button
                        .key(String(index))
                        .class(styles.preset)
                        .attrs({
                          'aria-label': label,
                          'aria-pressed':
                            normalized === picker.hex ? 'true' : 'false',
                          'data-slot': 'color-picker-preset',
                        })
                        .style({ background: checker }),
                      value,
                    )
                    .children(swatch(normalized))
                }),
              ),
      ]
      return picker
        .root(
          h.div
            .class(cn(styles.root, inline ? undefined : className))
            .attrs({ id, 'data-slot': inline ? undefined : 'popover' }),
        )
        .children(
          inline
            ? shell.children(panel.children(contents))
            : picker.popup.trigger({
                element: h.button
                  .attrs({
                    id: `${id}-trigger`,
                    'data-slot': 'color-picker-trigger',
                    'aria-label': `${label}, ${picker.hex}`,
                  })
                  .class(
                    triggerVariant === 'swatch'
                      ? styles.trigger
                      : triggerVariant === 'button'
                        ? 'inline-flex h-9 items-center gap-2 rounded-md border bg-background px-3 text-sm font-medium whitespace-nowrap shadow-xs outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50'
                        : 'inline-flex h-9 items-center gap-2 rounded-md border bg-background px-2.5 text-sm font-medium whitespace-nowrap shadow-xs outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50',
                  )
                  .children(
                    h.span
                      .class(
                        triggerVariant === 'swatch'
                          ? 'size-full overflow-hidden rounded-[4px] border border-black/10 shadow-sm'
                          : styles.triggerSwatch,
                      )
                      .style({ background: checker })
                      .children(swatch(picker.swatch)),
                    triggerVariant === 'swatch'
                      ? undefined
                      : triggerVariant === 'button'
                        ? triggerText
                        : h.span
                            .class('font-mono text-xs')
                            .children(picker.hex),
                  ),
                disabled: picker.disabled,
              }),
          inline
            ? undefined
            : picker.popup
                .portal(h.div)
                ?.children(
                  picker.popup
                    .positioner(
                      h.div
                        .class(styles.positioner ?? tailwind.positioner)
                        .attr('data-slot', 'color-picker-positioner'),
                    )
                    .children(
                      shell.children(
                        picker.popup
                          .popup(panel.attr('aria-label', label))
                          .children(contents),
                      ),
                    ),
                ),
          name === undefined
            ? undefined
            : h.input
                .attrs({ type: 'hidden', name, form })
                .value(picker.hex)
                .disabled(picker.disabled),
        )
    },
  })

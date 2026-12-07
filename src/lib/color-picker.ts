import type { HtmlBuilder } from 'foldkit/html'
import * as Preview from '@/lib/behaviors/preview'
// Color Picker — skin-neutral state for the diceui-style compound color
// picker. The model is the single source of truth for the color (held as
// HSV + alpha because the 2D area maps directly onto saturation/value) plus
// the display format, the input draft, the open state of the trigger
// popover, and which channel (area | hue | alpha) currently owns a pointer
// drag. Channel mounts emit track-relative fractions; update stays DOM-free.

import { Effect, Match as M, Option, Schema as S, Stream } from 'effect'
import type { Update } from 'foldkit'
import * as Command from 'foldkit/command'
import { defineMessageUnion } from 'foldkit/message'
import * as Mount from 'foldkit/mount'
import type { Subscriptions } from 'foldkit/subscription'
import * as Popover from '@/lib/behaviors/popover'

import * as Drag from '@/lib/behaviors/drag'
import * as Area from '@/lib/behaviors/area'

// ---------------------------------------------------------------------------
// Color math (diceui parity)
// ---------------------------------------------------------------------------

export type RgbColor = Readonly<{ r: number; g: number; b: number; a: number }>
export type HsvColor = Readonly<{ h: number; s: number; v: number; a: number }>
export type HslColor = Readonly<{ h: number; s: number; l: number; a: number }>

export const colorFormats = ['hex', 'rgb', 'hsl', 'hsb'] as const
export type ColorFormat = (typeof colorFormats)[number]

/** The EyeDropper API (Chrome/Edge 95+); absent on Firefox/Safari. */
declare global {
  interface Window {
    EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> }
  }
}

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value))

const clampByte = (value: number): number => clamp(Math.round(value), 0, 255)
const clampFraction = (value: number): number => clamp(value, 0, 1)

/** hex → rgb. Accepts `#rgb` / `#rrggbb` (optionally `#rrggbbaa`). */
export const hexToRgb = (hex: string): Option.Option<RgbColor> => {
  const match = hex.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/iu)
  if (match === null) return Option.none()
  const raw = match[1]
  if (raw === undefined) return Option.none()
  const expanded =
    raw.length === 3
      ? raw
          .split('')
          .map(char => char + char)
          .join('')
      : raw
  const r = parseInt(expanded.slice(0, 2), 16)
  const g = parseInt(expanded.slice(2, 4), 16)
  const b = parseInt(expanded.slice(4, 6), 16)
  const a = expanded.length === 8 ? parseInt(expanded.slice(6, 8), 16) / 255 : 1
  return Option.some({ r, g, b, a })
}

export const rgbToHex = (
  color: RgbColor,
  options?: Readonly<{ withAlpha?: boolean }>,
): string => {
  const toChannel = (channel: number) =>
    clampByte(channel).toString(16).padStart(2, '0')
  const base = `#${toChannel(color.r)}${toChannel(color.g)}${toChannel(color.b)}`
  return options?.withAlpha === true
    ? base +
        clampByte(color.a * 255)
          .toString(16)
          .padStart(2, '0')
    : base
}

export const rgbToHsv = (color: RgbColor): HsvColor => {
  const r = color.r / 255
  const g = color.g / 255
  const b = color.b / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min

  let h = 0
  if (delta !== 0) {
    if (max === r) h = 60 * (((g - b) / delta) % 6)
    else if (max === g) h = 60 * ((b - r) / delta + 2)
    else h = 60 * ((r - g) / delta + 4)
  }
  if (h < 0) h += 360

  return {
    h,
    s: max === 0 ? 0 : (delta / max) * 100,
    v: max * 100,
    a: color.a,
  }
}

export const hsvToRgb = (color: HsvColor): RgbColor => {
  const h = ((color.h % 360) + 360) % 360
  const s = clamp(color.s, 0, 100) / 100
  const v = clamp(color.v, 0, 100) / 100
  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c

  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x]

  return {
    r: clampByte((r + m) * 255),
    g: clampByte((g + m) * 255),
    b: clampByte((b + m) * 255),
    a: clampFraction(color.a),
  }
}

export const rgbToHsl = (color: RgbColor): HslColor => {
  const r = color.r / 255
  const g = color.g / 255
  const b = color.b / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min
  const l = (max + min) / 2

  let h = 0
  if (delta !== 0) {
    if (max === r) h = 60 * (((g - b) / delta) % 6)
    else if (max === g) h = 60 * ((b - r) / delta + 2)
    else h = 60 * ((r - g) / delta + 4)
  }
  if (h < 0) h += 360

  return {
    h,
    s: delta === 0 ? 0 : (delta / (1 - Math.abs(2 * l - 1))) * 100,
    l: l * 100,
    a: color.a,
  }
}

export const hslToRgb = (color: HslColor): RgbColor => {
  const h = ((color.h % 360) + 360) % 360
  const s = clamp(color.s, 0, 100) / 100
  const l = clamp(color.l, 0, 100) / 100
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2

  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x]

  return {
    r: clampByte((r + m) * 255),
    g: clampByte((g + m) * 255),
    b: clampByte((b + m) * 255),
    a: clampFraction(color.a),
  }
}

const parseChannelTriplet = (
  body: string,
): Option.Option<readonly [number, number, number, number]> => {
  const match =
    body.match(
      /^([-\d.]+)(%?)\s+([-\d.]+)(%?)\s+([-\d.]+)(%?)(?:\s*\/\s*([-\d.]+%?))?$/u,
    ) ??
    body.match(
      /^([-\d.]+)(%?)\s*,\s*([-\d.]+)(%?)\s*,\s*([-\d.]+)(%?)(?:\s*,\s*([-\d.]+%?))?$/u,
    )
  if (match === null) return Option.none()
  const channel = (raw: string, percent: string, scale: number) =>
    percent === '%' ? (parseFloat(raw) / 100) * scale : parseFloat(raw)
  const alphaRaw = match[7]
  const a =
    alphaRaw === undefined
      ? 1
      : alphaRaw.endsWith('%')
        ? parseFloat(alphaRaw) / 100
        : parseFloat(alphaRaw)
  const [, r = '', rUnit = '', g = '', gUnit = '', b = '', bUnit = ''] = match
  return Option.some([
    channel(r, rUnit, 255),
    channel(g, gUnit, 255),
    channel(b, bUnit, 255),
    clampFraction(a),
  ])
}

/** Parses `#hex`, `rgb()/rgba()`, `hsl()/hsla()`, `hsb()/hsba()` into rgb. */
export const parseColorString = (value: string): Option.Option<RgbColor> => {
  const trimmed = value.trim()
  const asHex = hexToRgb(trimmed)
  if (Option.isSome(asHex)) return asHex

  const call = trimmed.match(/^([a-z]+)\((.*)\)$/u)
  if (call === null) return Option.none()
  const [, fn = '', body = ''] = call

  if (fn === 'rgb' || fn === 'rgba') {
    return Option.map(parseChannelTriplet(body), ([r, g, b, a]) => ({
      r: clampByte(r),
      g: clampByte(g),
      b: clampByte(b),
      a,
    }))
  }
  if (fn === 'hsl' || fn === 'hsla' || fn === 'hsb' || fn === 'hsba') {
    const parsed = body.match(
      /^([-\d.]+)(deg|rad|turn)?\s*[,\s]\s*([-\d.]+)%\s*[,\s]\s*([-\d.]+)%(?:\s*(?:,|\/)\s*([-\d.]+%?))?$/u,
    )
    if (parsed === null) return Option.none()
    const [, hueRaw = '', , secondRaw = '', thirdRaw = ''] = parsed
    const hue = parseFloat(hueRaw)
    const second = parseFloat(secondRaw)
    const third = parseFloat(thirdRaw)
    const alphaRaw = parsed[5]
    const a =
      alphaRaw === undefined
        ? 1
        : alphaRaw.endsWith('%')
          ? parseFloat(alphaRaw) / 100
          : parseFloat(alphaRaw)
    return Option.some(
      fn === 'hsl' || fn === 'hsla'
        ? hslToRgb({ h: hue, s: second, l: third, a })
        : hsvToRgb({ h: hue, s: second, v: third, a }),
    )
  }
  return Option.none()
}

const round = (value: number, places = 2): number => {
  const factor = 10 ** places
  return Math.round(value * factor) / factor
}

export const colorToString = (color: RgbColor, format: ColorFormat): string => {
  switch (format) {
    case 'hex':
      return color.a < 1
        ? rgbToHex(color, { withAlpha: true })
        : rgbToHex(color)
    case 'rgb': {
      const channels = `${clampByte(color.r)}, ${clampByte(color.g)}, ${clampByte(color.b)}`
      return color.a < 1
        ? `rgba(${channels}, ${round(color.a)})`
        : `rgb(${channels})`
    }
    case 'hsl': {
      const hsl = rgbToHsl(color)
      const body = `${round(hsl.h, 0)}, ${round(hsl.s, 0)}%, ${round(hsl.l, 0)}%`
      return hsl.a < 1 ? `hsla(${body}, ${round(hsl.a)})` : `hsl(${body})`
    }
    case 'hsb': {
      const hsv = rgbToHsv(color)
      const body = `${round(hsv.h, 0)}, ${round(hsv.s, 0)}%, ${round(hsv.v, 0)}%`
      return hsv.a < 1 ? `hsba(${body}, ${round(hsv.a)})` : `hsb(${body})`
    }
  }
}

// ---------------------------------------------------------------------------
// Model
// ---------------------------------------------------------------------------

const HsvSchema = S.Struct({
  h: S.Number,
  s: S.Number,
  v: S.Number,
  a: S.Number,
})

export const DragChannel = S.Literals(['area', 'hue', 'alpha'])
export type DragChannel = typeof DragChannel.Type

export const Model = S.Struct({
  id: S.String,
  color: HsvSchema,
  format: S.Literals(['hex', 'rgb', 'hsl', 'hsb']),
  withoutAlpha: S.Boolean,
  disabled: S.Boolean,
  draft: S.String,
  drag: S.Union([DragChannel, S.Literal('idle')]),
  popover: Popover.Model,
  area: Area.Model,
  colorPreview: S.optional(Preview.Model),
})
export type Model = typeof Model.Type

export const Message = defineMessageUnion({
  GotAreaMessage: { message: Area.Message },
  GotPopoverMessage: { message: Popover.Message },
  PressedChannel: { channel: DragChannel, x: S.Number, y: S.Number },
  MovedDragPointer: {
    x: S.Number,
    y: S.Number,
    channel: S.optionalKey(DragChannel),
  },
  ReleasedDragPointer: { channel: S.optionalKey(DragChannel) },
  NudgedChannel: { channel: DragChannel, x: S.Number, y: S.Number },
  ChangedFormat: { format: S.Literals(['hex', 'rgb', 'hsl', 'hsb']) },
  ChangedInput: { text: S.String },
  PreviewedColor: { value: S.String },
  ClearedColorPreview: { value: S.optional(S.String) },
  ChoseColorPreset: { value: S.String },
  CommittedInput: {},
  PressedEyeDropper: {},
  CompletedEyeDropperPick: { hex: S.Union([S.String, S.Null]) },
})
export type Message = typeof Message.Type

export const OutMessage = defineMessageUnion({
  ChangedValue: { value: S.String, format: S.String },
})
export type OutMessage = typeof OutMessage.Type

const PickEyeDropperColor = Command.define('PickColorPickerEyeDropperColor', {
  messages: [Message.CompletedEyeDropperPick],
  execute: Effect.promise(async (): Promise<string | null> => {
    const ctor = window.EyeDropper
    if (ctor === undefined) return null
    try {
      const result = await new ctor().open()
      return result.sRGBHex
    } catch {
      return null
    }
  }).pipe(Effect.map(hex => Message.CompletedEyeDropperPick({ hex }))),
})

const DEFAULT_COLOR: HsvColor = { h: 0, s: 0, v: 0, a: 1 }

export const init = (
  config: Readonly<{
    id: string
    value?: string
    format?: ColorFormat
    withoutAlpha?: boolean
    disabled?: boolean
  }>,
): Model => {
  const parsed =
    config.value === undefined
      ? Option.none<RgbColor>()
      : parseColorString(config.value)
  const color = Option.match(parsed, {
    onNone: () => DEFAULT_COLOR,
    onSome: rgbToHsv,
  })
  const format = config.format ?? 'hex'
  return {
    id: config.id,
    color,
    format,
    withoutAlpha: config.withoutAlpha ?? false,
    disabled: config.disabled ?? false,
    draft: colorToString(hsvToRgb(color), format),
    drag: 'idle',
    area: Area.reflect(Area.init(), { x: color.s, y: color.v }),
    popover: Popover.init({ id: `${config.id}-popover`, isAnimated: true }),
  }
}

/** Parent-driven controlled-value sync: reparse + keep the draft fresh. */
export const reflectValue = (model: Model, value: string): Model =>
  Option.match(parseColorString(value), {
    onNone: () => model,
    onSome: rgb => {
      const color = rgbToHsv(rgb)
      return {
        ...model,
        color,
        area: Area.reflect(model.area, { x: color.s, y: color.v }),
        draft: colorToString(rgb, model.format),
      }
    },
  })

export const rgb = (model: Model): RgbColor => hsvToRgb(model.color)
export const hex = (model: Model): string => rgbToHex(hsvToRgb(model.color))
export const previewHex = (model: Model): string =>
  Preview.value(model.colorPreview ?? Preview.init(), hex(model))

export type ColorPreset = Readonly<{ label: string; value: string }>

const presetSelector = 'button[data-color-preset]'

const ObserveColorPresets = Mount.defineStream('ObserveColorPresets', {
  messages: [
    Message.PreviewedColor,
    Message.ClearedColorPreview,
    Message.ChoseColorPreset,
  ],
  execute: ({ element }) =>
    !(element instanceof HTMLElement)
      ? Stream.empty
      : Drag.observeDrag<
          Extract<
            Message,
            {
              _tag:
                | 'PreviewedColor'
                | 'ClearedColorPreview'
                | 'ChoseColorPreset'
            }
          >
        >(element, (down, send) => {
          if (!(down.target instanceof Element)) return
          const button = down.target.closest<HTMLButtonElement>(presetSelector)
          if (button == null || button.disabled) return
          const at = (x: number, y: number): string | undefined => {
            const control = element.ownerDocument
              .elementFromPoint(x, y)
              ?.closest<HTMLButtonElement>(presetSelector)
            return control == null ||
              control.disabled ||
              !element.contains(control)
              ? undefined
              : control.dataset['colorPreset']
          }
          let active = false
          let last: string | undefined
          return {
            captureElement: button,
            threshold: Drag.dragThreshold,
            cancelOnEscape: true,
            onStart: () => {
              active = true
            },
            onMove: ({ x, y }) => {
              const value = at(x, y)
              if (last === value) return
              last = value
              send(
                value === undefined
                  ? Message.ClearedColorPreview({})
                  : Message.PreviewedColor({ value }),
              )
            },
            onEnd: (event, cancelled) => {
              if (!active) return
              const value = cancelled
                ? undefined
                : at(event.clientX, event.clientY)
              send(
                value === undefined
                  ? Message.ClearedColorPreview({})
                  : Message.ChoseColorPreset({ value }),
              )
            },
          }
        }),
})

export const colorPresetMount = <Msg>(send: (message: Message) => Msg) =>
  Mount.mapMessage(ObserveColorPresets(), send)

export const colorPresetAttributes = <Msg>(
  model: Model,
  preset: ColorPreset,
  send: (message: Message) => Msg,
  h: HtmlBuilder<Msg>,
) => [
  h.Type('button'),
  h.Key(preset.value),
  h.DataAttribute('color-preset', preset.value),
  h.Style({ touchAction: 'none' }),
  h.AriaLabel(preset.label),
  h.Disabled(model.disabled),
  h.OnFocus(send(Message.PreviewedColor({ value: preset.value }))),
  h.OnMouseEnter(send(Message.PreviewedColor({ value: preset.value }))),
  h.OnBlur(send(Message.ClearedColorPreview({ value: preset.value }))),
  h.OnMouseLeave(send(Message.ClearedColorPreview({ value: preset.value }))),
  h.OnClick(send(Message.ChoseColorPreset({ value: preset.value }))),
  h.OnKeyDownPreventDefault(key =>
    key === 'Escape' && model.colorPreview?.key != null
      ? Option.some(send(Message.ClearedColorPreview({})))
      : Option.none(),
  ),
]

const presetColor = (model: Model, value: string): Option.Option<RgbColor> =>
  model.disabled
    ? Option.none()
    : Option.map(parseColorString(value), color =>
        model.withoutAlpha ? { ...color, a: 1 } : color,
      )

/** The committed value rendered in `colorToString`'s active format. */
export const formattedValue = (model: Model): string =>
  colorToString(hsvToRgb(model.color), model.format)

/** Pure hue for the area's background gradient (`hsl(h, 100%, 50%)`). */
export const pureHue = (model: Model): string =>
  `hsl(${String(Math.round(model.color.h))}, 100%, 50%)`

type UpdateReturn = Update.ReturnWithOutMessage<Model, Message, OutMessage>

export const areaOptions: Area.Options = {
  x: { min: 0, max: 100, step: 1, label: 'saturation' },
  y: { min: 0, max: 100, step: 1, label: 'value' },
}

export const areaThumbAttrs = (model: Model) =>
  Area.thumbAttrs(model.area, { ...areaOptions, disabled: model.disabled })
export const areaThumbStyle = (model: Model) =>
  Area.thumbStyle(model.area, areaOptions)
export const areaKeyMessage = (
  key: string,
  modifiers: Parameters<typeof Area.keyMessage>[1],
) =>
  Option.map(Area.keyMessage(key, modifiers), message =>
    Message.GotAreaMessage({ message }),
  )

const updateArea = (model: Model, message: Area.Message): UpdateReturn => {
  const next = Area.update(
    Area.reflect(model.area, { x: model.color.s, y: model.color.v }),
    message,
    { ...areaOptions, disabled: model.disabled },
  )
  const updated = {
    ...model,
    area: next.model,
    drag: Option.isSome(next.model.pressReason)
      ? ('area' as const)
      : model.drag === 'area'
        ? ('idle' as const)
        : model.drag,
  }
  return next.outMessage === undefined
    ? { model: updated }
    : changedValue(updated, {
        ...model.color,
        s: next.model.value.x,
        v: next.model.value.y,
      })
}

const changedValue = (model: Model, color: HsvColor): UpdateReturn => ({
  model: {
    ...model,
    colorPreview: Preview.init(),
    color,
    area: Area.reflect(model.area, { x: color.s, y: color.v }),
    draft: colorToString(hsvToRgb(color), model.format),
  },
  outMessage: OutMessage.ChangedValue({
    value: colorToString(hsvToRgb(color), model.format),
    format: model.format,
  }),
})

const applyFraction = (
  model: Model,
  channel: DragChannel,
  x: number,
  y: number,
): HsvColor => {
  const c = model.color
  switch (channel) {
    case 'area':
      return {
        ...c,
        s: clamp(x, 0, 1) * 100,
        v: (1 - clamp(y, 0, 1)) * 100,
      }
    case 'hue':
      return { ...c, h: clamp(x, 0, 1) * 360 }
    case 'alpha':
      return { ...c, a: clamp(x, 0, 1) }
  }
}

const nudge = (
  color: HsvColor,
  channel: DragChannel,
  x: number,
  y: number,
): HsvColor => {
  switch (channel) {
    case 'area':
      return {
        ...color,
        s: clamp(color.s + x, 0, 100),
        v: clamp(color.v + y, 0, 100),
      }
    case 'hue':
      return { ...color, h: (((color.h + x) % 360) + 360) % 360 }
    case 'alpha':
      return { ...color, a: clampFraction(color.a + x) }
  }
}

const liftPopover = (model: Model, message: Popover.Message): UpdateReturn => {
  const next = Popover.update(model.popover, message)
  return {
    model: {
      ...model,
      popover: next.model,
      drag: model.popover.isOpen && !next.model.isOpen ? 'idle' : model.drag,
      area:
        model.popover.isOpen && !next.model.isOpen
          ? { ...model.area, pressReason: Option.none() }
          : model.area,
    },
    ...(next.commands === undefined
      ? {}
      : {
          commands: Command.mapMessages(next.commands, inner =>
            Message.GotPopoverMessage({ message: inner }),
          ),
        }),
  }
}

export const update = (model: Model, message: Message): UpdateReturn =>
  M.value(message).pipe(
    M.withReturnType<UpdateReturn>(),
    M.tagsExhaustive({
      PreviewedColor: ({ value }) =>
        Option.match(presetColor(model, value), {
          onNone: () => ({ model }),
          onSome: color => ({
            model: {
              ...model,
              colorPreview: Preview.show(
                model.colorPreview ?? Preview.init(),
                rgbToHex(color),
                hex(model),
              ),
            },
          }),
        }),
      ClearedColorPreview: ({ value }) => {
        const preview = model.colorPreview
        if (preview?.key == null) return { model }
        const key =
          value === undefined
            ? Option.some(preview.key)
            : Option.map(presetColor(model, value), rgbToHex)
        if (Option.isNone(key)) return { model }
        const next = Preview.clear(preview, key.value)
        return {
          model: next === preview ? model : { ...model, colorPreview: next },
        }
      },
      ChoseColorPreset: ({ value }) =>
        Option.match(presetColor(model, value), {
          onNone: () => ({ model }),
          onSome: color => changedValue(model, rgbToHsv(color)),
        }),
      GotAreaMessage: ({ message }) => updateArea(model, message),
      GotPopoverMessage: ({ message }) =>
        model.disabled ? { model } : liftPopover(model, message),
      PressedChannel: ({ channel, x, y }) =>
        model.disabled
          ? { model }
          : changedValue(
              { ...model, drag: channel },
              applyFraction(model, channel, x, y),
            ),
      MovedDragPointer: ({ x, y, channel }) =>
        model.drag === 'idle' ||
        model.disabled ||
        (channel !== undefined && model.drag !== channel)
          ? { model }
          : changedValue(model, applyFraction(model, model.drag, x, y)),
      ReleasedDragPointer: ({ channel }) => {
        if (
          model.drag === 'idle' ||
          (channel !== undefined && model.drag !== channel)
        )
          return { model }
        return {
          model: { ...model, drag: 'idle' },
          outMessage: OutMessage.ChangedValue({
            value: colorToString(hsvToRgb(model.color), model.format),
            format: model.format,
          }),
        }
      },
      NudgedChannel: ({ channel, x, y }) =>
        model.disabled
          ? { model }
          : changedValue(model, nudge(model.color, channel, x, y)),
      ChangedFormat: ({ format }) => ({
        model: {
          ...model,
          format,
          draft: colorToString(hsvToRgb(model.color), format),
        },
      }),
      ChangedInput: ({ text }) => {
        const parsed = parseColorString(text)
        return Option.match(parsed, {
          onNone: () => ({ model: { ...model, draft: text } }),
          /* Keep the typed text as the draft — rewriting it to the
             formatted value mid-typing would corrupt longer input. */
          onSome: rgbColor => {
            const next = changedValue(model, rgbToHsv(rgbColor))
            return { ...next, model: { ...next.model, draft: text } }
          },
        })
      },
      CommittedInput: () => ({
        model: {
          ...model,
          draft: colorToString(hsvToRgb(model.color), model.format),
        },
      }),
      PressedEyeDropper: () =>
        model.disabled
          ? { model }
          : { model, commands: [PickEyeDropperColor()] },
      CompletedEyeDropperPick: ({ hex }) =>
        hex === null
          ? { model }
          : Option.match(parseColorString(hex), {
              onNone: () => ({ model }),
              onSome: rgbColor => changedValue(model, rgbToHsv(rgbColor)),
            }),
    }),
  )

// ---------------------------------------------------------------------------
// Pointer binding
// ---------------------------------------------------------------------------

/** DOM id the skin marks each channel track with: `<id>-<channel>`. */
export const channelElementId = (id: string, channel: DragChannel): string =>
  `${id}-${channel}`

const pointerFractions = (
  element: Element,
  { clientX, clientY }: PointerEvent,
): Drag.Point => {
  const rect = element.getBoundingClientRect()
  return {
    x: rect.width ? clampFraction((clientX - rect.left) / rect.width) : 0,
    y: rect.height ? clampFraction((clientY - rect.top) / rect.height) : 0,
  }
}

type ChannelMessage = Extract<
  Message,
  { _tag: 'PressedChannel' | 'MovedDragPointer' | 'ReleasedDragPointer' }
>

const ObserveChannel = Mount.defineStream('ObserveColorPickerChannel', {
  args: { channel: DragChannel },
  messages: [
    Message.PressedChannel,
    Message.MovedDragPointer,
    Message.ReleasedDragPointer,
  ],
  execute: ({ channel, element }) =>
    !(element instanceof HTMLElement)
      ? Stream.empty
      : Drag.observeDrag<ChannelMessage>(element, (down, send) => {
          if (element.getAttribute('aria-disabled') === 'true') return
          send(
            Message.PressedChannel({
              channel,
              ...pointerFractions(element, down),
            }),
          )
          return {
            onMove: ({ event }) =>
              send(
                Message.MovedDragPointer({
                  channel,
                  ...pointerFractions(element, event),
                }),
              ),
            onEnd: (event, canceled) => {
              if (!canceled)
                send(
                  Message.MovedDragPointer({
                    channel,
                    ...pointerFractions(element, event),
                  }),
                )
              send(Message.ReleasedDragPointer({ channel }))
            },
          }
        }),
})

export const channelMount = <Msg>(
  channel: DragChannel,
  toParentMessage: (message: Message) => Msg,
) =>
  channel === 'area'
    ? Mount.mapMessage(Area.Pointer({}), message =>
        toParentMessage(Message.GotAreaMessage({ message })),
      )
    : Mount.mapMessage(ObserveChannel({ channel }), toParentMessage)

/** @deprecated Channel mounts now track drags without parent subscriptions. */
export const subscriptions = <ParentModel, Msg>(
  _config: Readonly<{
    id: string
    toChildModel: (model: ParentModel) => Model
    toParentMessage: (message: Message) => Msg
  }>,
): Subscriptions<ParentModel, Msg> => ({})

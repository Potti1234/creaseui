import { Option } from 'effect'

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
  const raw = match?.[1]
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
  const [, red, redPercent, green, greenPercent, blue, bluePercent, alphaRaw] =
    match
  if (
    red === undefined ||
    redPercent === undefined ||
    green === undefined ||
    greenPercent === undefined ||
    blue === undefined ||
    bluePercent === undefined
  )
    return Option.none()
  const channel = (raw: string, percent: string, scale: number) =>
    percent === '%' ? (parseFloat(raw) / 100) * scale : parseFloat(raw)
  const a =
    alphaRaw === undefined
      ? 1
      : alphaRaw.endsWith('%')
        ? parseFloat(alphaRaw) / 100
        : parseFloat(alphaRaw)
  return Option.some([
    channel(red, redPercent, 255),
    channel(green, greenPercent, 255),
    channel(blue, bluePercent, 255),
    clampFraction(a),
  ])
}

/** Parses `#hex`, `rgb()/rgba()`, `hsl()/hsla()`, `hsb()/hsba()` into rgb. */
export const parseColorString = (value: string): Option.Option<RgbColor> => {
  const trimmed = value.trim()
  const asHex = hexToRgb(trimmed)
  if (Option.isSome(asHex)) return asHex

  const [, fn, body] = trimmed.match(/^([a-z]+)\((.*)\)$/u) ?? []
  if (fn === undefined || body === undefined) return Option.none()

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
    const [, hueRaw, , secondRaw, thirdRaw, alphaRaw] = parsed ?? []
    if (
      hueRaw === undefined ||
      secondRaw === undefined ||
      thirdRaw === undefined
    )
      return Option.none()
    const hue = parseFloat(hueRaw)
    const second = parseFloat(secondRaw)
    const third = parseFloat(thirdRaw)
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

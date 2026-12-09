import { Command, UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import {
  FileDrop,
  FileDropEvents,
  FileDropProps,
  FileDropRejectReason,
} from 'effect/ui/kit'
import { Effect, Schema } from 'effect'

const FileArray = Schema.Array(
  Schema.declare(
    (value): value is File =>
      typeof File === 'function' && value instanceof File,
  ),
)
const Result = { files: FileArray, errors: Schema.Array(Schema.String) }
const Message = Schema.Union([
  FileDropEvents,
  UiSchema.TaggedEnum({ CopiedToForm: Result }),
])
const Events = UiSchema.TaggedEnum({
  Accepted: Result,
  Rejected: { files: FileArray, reason: FileDropRejectReason },
})

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** A file over the size limit: its name, the limit in bytes and the limit as `formatFileSize` writes it. */
export type FileTooLargeArgs = {
  readonly name: string
  readonly maxSize: number
  readonly limit: string
}
/** The texts of the errors that `maxSize` and `maxFiles` report. */
export type FileLimitTexts = {
  /** Error for a file over `maxSize`; `"{name}" exceeds the {limit} size limit` by default. */
  readonly tooLargeText?: ((args: FileTooLargeArgs) => string) | undefined
  /** Error for more files than `maxFiles`; `You can upload up to {count} files` by default. */
  readonly tooManyText?:
    | ((args: { readonly count: number }) => string)
    | undefined
}
/** The English errors of the file limits. */
export const defaultFileLimitTexts = {
  tooLargeText: ({ name, limit }: FileTooLargeArgs) =>
    `"${name}" exceeds the ${limit} size limit`,
  tooManyText: ({ count }: { readonly count: number }) =>
    `You can upload up to ${count} files`,
}

export const limitSelectedFiles = (
  files: readonly File[],
  {
    maxSize,
    maxFiles,
    tooLargeText = defaultFileLimitTexts.tooLargeText,
    tooManyText = defaultFileLimitTexts.tooManyText,
  }: {
    readonly maxSize?: number | undefined
    readonly maxFiles?: number | undefined
  } & FileLimitTexts,
) => {
  const errors: string[] = []
  const accepted = files.filter(file => {
    if (maxSize === undefined || file.size <= maxSize) return true
    errors.push(
      tooLargeText({
        name: file.name,
        maxSize,
        limit: formatFileSize(maxSize),
      }),
    )
    return false
  })
  const capacity =
    maxFiles === undefined ? accepted.length : Math.max(0, Math.trunc(maxFiles))
  if (accepted.length > capacity) errors.push(tooManyText({ count: capacity }))
  return { files: accepted.slice(0, capacity), errors }
}
const text = <Args>() =>
  Schema.declare(
    (value: unknown): value is (args: Args) => string =>
      typeof value === 'function',
  )

const Copy = Command.make(
  'CopyCreaseFilesToNativeForm',
  { args: { id: Schema.String, ...Result }, mode: 'switch' },
  ({ id, files, errors }) =>
    Effect.sync(() => {
      const input = document.getElementById(id)
      if (!(input instanceof HTMLInputElement) || input.disabled)
        return { _tag: 'CopiedToForm' as const, files, errors }
      const transfer = new DataTransfer()
      for (const file of files) transfer.items.add(file)
      input.files = transfer.files
      return { _tag: 'CopiedToForm' as const, files, errors }
    }),
)

/** Keeps browser File objects out of the model and synchronizes the native multipart input before emitting. */
export const FileInputFormBehavior = Html.component({
  name: 'CreaseFileInputForm',
  props: Schema.Struct({
    ...FileDropProps.fields,
    inputId: Schema.optional(Schema.String),
    maxSize: Schema.optional(Schema.Number),
    maxFiles: Schema.optional(Schema.Number),
    /** Error for a file over `maxSize`. */
    tooLargeText: Schema.optional(text<FileTooLargeArgs>()),
    /** Error for more files than `maxFiles`. */
    tooManyText: Schema.optional(text<{ readonly count: number }>()),
  }),
  model: Schema.Null,
  message: Message,
  events: Events,
}).make({
  init: () => null,
  update: {
    Picked: ($, { files }) => {
      const result = limitSelectedFiles(files, $.props)
      if ($.props.inputId === undefined) return $.emit(Events.Accepted(result))
      return $.run(Copy.make({ id: $.props.inputId, ...result }))
    },
    Rejected: ($, event) => $.emit(event),
    CopiedToForm: ($, { files, errors }) =>
      $.emit(Events.Accepted({ files, errors })),
  },
  parts: p => {
    const {
      inputId: _inputId,
      maxSize: _maxSize,
      maxFiles: _maxFiles,
      tooLargeText: _tooLargeText,
      tooManyText: _tooManyText,
      ...props
    } = p.props
    return p.child(FileDrop, {
      props,
      onEmit: { Picked: event => event, Rejected: event => event },
      parts: drop => drop,
    })
  },
})

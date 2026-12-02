/** The properties of `props` whose value is not `undefined`. */
export type DefinedProps<T> = {
  [K in keyof T]?: Exclude<T[K], undefined>
}

/**
 * Keeps only the properties that have a value, so an optional option is
 * left out instead of being set to `undefined`, as
 * `exactOptionalPropertyTypes` and attribute builders (which remove an
 * attribute set to `undefined`) need: `{ id, ...definedProps({ label }) }`.
 */
export const definedProps = <T extends object>(props: T): DefinedProps<T> => {
  const present: DefinedProps<T> = {}
  for (const key of Object.keys(props))
    if (Object.hasOwn(props, key)) {
      // SAFETY: `key` comes from `Object.keys(props)`, so it is a key of T.
      const name = key as keyof T
      const value = props[name]
      // SAFETY: `undefined` was just excluded, which is all DefinedProps
      // removes from T[K].
      if (value !== undefined)
        present[name] = value as Exclude<T[keyof T], undefined>
    }
  return present
}

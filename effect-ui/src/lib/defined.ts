/** The properties of `props` whose value is not `undefined`. */
export type DefinedProps<T> = {
  [K in keyof T]?: Exclude<T[K], undefined>
}

const isDefined = <V>(value: V): value is Exclude<V, undefined> =>
  value !== undefined

/**
 * Keeps only the properties that have a value, so an optional option is
 * left out instead of being set to `undefined`, as
 * `exactOptionalPropertyTypes` and attribute builders (which remove an
 * attribute set to `undefined`) need: `{ id, ...definedProps({ label }) }`.
 */
export const definedProps = <T extends object>(props: T): DefinedProps<T> => {
  const present: DefinedProps<T> = {}
  // `for…in` types the key as a key of T, unlike `Object.keys` (`string`).
  for (const key in props)
    if (Object.hasOwn(props, key)) {
      const value = props[key]
      if (isDefined(value)) present[key] = value
    }
  return present
}

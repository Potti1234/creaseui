# Typeahead

Typeahead is the pure label-prefix search behavior from ui-sdk.dev. Embed
`Typeahead.Model` in the parent Schema and start it with `init()`: `query` and
`lastKey` are empty strings, `isStepping` is false, and `version` is zero.
TreeList and [Listbox](listbox.md) keep this Model; [Anchored Listbox](anchored-listbox.md)
also uses the search helper for non-editable options.

Call `search(model, { key, labels, currentIndex, timeoutMs?, isDisabled? })`
in update against the latest Model, not a rendered snapshot. Pass ordered
string labels and the current zero-based index, or -1 when nothing is focused.
The result contains `model`, `commands`, and `maybeIndex: Option<number>`;
the parent owns focus and applies the matching index. Single-character queries
start at `currentIndex + 1`; longer prefixes start at `Math.max(currentIndex, 0)`.
Search wraps and skips indexes where `isDisabled(index)` returns true.
Repeated characters prefer a full prefix (`ll` finds Llama); only when that
prefix misses does stepping cycle on the single character and store that
character as the query, so subsequent distinct characters can refine it.

`normalize(text)` uses NFD, strips nonspacing marks, lowercases with
`toLocaleLowerCase()`, and trims. Labels and keys fold accents and case;
standalone punctuation and spacing vowel signs remain. `isTypeaheadKey(key,
modifiers)` accepts a one-character key without `ctrlKey`, `metaKey`, or
`altKey`. `isActive(model)` means the query is nonempty. Space continues an
active query; a leading Space, non-single-character key, or key folding to
empty leaves the Model unchanged with no match or Commands. Empty collections
and unmatched queries return None but still advance valid query state.

Each accepted key increments `version` and returns
`WaitBeforeResettingTypeahead({ version, timeoutMs })`. It waits with an Effect
and emits `Message.ElapsedTimeout({ version })`; `timeoutMs` defaults to
`DEFAULT_TIMEOUT_MS` (500). Route this child Message back through `update`.
Only a matching version clears the query, last key, and stepping flag; the
version is preserved, and stale timeouts leave the Model unchanged.

Like TreeList, send the typed key and visible candidate facts from the view.
Resolve the match and map Commands in the parent update. With `Typeahead`,
Effect's `Option`, and Foldkit's `Command` imported, its search branch can use:

```ts
const next = Typeahead.search(model.typeahead, {
  key: message.key,
  labels: message.candidates.map(item => item.label),
  currentIndex: message.candidates.findIndex(
    item => item.id === Option.getOrUndefined(model.focusedId),
  ),
  isDisabled: index => message.candidates[index]?.isDisabled === true,
})
const matchedId = Option.flatMap(next.maybeIndex, index =>
  Option.fromUndefinedOr(message.candidates[index]?.id),
)
return {
  model: {
    ...model,
    typeahead: next.model,
    focusedId: Option.orElse(matchedId, () => model.focusedId),
  },
  commands: Command.mapMessages(next.commands, child =>
    Message.GotTypeaheadMessage({ message: child }),
  ),
}
```

Define the parent's `GotTypeaheadMessage` with `message: Typeahead.Message`
and delegate it to `Typeahead.update(model.typeahead, message.message)`, storing
the returned child Model. Keep any DOM focus Commands alongside the mapped
search Commands. Decide whether Space activates or continues the query in
update too, using the current `isActive(model.typeahead)` value.

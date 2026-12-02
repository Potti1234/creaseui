# Behaviors

Behaviors are headless Foldkit Submodels or pure helpers.
State lives in a Schema Model, never in a mutable store or the DOM.
Messages describe facts; update returns the next Model and Commands.
DOM effects belong in Commands; DOM lifecycle resources belong in Mounts.
Views emit attribute bundles and leave roles and ARIA to components.
Components compose behaviors and own selection policy, semantics, and styling.
Bind key unions once with `create<Key>()`; pass item collections as view inputs.
Keep navigation helpers pure and test them independently of rendered views.
RovingFocus establishes this convention for subsequent behavior modules.
Typeahead follows this convention with a version-guarded timeout and pure label search.

Each behavior documents its usage in a Markdown file named after its module,
such as [`move.md`](move.md) for `move.ts`. Add a new behavior's guide as its
own file rather than a section here, so behavior changes never edit a shared
file.

## UI SDK kernel and adapter APIs

UI SDK beta.13 builds custom components around a mutable per-instance store
and framework adapters. CreaseUI does not port those API names as mutable
shims. Port the behavior contract into Foldkit's Model, Message, update,
Command, Mount, and view pipeline instead.

| UI SDK beta.13 API | Actual Foldkit equivalent                                                                                                                                                                                                                                                                | Reason                                                                                                                                                                                                                 |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `definePrimitive`  | A behavior module exports a Schema Model, Message union, `init`, `update`, and a typed `defineView` bundle, with effects in Commands and Mounts: [`roving-focus.ts`](./roving-focus.ts#L9-L72) and [`create`](./roving-focus.ts#L198-L240).                                              | `definePrimitive` couples state, an imperative API, slots, and a mutable store. Foldkit already separates those concerns through unidirectional update and parent-controlled composition.                              |
| `css`              | Use typed `h.Style` attributes for behavior-owned geometry, as in [`position.ts`](./position.ts#L176-L181) and [`dialog.ts`](./dialog.ts#L250-L260); use a scoped Mount for direct layout writes, as in [`bindAnchor`](./position.ts#L66-L153).                                          | Foldkit serializes object styles itself. A string-building adapter adds no behavior, and appearance still belongs to the renderer rather than the behavior.                                                            |
| `live`             | Put high-frequency DOM writes in an explicit Command or Mount with cleanup: [`bindAnchor`](./position.ts#L66-L153) behind [`mount`](./position.ts#L155-L173), or [`ApplyScroll`](./virtualizer.ts#L393-L419).                                                                            | `live` is a mutation channel that bypasses rendering. Foldkit keeps normal state attributes in the view and makes imperative DOM effects explicit, scoped, and reversible.                                             |
| `direct`           | Emit render-owned attributes from `defineView`; keyed elements preserve identity, as in the anchored listbox [items](./anchored-listbox.ts#L641-L676) and [panel](./anchored-listbox.ts#L738-L790). If an element needs imperative correction, its owning Mount performs and reverts it. | `direct` exists because another framework owns the element between renders. Foldkit is the renderer and owner, so a second attribute writer can fight the next render.                                                 |
| `selects`          | Use Foldkit's [`createLazy` and `createKeyedLazy`](https://github.com/foldkit/foldkit/blob/foldkit%400.164.0/packages/foldkit/src/html/lazy.ts#L126-L167) memoized views, with stable keyed positions such as [`h.keyed` items](./anchored-listbox.ts#L641-L676).                        | `selects` narrows notifications from a mutable store to adapter parts. Foldkit has no such store listener graph; view memoization is the render-performance equivalent and does not change state ownership.            |
| `openAttrs`        | Emit explicit conditional data attributes from the Model: logical openness in [`disclosure.ts`](../disclosure.ts#L124-L146) and transition phases such as `data-closed` in [`dialog.ts`](./dialog.ts#L216-L222).                                                                         | `openAttrs` encodes open as the exact opposite of closed. Foldkit transition state uses `data-closed` as an animation phase, so the upstream boolean helper would encode the wrong contract.                           |
| `checkedAttrs`     | Emit the checked hook the component contract needs from typed state, as in [`checkbox.ts`](../checkbox.ts#L45-L52) and [`switch.ts`](../switch.ts#L57-L63).                                                                                                                              | This is naming sugar rather than behavior. Foldkit views already know whether their state is boolean or tri-state, so no adapter API is needed to produce the attributes.                                              |
| `createController` | Use a behavior-specific request and reply bridge such as [`popup-controller.ts`](./popup-controller.ts#L31-L112), whose [guide](./popup-controller.md) routes requests through an inbound Port and replies from Commands.                                                                | A generic controller calls a mutable API from outside the component. Foldkit external input enters update as a Message or Port, and asynchronous outcomes return as typed effects rather than imperative method calls. |

These rows are adapter-boundary decisions, not missing behavior. When porting
a UI SDK behavior, reproduce its interaction contract in this pipeline; do not
add a mutable adapter façade merely because upstream exports a matching name.

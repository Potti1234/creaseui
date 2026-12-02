---
'@creaseui/lint': patch
---

Stop reporting a native builder that is passed directly as the `element` of a registered component rendering the same element, such as `Input(h, { element: h.input.attrs({ type: 'email' }) })`. `no-raw-controls` and `no-raw-composition` still report the builder when it is rendered on its own or handed to a component with a different contract.

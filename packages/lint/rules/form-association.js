import { docsUrl } from '../lib/strict/context.js'
import { createFileAnalysis } from '../lib/strict/resolver.js'

/* Static half of review R11, narrowed by review F7: a footer submit's
   literal form: reference is an error only inside a closed composition. That
   is one module-level function whose Forms are all the imported Crease Form
   with literal ids, and which calls nothing that could render another Form
   (imported helpers, callbacks, other local functions, methods of local
   objects or parameters) — only its element builder and the Form's own
   component family. Everything else —
   cross-module, computed ids, forms owned elsewhere — is left to the
   form-association runtime audit. */

/* Crease's installed Form and Button: the `form`/`button` export of a
   renderer's component module (`@/ui/form`, `@ui/stylex/form`,
   `src/pleat/button`). Any other module, whatever its file or export is
   called (`./externalForm`), is an ordinary helper that may render a Form. */
const CREASE_MODULE =
  /(?:^|\/)@?(?:ui|stylex|pleat)\/(form|button)(?:\.[cm]?[jt]s)?$/u
const EFFECT_MODULE =
  /(?:^|\/)effect\/(?:ui|stylex|pleat)(?:\/(form|button))?(?:\.[cm]?[jt]s)?$/u
const creaseComponent = (source, name) => {
  if (CREASE_MODULE.exec(source)?.[1] === name) return { name, source }
  const effect = EFFECT_MODULE.exec(source)
  if (effect === null || (name !== 'Button' && name !== 'Form')) return null
  const kind = name.toLowerCase()
  return effect[1] === undefined || effect[1] === kind
    ? { effect: true, name: kind, source }
    : null
}

const propertyValue = (object, name) =>
  object.properties.find(
    property =>
      property.type === 'Property' &&
      !property.computed &&
      ((property.key.type === 'Identifier' && property.key.name === name) ||
        (property.key.type === 'Literal' && property.key.value === name)),
  )?.value

const stringOf = node =>
  node?.type === 'Literal' && typeof node.value === 'string'
    ? node.value
    : node?.type === 'TemplateLiteral' && node.expressions.length === 0
      ? node.quasis[0].value.cooked
      : null

const FUNCTIONS = new Set([
  'ArrowFunctionExpression',
  'FunctionDeclaration',
  'FunctionExpression',
])

/** The module-level function a node belongs to, or null at top level. */
const compositionOf = node => {
  let outermost = null
  for (let current = node.parent; current; current = current.parent)
    if (FUNCTIONS.has(current.type)) outermost = current
  return outermost
}

export const formAssociation = {
  meta: {
    type: 'problem',
    docs: {
      description:
        "Require a footer submit's literal form: reference to name a Form id its own closed composition renders.",
      url: docsUrl('form-association'),
    },
    schema: [],
    messages: {
      unknownForm:
        "button() submits form '{{id}}', but the Forms this view renders have ids {{ids}}. Give the Form id '{{id}}' or fix the reference; if that Form renders elsewhere, check it with the form-association audit.",
    },
  },
  create(context) {
    const analysis = createFileAnalysis(context)
    const sourceCode = context.sourceCode ?? context.getSourceCode()
    const compositions = new Map()
    const at = fn => {
      if (!compositions.has(fn))
        compositions.set(fn, { closed: true, forms: new Set(), references: [] })
      return compositions.get(fn)
    }
    const variableOf = identifier => {
      for (
        let scope = sourceCode.getScope(identifier);
        scope;
        scope = scope.upper
      ) {
        const variable = scope.set.get(identifier.name)
        if (variable) return variable
      }
      return null
    }
    const importOf = identifier => {
      const definition = variableOf(identifier)?.defs[0]
      if (definition?.type !== 'ImportBinding') return null
      const specifier = definition.node
      return {
        imported:
          specifier.type === 'ImportSpecifier'
            ? (specifier.imported.name ?? specifier.imported.value)
            : specifier.type === 'ImportNamespaceSpecifier'
              ? '*'
              : 'default',
        source: definition.parent.source.value,
      }
    }
    /* Component identity comes from the import, not the callee's spelling
       or a helper named after its file. */
    const componentOf = callee => {
      if (callee.type === 'Identifier') {
        const binding = importOf(callee)
        return binding === null
          ? null
          : creaseComponent(binding.source, binding.imported)
      }
      if (
        callee.type === 'MemberExpression' &&
        !callee.computed &&
        callee.object.type === 'Identifier' &&
        callee.property.type === 'Identifier'
      ) {
        const binding = importOf(callee.object)
        return binding?.imported === '*'
          ? creaseComponent(binding.source, callee.property.name)
          : null
      }
      return null
    }
    const formModules = new Set()
    const calls = []
    const fluentMethods = new Set([
      'attr',
      'attrs',
      'class',
      'children',
      'key',
      'on',
      'style',
    ])
    const fluent = node =>
      node?.type === 'CallExpression' &&
      node.callee.type === 'MemberExpression' &&
      !node.callee.computed &&
      fluentMethods.has(node.callee.property.name)
    const attribute = (node, key) => {
      if (!fluent(node)) return undefined
      const method = node.callee.property.name
      const [name, value] = node.arguments
      if (method === 'attr' && stringOf(name) === key) return value
      if (method === 'attrs' && name?.type === 'ObjectExpression') {
        const match = propertyValue(name, key)
        if (match !== undefined) return match
      }
      return attribute(node.callee.object, key)
    }
    const effectAttribute = (call, props, key) => {
      let outer = call
      while (
        outer.parent?.type === 'MemberExpression' &&
        outer.parent.object === outer &&
        fluent(outer.parent.parent)
      )
        outer = outer.parent.parent
      return (
        attribute(outer, key) ??
        (props?.type === 'ObjectExpression'
          ? attribute(propertyValue(props, 'element'), key)
          : undefined)
      )
    }
    const isEffectChain = node => {
      if (!fluent(node)) return false
      let base = node.callee.object
      while (fluent(base)) base = base.callee.object
      return (
        analysis.fluentElement(base) !== null ||
        (base.type === 'CallExpression' &&
          componentOf(base.callee)?.effect === true)
      )
    }
    return {
      CallExpression(node) {
        const component = componentOf(node.callee)
        if (component?.name === 'form')
          formModules.add(component.source.replace(/\/[^/]*$/u, ''))
        calls.push({ component, node })
      },
      'Program:exit'() {
        const sameFamily = source =>
          formModules.has(source.replace(/\/[^/]*$/u, ''))
        /* The element builder: whatever a Crease component call receives
           as its builder argument. */
        const builders = new Set()
        for (const { component, node } of calls) {
          const builder = node.arguments[component?.effect === true ? 0 : 1]
          if (component !== null && builder?.type === 'Identifier') {
            const variable = variableOf(builder)
            if (variable !== null) builders.add(variable)
          }
        }
        for (const { component, node } of calls) {
          const composition = at(compositionOf(node))
          const props = node.arguments[component?.effect === true ? 1 : 0]
          if (component?.name === 'form') {
            const id =
              component.effect === true
                ? stringOf(effectAttribute(node, props, 'id'))
                : props?.type === 'ObjectExpression'
                  ? stringOf(propertyValue(props, 'id'))
                  : null
            if (id === null) composition.closed = false
            else composition.forms.add(id)
            continue
          }
          if (component?.name === 'button') {
            const value =
              component.effect === true
                ? effectAttribute(node, props, 'form')
                : props?.type === 'ObjectExpression'
                  ? propertyValue(props, 'form')
                  : undefined
            const id = stringOf(value)
            if (id !== null) composition.references.push({ id, node: value })
            continue
          }
          if (component !== null || isEffectChain(node)) continue
          /* Calls that could render a Form this function cannot see: any
             call except the element builder the Crease components receive
             (`h.div(...)`) and other members of the Form's own component
             family. Local objects, parameters and nested members
             (`sections.external(h)`, `parts.body(h)`) may render one. */
          const callee = node.callee
          if (
            callee.type !== 'MemberExpression' ||
            callee.object.type !== 'Identifier'
          ) {
            composition.closed = false
            continue
          }
          const binding = importOf(callee.object)
          if (
            binding === null
              ? !builders.has(variableOf(callee.object))
              : !sameFamily(binding.source)
          )
            composition.closed = false
        }
        for (const composition of compositions.values()) {
          if (!composition.closed || composition.forms.size === 0) continue
          const ids = [...composition.forms].map(id => `'${id}'`).join(', ')
          for (const reference of composition.references)
            if (!composition.forms.has(reference.id))
              context.report({
                node: reference.node,
                messageId: 'unknownForm',
                data: { id: reference.id, ids },
              })
        }
      },
    }
  },
}

/* Lexical and type-checker resolution of Foldkit and Effect UI builders. */

import ts from 'typescript'

const TS_WRAPPERS = new Set([
  'TSAsExpression',
  'TSNonNullExpression',
  'TSSatisfiesExpression',
  'TSTypeAssertion',
  'ChainExpression',
])

export const unwrap = node => {
  while (node !== null && node !== undefined && TS_WRAPPERS.has(node.type))
    node = node.expression
  return node
}

export const isAssertion = node =>
  node?.type === 'TSAsExpression' || node?.type === 'TSTypeAssertion'

export const findVariable = (scope, name) => {
  for (let current = scope; current !== null; current = current.upper) {
    const variable = current.set.get(name)
    if (variable !== undefined) return variable
  }
  return null
}

const importSource = definition =>
  definition.type === 'ImportBinding'
    ? definition.parent?.source?.value
    : undefined

const importedName = specifier => {
  if (specifier.type === 'ImportSpecifier')
    return specifier.imported.name ?? specifier.imported.value
  if (specifier.type === 'ImportDefaultSpecifier') return 'default'
  return '*'
}

const FOLDKIT_HTML = /^foldkit\/html$/u
const FOLDKIT = /^foldkit$/u
const DOM_LIB = /[\\/]lib\.dom(?:\.[^\\/]+)?\.d\.ts$|[\\/]@types[\\/]web[\\/]/u
const FOLDKIT_HTML_DECLARATION =
  /[\\/]foldkit[\\/]dist[\\/]html[\\/][^\\/]+\.d\.ts$/u
export const EFFECT_HTML = /^(?:@effect\/ui|effect\/ui)\/html(?:\/Html)?$/u
export const EFFECT_HTML_DECLARATION =
  /[\\/](?:@effect[\\/]ui[\\/](?:dist|src)|effect[\\/](?:dist|src)[\\/]ui)[\\/]html[\\/]Html(?:\.d)?\.ts$/u
const EFFECT_VIEW_DECLARATION =
  /[\\/](?:@effect[\\/]ui[\\/](?:dist|src)|effect[\\/](?:dist|src)[\\/]ui)[\\/]View(?:\.d)?\.ts$/u
const EFFECT_COMPONENT_DECLARATION =
  /[\\/](?:@effect[\\/]ui[\\/](?:dist|src)|effect[\\/](?:dist|src)[\\/]ui)[\\/]Component(?:\.d)?\.ts$/u
const EFFECT_ELEMENT_TYPES = new Set([
  'Element',
  'VoidElement',
  'CustomElementBuilder',
  'ElementBuilder',
  'ContainerBuilder',
])
const EFFECT_ELEMENT_METHODS = new Set([
  'attr',
  'attrs',
  'class',
  'forward',
  'key',
  'on',
  'prop',
  'ref',
  'style',
  'value',
  'checked',
  'onMount',
  'onUnmount',
])

export const createFileAnalysis = context => {
  const { sourceCode } = context
  const services = sourceCode.parserServices
  const program = services?.program
  const hasTypes =
    program !== undefined &&
    program !== null &&
    services.esTreeNodeToTSNodeMap !== undefined
  const checker = hasTypes ? program.getTypeChecker() : undefined

  const scopeOf = node => sourceCode.getScope(node)
  const variableOf = identifier =>
    identifier?.type === 'Identifier'
      ? findVariable(scopeOf(identifier), identifier.name)
      : null

  /** True when a TypeScript symbol is Foldkit's own `HtmlBuilder` declaration,
      following import/export aliases and local type aliases. */
  const symbolIsBuilder = (symbol, seen = new Set()) => {
    while (symbol !== undefined && symbol.flags & ts.SymbolFlags.Alias) {
      if (seen.has(symbol)) return false
      seen.add(symbol)
      symbol = checker.getAliasedSymbol(symbol)
    }
    if (symbol === undefined || seen.has(symbol)) return false
    seen.add(symbol)
    for (const declaration of symbol.declarations ?? []) {
      if (
        (symbol.escapedName === 'HtmlBuilder' &&
          FOLDKIT_HTML_DECLARATION.test(
            declaration.getSourceFile().fileName,
          )) ||
        (symbol.escapedName === 'H' &&
          EFFECT_HTML_DECLARATION.test(declaration.getSourceFile().fileName)) ||
        (symbol.escapedName === 'WithTags' &&
          EFFECT_VIEW_DECLARATION.test(declaration.getSourceFile().fileName)) ||
        (symbol.escapedName === 'ViewHelper' &&
          EFFECT_COMPONENT_DECLARATION.test(
            declaration.getSourceFile().fileName,
          ))
      )
        return true
      if (
        ts.isTypeAliasDeclaration(declaration) &&
        ts.isTypeReferenceNode(declaration.type) &&
        symbolIsBuilder(
          checker.getSymbolAtLocation(declaration.type.typeName),
          seen,
        )
      )
        return true
      /* Computed aliases (`Parameters<typeof button>[1]`) resolve to the
         builder type itself. */
      if (ts.isTypeAliasDeclaration(declaration)) {
        const resolved = checker.getTypeFromTypeNode(declaration.type)
        if (
          symbolIsBuilder(resolved.aliasSymbol, seen) ||
          symbolIsBuilder(resolved.symbol, seen)
        )
          return true
      }
    }
    return false
  }

  const typedAsBuilder = node => {
    if (!hasTypes) return false
    try {
      const type = checker.getTypeAtLocation(
        services.esTreeNodeToTSNodeMap.get(node),
      )
      return symbolIsBuilder(type.aliasSymbol) || symbolIsBuilder(type.symbol)
    } catch {
      return false
    }
  }

  /** Checker resolution of a type reference name, or undefined without types. */
  const typedReferenceIsBuilder = name => {
    if (!hasTypes) return undefined
    try {
      const tsNode = services.esTreeNodeToTSNodeMap.get(
        name.type === 'TSQualifiedName' ? name.right : name,
      )
      return symbolIsBuilder(checker.getSymbolAtLocation(tsNode))
    } catch {
      return undefined
    }
  }

  /** `import { Html } from 'foldkit'` or `import * as Html from 'foldkit/html'`. */
  const isHtmlNamespace = identifier => {
    const variable = variableOf(identifier)
    const definition = variable?.defs[0]
    if (definition?.type !== 'ImportBinding') return false
    const source = importSource(definition)
    const name = importedName(definition.node)
    return (
      (FOLDKIT.test(source) && name === 'Html') ||
      (FOLDKIT_HTML.test(source) && name === '*') ||
      (EFFECT_HTML.test(source) && (name === 'Html' || name === '*'))
    )
  }

  const isBuilderTypeNode = (typeNode, seen = new Set()) => {
    if (typeNode?.type !== 'TSTypeReference' || seen.has(typeNode)) return false
    seen.add(typeNode)
    const name = typeNode.typeName
    if (typedReferenceIsBuilder(name) === true) return true
    if (name.type === 'TSQualifiedName') {
      const binding =
        name.left.type === 'Identifier'
          ? variableOf(name.left)?.defs[0]
          : undefined
      if (binding?.type !== 'ImportBinding') return false
      const source = importSource(binding)
      return (
        isHtmlNamespace(name.left) &&
        (EFFECT_HTML.test(source)
          ? name.right.name === 'H'
          : name.right.name === 'HtmlBuilder')
      )
    }
    const variable = variableOf(name)
    for (const definition of variable?.defs ?? []) {
      if (definition.type === 'ImportBinding')
        return (
          (FOLDKIT_HTML.test(importSource(definition)) &&
            importedName(definition.node) === 'HtmlBuilder') ||
          (EFFECT_HTML.test(importSource(definition)) &&
            importedName(definition.node) === 'H')
        )
      if (definition.node.type === 'TSTypeAliasDeclaration')
        return isBuilderTypeNode(definition.node.typeAnnotation, seen)
    }
    return false
  }

  const builderVariables = new Map()
  const isEffectViewParameter = definition => {
    const fn = definition.node
    const view = fn.parent
    if (
      fn.params?.[0] !== definition.name ||
      view?.type !== 'Property' ||
      view.computed ||
      !['view', 'parts'].includes(view.key.name ?? view.key.value)
    )
      return false
    const make = view.parent?.parent
    if (
      make?.type !== 'CallExpression' ||
      make.arguments[0] !== view.parent ||
      make.callee.type !== 'MemberExpression' ||
      make.callee.computed ||
      make.callee.property.name !== 'make'
    )
      return false
    const component = unwrap(make.callee.object)
    if (component?.type !== 'CallExpression') return false
    const factory = component.callee
    if (
      factory.type !== 'MemberExpression' ||
      factory.computed ||
      factory.property.name !== 'component'
    )
      return false
    const binding = variableOf(factory.object)?.defs[0]
    return (
      binding?.type === 'ImportBinding' &&
      EFFECT_HTML.test(importSource(binding)) &&
      isHtmlNamespace(factory.object)
    )
  }

  const isBuilderVariable = variable => {
    if (variable === null) return false
    if (builderVariables.has(variable)) return builderVariables.get(variable)
    builderVariables.set(variable, false)
    let result = false
    const definition = variable.defs[0]
    if (definition?.type === 'ImportBinding') {
      result =
        FOLDKIT_HTML.test(importSource(definition)) &&
        importedName(definition.node) === 'inertHtml'
    } else if (
      definition?.type === 'Parameter' &&
      definition.name.parent?.type !== 'Property'
    ) {
      const annotation = definition.name.typeAnnotation?.typeAnnotation
      result =
        annotation !== undefined
          ? isBuilderTypeNode(annotation)
          : typedAsBuilder(definition.name) ||
            (!hasTypes && isEffectViewParameter(definition))
    } else if (
      definition?.type === 'Variable' &&
      definition.node.id === definition.name
    ) {
      const annotation = definition.name.typeAnnotation?.typeAnnotation
      result =
        (annotation !== undefined && isBuilderTypeNode(annotation)) ||
        (definition.node.init !== null &&
          isBuilderExpression(definition.node.init)) ||
        typedAsBuilder(definition.name)
    }
    builderVariables.set(variable, result)
    return result
  }

  const isBuilderExpression = node => {
    const raw = node
    node = unwrap(node)
    if (raw?.type === 'TSAsExpression' && isBuilderTypeNode(raw.typeAnnotation))
      return true
    if (node?.type === 'Identifier') return isBuilderVariable(variableOf(node))
    if (
      node?.type === 'MemberExpression' &&
      !node.computed &&
      node.property.name === 'inertHtml' &&
      node.object.type === 'Identifier' &&
      isHtmlNamespace(node.object)
    )
      return true
    if (node?.type === 'MemberExpression' || node?.type === 'CallExpression')
      return typedAsBuilder(node)
    return false
  }

  /** Constant string through `const` bindings and plain template literals. */
  const resolveString = (node, seen = new Set()) => {
    node = unwrap(node)
    if (node?.type === 'Literal' && typeof node.value === 'string')
      return node.value
    if (node?.type === 'TemplateLiteral' && node.expressions.length === 0)
      return node.quasis[0].value.cooked
    if (node?.type === 'Identifier') {
      const init = constInit(node, seen)
      return init === null ? null : resolveString(init, seen)
    }
    return null
  }

  /** Constant string/number/boolean through `const` bindings, plain
      template literals and unary +/- on numeric literals; null when the
      value cannot be resolved. */
  const resolveLiteral = (node, seen = new Set()) => {
    node = unwrap(node)
    if (node?.type === 'Literal')
      return typeof node.value === 'string' ||
        typeof node.value === 'number' ||
        typeof node.value === 'boolean'
        ? node.value
        : null
    if (node?.type === 'TemplateLiteral' && node.expressions.length === 0)
      return node.quasis[0].value.cooked
    if (
      node?.type === 'UnaryExpression' &&
      (node.operator === '-' || node.operator === '+')
    ) {
      const operand = resolveLiteral(node.argument, seen)
      if (typeof operand !== 'number') return null
      return node.operator === '-' ? -operand : operand
    }
    if (node?.type === 'Identifier') {
      const init = constInit(node, seen)
      return init === null ? null : resolveLiteral(init, seen)
    }
    return null
  }

  /** Initializer of an immutable `const` binding, or null. */
  const constInit = (identifier, seen = new Set()) => {
    const variable = variableOf(identifier)
    if (variable === null || seen.has(variable)) return null
    seen.add(variable)
    const definition = variable.defs[0]
    if (
      variable.defs.length !== 1 ||
      definition.type !== 'Variable' ||
      definition.parent.kind !== 'const' ||
      definition.node.id !== definition.name ||
      definition.node.init === null
    )
      return null
    return definition.node.init
  }

  const memberName = member =>
    member.computed
      ? resolveString(member.property)
      : member.property.type === 'Identifier'
        ? member.property.name
        : null

  /** `{ name }` for `h.name`/`h['name']`, `{ name: null }` when unknown. */
  const builderMember = node => {
    if (node?.type !== 'MemberExpression') return null
    if (!isBuilderExpression(node.object)) return null
    return { name: memberName(node), node }
  }

  /** Property of an ObjectPattern that destructures a builder. */
  const destructuredMember = property => {
    const pattern = property.parent
    if (pattern?.type !== 'ObjectPattern') return null
    let fromBuilder = false
    const owner = pattern.parent
    if (owner?.type === 'VariableDeclarator' && owner.id === pattern)
      fromBuilder = owner.init !== null && isBuilderExpression(owner.init)
    else if (owner?.type === 'AssignmentPattern' && owner.left === pattern)
      fromBuilder = isBuilderExpression(owner.right)
    /* ESLint omits a missing annotation; Oxlint sets it to null. */
    else if (pattern.typeAnnotation != null)
      fromBuilder = isBuilderTypeNode(pattern.typeAnnotation.typeAnnotation)
    else fromBuilder = typedAsBuilder(pattern)
    if (!fromBuilder) return null
    if (property.type === 'RestElement')
      return { name: null, node: property, rest: true }
    const name = property.computed
      ? resolveString(property.key)
      : property.key.type === 'Identifier'
        ? property.key.name
        : String(property.key.value)
    return { name, node: property }
  }

  /** Builder member an identifier is bound to (`const d = h.div`, `{ div } = h`). */
  const memberBinding = (identifier, seen = new Set()) => {
    const variable = variableOf(identifier)
    if (variable === null || seen.has(variable)) return null
    seen.add(variable)
    const definition = variable.defs[0]
    if (definition === undefined) return null
    const parent = definition.name.parent
    if (parent?.type === 'Property' && parent.value === definition.name)
      return destructuredMember(parent)
    if (
      definition.type === 'Variable' &&
      definition.node.id === definition.name
    ) {
      const init = unwrap(definition.node.init)
      if (init?.type === 'MemberExpression') return builderMember(init)
      if (init?.type === 'Identifier') return memberBinding(init, seen)
    }
    return null
  }

  /** Builder member a callee refers to, via member access or a binding. */
  const calleeMember = callee => {
    callee = unwrap(callee)
    if (callee?.type === 'MemberExpression') return builderMember(callee)
    if (callee?.type === 'Identifier') return memberBinding(callee)
    return null
  }

  const typedEffectElement = node => {
    if (!hasTypes) return false
    try {
      const type = checker.getTypeAtLocation(
        services.esTreeNodeToTSNodeMap.get(node),
      )
      const symbol = type.getSymbol()
      return (
        EFFECT_ELEMENT_TYPES.has(symbol?.getName()) &&
        (symbol.declarations ?? []).some(
          declaration =>
            EFFECT_VIEW_DECLARATION.test(
              declaration.getSourceFile().fileName,
            ) ||
            EFFECT_HTML_DECLARATION.test(declaration.getSourceFile().fileName),
        )
      )
    } catch {
      return false
    }
  }

  /** Find the native tag at the base of a fluent element builder. */
  const fluentElement = (expression, seen = new Set()) => {
    const node = unwrap(expression)
    const member = builderMember(node)
    if (member !== null && member.name !== null) return member.name
    if (node?.type === 'Identifier') {
      const binding = memberBinding(node)
      if (binding !== null) return binding.name
      const init = constInit(node, seen)
      return init === null ? null : fluentElement(init, seen)
    }
    if (node?.type !== 'CallExpression') return null
    if (calleeMember(node.callee)?.name === 'el')
      return resolveString(node.arguments[0])
    const callee = unwrap(node.callee)
    return callee?.type === 'MemberExpression' &&
      EFFECT_ELEMENT_METHODS.has(memberName(callee))
      ? fluentElement(callee.object, seen)
      : null
  }

  const elementMethod = node =>
    node?.type === 'MemberExpression' &&
    (typedEffectElement(node.object) || fluentElement(node.object) !== null)
      ? { name: memberName(node), node }
      : null

  /** Whether a member's property symbol is declared by the DOM lib; null
      when the checker cannot tell (no types, `any` receivers). */
  const domPropertyByType = member => {
    if (!hasTypes) return null
    try {
      const tsNode = services.esTreeNodeToTSNodeMap.get(member)
      const symbol = checker.getSymbolAtLocation(
        tsNode.name ?? tsNode.argumentExpression,
      )
      if (symbol === undefined) return null
      return (symbol.declarations ?? []).some(declaration =>
        DOM_LIB.test(declaration.getSourceFile().fileName),
      )
    } catch {
      return null
    }
  }

  /** Receiver bound to an object literal or a type-literal parameter. */
  const lexicallyPlainRecord = object => {
    object = unwrap(object)
    if (object?.type === 'ObjectExpression') return true
    if (object?.type !== 'Identifier') return false
    const definition = variableOf(object)?.defs[0]
    if (
      definition?.type === 'Variable' &&
      definition.node.id === definition.name
    )
      return unwrap(definition.node.init)?.type === 'ObjectExpression'
    if (definition?.type === 'Parameter')
      return (
        definition.name.typeAnnotation?.typeAnnotation?.type === 'TSTypeLiteral'
      )
    return false
  }

  /** `receiver.prop` that addresses a DOM element/style/class list. */
  const isDomMember = member => {
    const typed = domPropertyByType(member)
    return typed ?? !lexicallyPlainRecord(member.object)
  }

  const DOM_RECEIVERS = {
    CSSStyleDeclaration: 'style',
    DOMTokenList: 'classList',
  }

  /** `'style'`/`'classList'` when an expression is a DOM style declaration
      or class list, through aliases and destructuring; null otherwise. */
  const domReceiverKind = (node, seen = new Set()) => {
    node = unwrap(node)
    if (node === null || node === undefined) return null
    if (hasTypes) {
      try {
        const type = checker.getTypeAtLocation(
          services.esTreeNodeToTSNodeMap.get(node),
        )
        const symbol = type.getSymbol() ?? type.aliasSymbol
        const kind = DOM_RECEIVERS[symbol?.getName()]
        if (
          kind !== undefined &&
          (symbol.declarations ?? []).some(declaration =>
            DOM_LIB.test(declaration.getSourceFile().fileName),
          )
        )
          return kind
        if (symbol !== undefined && !(type.flags & 1)) return null
      } catch {
        /* fall back to the syntactic provenance below */
      }
    }
    if (node.type === 'MemberExpression') {
      const name = memberName(node)
      return name === 'style' || name === 'classList'
        ? isDomMember(node)
          ? name
          : null
        : null
    }
    if (node.type !== 'Identifier') return null
    const variable = variableOf(node)
    if (variable === null || seen.has(variable)) return null
    seen.add(variable)
    const definition = variable.defs[0]
    const property = definition?.name.parent
    if (
      definition?.type === 'Variable' &&
      property?.type === 'Property' &&
      property.value === definition.name &&
      property.parent.type === 'ObjectPattern' &&
      definition.node.id === property.parent &&
      definition.node.init !== null
    ) {
      const key = property.computed
        ? resolveString(property.key)
        : property.key.type === 'Identifier'
          ? property.key.name
          : null
      return (key === 'style' || key === 'classList') &&
        !lexicallyPlainRecord(definition.node.init)
        ? key
        : null
    }
    const init = constInit(node)
    return init === null ? null : domReceiverKind(init, seen)
  }

  return {
    builderMember,
    domReceiverKind,
    calleeMember,
    checker,
    constInit,
    destructuredMember,
    elementMethod,
    fluentElement,
    hasTypes,
    isHtmlNamespace,
    isBuilderExpression,
    isDomMember,
    resolveLiteral,
    resolveString,
    services,
    variableOf,
  }
}

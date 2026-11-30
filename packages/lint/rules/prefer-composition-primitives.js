import { createFileAnalysis } from '../lib/strict/resolver.js'

const RAW_BUILDERS = new Set([
  'article',
  'aside',
  'div',
  'footer',
  'header',
  'li',
  'main',
  'nav',
  'ol',
  'p',
  'section',
  'span',
  'ul',
])

export const preferCompositionPrimitives = {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Prefer the closed Crease composition vocabulary in agent-authored pages.',
    },
    schema: [],
    messages: {
      primitive:
        'Use Box, Stack, Inline, Grid, Text, or Section instead of h.{{builder}}() in constrained composition.',
    },
  },
  create(context) {
    const analysis = createFileAnalysis(context)
    const report = (node, builder) =>
      context.report({ node, messageId: 'primitive', data: { builder } })
    return {
      CallExpression(node) {
        if (
          node.callee.type === 'MemberExpression' &&
          !node.callee.computed &&
          node.callee.object.type === 'Identifier' &&
          node.callee.object.name === 'h' &&
          node.callee.property.type === 'Identifier' &&
          RAW_BUILDERS.has(node.callee.property.name)
        )
          report(node, node.callee.property.name)
        else if (analysis.calleeMember(node.callee)?.name === 'el') {
          const tag = analysis.resolveString(node.arguments[0])
          if (RAW_BUILDERS.has(tag)) report(node, tag)
        }
      },
      MemberExpression(node) {
        if (
          node.parent?.type === 'CallExpression' &&
          node.parent.callee === node
        )
          return
        const member = analysis.builderMember(node)
        if (RAW_BUILDERS.has(member?.name)) report(node, member.name)
      },
    }
  },
}

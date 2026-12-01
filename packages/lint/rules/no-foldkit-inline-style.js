import { createFileAnalysis } from '../lib/strict/resolver.js'

export const noFoldkitInlineStyle = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow inline styling on Foldkit and Effect UI builders.',
    },
    schema: [
      {
        type: 'object',
        properties: {
          allowCustomProperties: { type: 'boolean' },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      inline:
        'h.Style() bypasses the design-system styling contract. Use Tailwind classes, StyleX, or an approved custom-property adapter.',
      fluent:
        'Element .style() bypasses the design-system styling contract. Use the renderer stylesheet or an approved custom-property adapter.',
    },
  },
  create(context) {
    const analysis = createFileAnalysis(context)
    return {
      CallExpression(node) {
        if (
          node.callee.type === 'MemberExpression' &&
          !node.callee.computed &&
          node.callee.object.type === 'Identifier' &&
          node.callee.object.name === 'h' &&
          node.callee.property.type === 'Identifier' &&
          node.callee.property.name === 'Style'
        )
          context.report({ node, messageId: 'inline' })
        else if (analysis.elementMethod(node.callee)?.name === 'style')
          context.report({ node, messageId: 'fluent' })
      },
    }
  },
}

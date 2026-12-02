import { pageMetadata as foldkitPages } from './page-metadata'

export const pageMetadata = {
  ...foldkitPages,
  dialog: {
    ...foldkitPages.dialog,
    examples: foldkitPages.dialog.examples.map(example =>
      example.title === 'Invite member form'
        ? {
            ...example,
            description:
              'Send invite and Enter both submit through Form. The dialog checks for an empty, malformed, or duplicate address and shows the error on the Email field.',
          }
        : example,
    ),
  },
  icon: {
    ...foldkitPages.icon,
    description:
      'Renders a Lucide icon for ordinary app UI: next to text, in cards, lists and headers. Built-in icons go by name; any other Lucide icon comes from the lucide package.',
    architecture:
      'Icon is a stateless render helper. The built-in set holds the Lucide icons that creaseui components and demos use, so no component needs an extra package. Every other Lucide icon is passed as icon from the lucide package, which exports each icon in the same node format and tree-shakes per icon, so an app ships only the icons it imports.',
    examples: [
      ...foldkitPages.icon.examples.map(example =>
        example.title === 'Icon'
          ? {
              ...example,
              description:
                'Render a built-in icon by name. Without a label the icon is decorative and hidden from screen readers.',
            }
          : example,
      ),
      {
        title: 'Any Lucide icon',
        description:
          'Icons outside the built-in set come from the lucide package: import the icon and pass it as icon. Size, tone, label and rotation work the same.',
      },
    ],
  },
  fieldset: {
    slug: 'fieldset',
    title: 'Fieldset',
    kind: 'recipe',
    description: 'Group related form fields under a shared legend.',
    architecture:
      'Fieldset uses a native fieldset and legend and provides the disabled state to descendant form controls.',
    composition: 'Fieldset\n├── Legend\n├── Description\n└── Form controls',
    accessibility:
      'Use a legend to name the group and label each field individually. A disabled fieldset prevents interaction with its descendant fields.',
    examples: [
      {
        title: 'Basic',
        description: 'Group contact information under a shared legend.',
      },
      {
        title: 'Disabled',
        description: 'Disable every field in the group through the fieldset.',
      },
    ],
  },
} as const

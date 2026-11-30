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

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
  chart: {
    ...foldkitPages.chart,
    examples: [
      ...foldkitPages.chart.examples,
      {
        title: 'Accessible bar chart',
        description:
          'Each bar is a list item named with its day and formatted value. With interactive, the bars take one tab stop: the arrow keys, Home and End move between them, and hover or focus shows the value in a tooltip that Escape hides. BarChartTable gives the same data as a table, visually hidden beside the chart or shown in its place.',
        previewClass: 'justify-stretch',
      },
    ],
  },
  meter: {
    slug: 'meter',
    title: 'Meter',
    kind: 'helper',
    description:
      'Shows a measurement within a known range, such as storage or utilization, as a labeled horizontal bar.',
    architecture:
      'Meter is a stateless projection of a value in the parent Model. It renders Effect UI\'s kit Meter, which supplies role="meter" and its values; meterLevel rates the value against optional thresholds.',
    styling:
      'The indicator uses the primary color. With thresholds, a level that is not the optimum uses the warning or destructive color, and the width transition is turned off for reduced motion.',
    accessibility:
      'The root has role="meter" with aria-valuemin, aria-valuemax, aria-valuenow and aria-valuetext and is named by its label or ariaLabel. A level that is not the optimum is shown as text next to the value and added to aria-valuetext, so the color is never the only cue. Use Progress for a task that moves toward done.',
    examples: [
      {
        title: 'Basic',
        heroOnly: true,
      },
      {
        title: 'Label and value',
        description:
          'A label names the meter, and the value shows as text beside it.',
      },
      {
        title: 'Thresholds',
        description:
          'low, high and optimum rate the value as the native meter element does. Here the optimum utilization is 70%, so a fully booked day reads High.',
      },
      {
        title: 'Custom range',
        description:
          'min, max and valueText describe a measurement in its own unit.',
      },
      {
        title: 'RTL',
        description:
          'The fill starts at the inline start in right-to-left contexts.',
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

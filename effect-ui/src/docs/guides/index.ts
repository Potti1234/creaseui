import type { DocsGuide } from '../types'
import { lintGuides } from './lint'
import { tutorialGuides } from './tutorial'
import { galleryGuides } from './galleries'
import { gettingStarted } from './setup'
import { theming } from './theming'

export const guides: Readonly<Record<string, DocsGuide>> = {
  '/docs/getting-started': gettingStarted,
  '/docs/theming': theming,
  ...lintGuides,
  ...tutorialGuides,
  ...galleryGuides,
}

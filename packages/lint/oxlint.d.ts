import type { OxlintConfig } from 'oxlint'

import type {
  ConstrainedStyleXOptions,
  CreaseUIOptions,
  PleatOptions,
  StyleXOptions,
  TailwindOptions,
} from './index.js'

/** Receipt-driven rules using syntax. Use the ESLint preset for typed rules. */
export declare const creaseui: (options: CreaseUIOptions) => OxlintConfig
export declare const tailwind: (options?: TailwindOptions) => OxlintConfig
export declare const stylex: (options?: StyleXOptions) => OxlintConfig
export declare const pleat: (options?: PleatOptions) => OxlintConfig
export declare const constrainedStylex: (
  options?: ConstrainedStyleXOptions,
) => OxlintConfig

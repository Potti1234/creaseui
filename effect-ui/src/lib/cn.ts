import { type ClassNameValue, twMerge } from 'tailwind-merge'

/**
 * Joins class lists and resolves conflicting Tailwind utilities so that a
 * later class wins, as shadcn/ui's `cn` does: `cn('max-w-lg', 'max-w-2xl')`
 * is `'max-w-2xl'`. Non-Tailwind class names, such as the StyleX and Pleat
 * renderers' generated ones, pass through unchanged.
 */
export const cn = (...classes: ReadonlyArray<ClassNameValue>): string =>
  twMerge(...classes)

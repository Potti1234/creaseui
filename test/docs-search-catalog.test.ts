import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { behaviors, coreBehaviors } from '@/docs/behavior-metadata'
import { authoredPages } from '@/docs/components/pages'
import { LINT_RULE_GROUPS } from '@/docs/lint/rules'
import { TUTORIAL_CHAPTERS } from '@/docs/tutorial/chapter-meta'
import { DOC_PAGES, docPagePath } from '@/site/docs-search'

const navigationEntries = [
  ['guide:getting-started', 'Get Started'],
  ['guide:theming', 'Theming'],
  ['index:behaviors', 'Behaviors'],
  ['index:lint', 'Lint rules'],
] as const

const expectedPath = (slug: string): string => {
  if (slug === 'guide:getting-started') return '/docs/getting-started'
  if (slug === 'guide:theming') return '/docs/theming'
  if (slug === 'index:behaviors') return '/docs/behaviors'
  if (slug === 'index:lint') return '/docs/lint'
  if (slug.startsWith('behavior:'))
    return `/docs/behaviors/${slug.slice('behavior:'.length)}`
  if (slug.startsWith('lint:'))
    return `/docs/lint/${slug.slice('lint:'.length)}`
  if (slug.startsWith('tutorial:')) {
    const chapter = slug.slice('tutorial:'.length)
    return chapter === 'short' ? '/docs/tutorial' : `/docs/tutorial/${chapter}`
  }
  return `/docs/components/${slug}`
}

describe('documentation search catalog', () => {
  it('indexes every documentation source exactly once', () => {
    const expectedEntries = [
      ...Object.values(authoredPages).map(
        page => [page.slug, page.title] as const,
      ),
      ...navigationEntries,
      ...coreBehaviors.map(
        behavior =>
          [
            `behavior:${behavior.slug}`,
            `${behavior.title} (behavior)`,
          ] as const,
      ),
      ...LINT_RULE_GROUPS.flatMap(group =>
        group.rules.map(
          rule => [`lint:${rule.id}`, `${rule.title} (lint)`] as const,
        ),
      ),
      ...TUTORIAL_CHAPTERS.map(
        chapter =>
          [`tutorial:${chapter.id}`, `${chapter.title} (tutorial)`] as const,
      ),
    ]
    const byTitle = (
      left: readonly [string, string],
      right: readonly [string, string],
    ) => left[1].localeCompare(right[1], 'en')

    assert.deepEqual(
      DOC_PAGES.map(page => [page.slug, page.title] as const).sort(byTitle),
      expectedEntries.sort(byTitle),
    )
    assert.equal(
      new Set(DOC_PAGES.map(page => page.slug)).size,
      DOC_PAGES.length,
    )
    assert.equal(
      new Set(DOC_PAGES.map(page => page.title)).size,
      DOC_PAGES.length,
    )
    assert.ok(
      DOC_PAGES.every(page => page.description.trim().length > 0),
      'every search entry needs a description',
    )
  })

  it('maps every indexed entry to its documentation route', () => {
    for (const page of DOC_PAGES) {
      assert.equal(docPagePath(page.slug), expectedPath(page.slug), page.slug)
    }
  })

  it('excludes composition guides that do not have standalone routes', () => {
    const compositions = behaviors.filter(
      behavior => behavior.kind === 'composition',
    )
    assert.ok(compositions.length > 0)
    for (const behavior of compositions) {
      assert.ok(
        !DOC_PAGES.some(page => page.slug === `behavior:${behavior.slug}`),
        behavior.slug,
      )
    }
  })
})

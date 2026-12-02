import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('avatar initials and overflow counts pass contrast in both skins and themes', async ({
  page,
}) => {
  // Keep fallback initials mounted; the docs images otherwise resolve first.
  await page.route('**/logo-mark.svg', route => route.abort())

  for (const origin of ['http://127.0.0.1:4173', 'http://127.0.0.1:4174']) {
    await page.goto(`${origin}/docs/components/avatar`)
    const fallback = page.locator('[data-slot="avatar-fallback"]').first()
    await expect(fallback).toBeVisible()
    await expect(fallback).toHaveText('CU')
    const overflowCount = page
      .locator('[data-slot="avatar-group-count"]')
      .first()
    await expect(overflowCount).toBeVisible()
    await expect(overflowCount).toHaveText('+3')

    for (const isDark of [false, true]) {
      await page.evaluate(
        dark => document.documentElement.classList.toggle('dark', dark),
        isDark,
      )
      const results = await new AxeBuilder({ page })
        .include('[data-slot="avatar-fallback"]')
        .include('[data-slot="avatar-group-count"]')
        .withRules(['color-contrast'])
        .analyze()
      expect(results.violations).toEqual([])

      const passes = results.passes.find(({ id }) => id === 'color-contrast')
      expect(
        passes?.nodes.some(
          ({ html }) =>
            html.includes('data-slot="avatar-fallback"') &&
            html.includes('>CU<'),
        ),
      ).toBe(true)
      expect(
        passes?.nodes.some(({ html }) =>
          html.includes('data-slot="avatar-group-count"'),
        ),
      ).toBe(true)
    }
  }
})

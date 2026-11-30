import { chromium } from 'playwright'

import { LINT_RULE_GROUPS } from '../../src/docs/lint/rules'
import { TUTORIAL_CHAPTERS } from '../../src/docs/tutorial/chapter-meta'

const baseUrl =
  process.argv.find(arg => arg.startsWith('--base-url='))?.slice(11) ??
  'http://127.0.0.1:5181'
const paths = [
  '/docs/getting-started',
  '/docs/theming',
  '/docs/lint',
  ...LINT_RULE_GROUPS.flatMap(group =>
    group.rules.map(rule => `/docs/lint/${rule.id}`),
  ),
  ...TUTORIAL_CHAPTERS.map(chapter =>
    chapter.id === 'short' ? '/docs/tutorial' : `/docs/tutorial/${chapter.id}`,
  ),
]
const failures: string[] = []
const browser = await chromium.launch()

try {
  const page = await browser.newPage()
  let pageErrors: string[] = []
  page.on('pageerror', error => pageErrors.push(error.message))
  for (const path of paths) {
    pageErrors = []
    try {
      await page.goto(new URL(path, baseUrl).href, {
        waitUntil: 'domcontentloaded',
      })
      const heading = page.locator('#docs-main h1')
      const title = await heading.first().innerText({ timeout: 10_000 })
      if (
        title === 'Page not found' ||
        title.trim() === '' ||
        (await heading.count()) !== 1
      ) {
        failures.push(`${path} has an invalid main heading (${title})`)
      }
      const links = await page
        .locator('.docs-toc a[href^="#"]')
        .evaluateAll(anchors =>
          anchors
            .map(anchor => anchor.getAttribute('href')?.slice(1) ?? '')
            .filter(id => document.getElementById(id) === null),
        )
      for (const id of links)
        failures.push(`${path} has a missing #${id} target`)
      if (await page.locator('a[href^="/docs/behaviors"]').count()) {
        failures.push(`${path} links to the retired Behaviors section`)
      }
      for (const error of pageErrors) failures.push(`${path} ${error}`)
    } catch (error) {
      failures.push(`${path} ${String(error)}`)
    }
  }

  await page.goto(new URL('/docs/behaviors', baseUrl).href)
  if ((await page.locator('#docs-main h1').innerText()) !== 'Page not found') {
    failures.push('/docs/behaviors is still publicly accessible')
  }
} finally {
  await browser.close()
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log(`Validated ${paths.length} docs guides at ${baseUrl}`)
}

import assert from 'node:assert/strict'

import { chromium, type Page } from 'playwright'

import { lintRuleGroupsFor } from '../../src/docs/lint/rules'
import { TUTORIAL_CHAPTERS } from '../../src/docs/tutorial/chapter-meta'
import { docsRenderer } from '../src/docs/routes'

const baseUrl =
  process.argv.find(arg => arg.startsWith('--base-url='))?.slice(11) ??
  'http://127.0.0.1:5181'
const port = new URL(baseUrl).port
const renderer = docsRenderer(
  process.argv.find(arg => arg.startsWith('--renderer='))?.slice(11) ??
    (port === '5182' || port === '4174'
      ? 'stylex'
      : port === '5183' || port === '4175'
        ? 'pleat'
        : 'tailwind'),
)
const lintPaths = lintRuleGroupsFor(renderer).flatMap(group =>
  group.rules.map(rule => `/docs/lint/${rule.id}`),
)
const paths = [
  '/docs/getting-started',
  '/docs/theming',
  '/docs/lint',
  ...lintPaths,
  ...TUTORIAL_CHAPTERS.map(chapter =>
    chapter.id === 'short' ? '/docs/tutorial' : `/docs/tutorial/${chapter.id}`,
  ),
]
const failures: string[] = []
const browser = await chromium.launch()

const validateNavigation = async (page: Page) => {
  const firstPath = '/docs/components/button-group#select-9'
  const secondPath = '/docs/components/accordion'
  let documentRequests = 0
  page.on('request', request => {
    if (
      request.resourceType() === 'document' &&
      request.frame() === page.mainFrame()
    )
      documentRequests++
  })
  await page.goto(new URL(firstPath, baseUrl).href, {
    waitUntil: 'domcontentloaded',
  })
  const sidebar = page.locator('.docs-sidebar')
  const sidebarNode = await sidebar.elementHandle()
  await page.waitForFunction(() => {
    const anchor = document.getElementById('select-9')
    const y = anchor?.getBoundingClientRect().top ?? 0
    return scrollY > 0 && y > 0 && y < 160
  })
  const initialScroll = await page.evaluate(() => scrollY)
  const shell = page.locator('.effect-docs')
  const originalTheme = await shell.getAttribute('class')
  await page.locator('.docs-theme-toggle').click()
  await page.waitForFunction(
    previous => document.querySelector('.effect-docs')?.className !== previous,
    originalTheme,
  )
  const theme = await shell.getAttribute('class')

  await sidebar.getByRole('link', { name: 'Accordion', exact: true }).click()
  await page.waitForURL(new URL(secondPath, baseUrl).href)
  await page.waitForFunction(
    () =>
      document.title.startsWith('Accordion') &&
      document.activeElement?.id === 'docs-main' &&
      scrollY === 0,
  )
  assert.equal(
    await sidebar.locator('[aria-current="page"]').innerText(),
    'Accordion',
  )
  assert.ok(await sidebarNode.evaluate(element => element.isConnected))
  assert.equal(await shell.getAttribute('class'), theme)
  assert.deepEqual(
    await sidebar
      .locator('a[href^="/docs/lint/"]')
      .evaluateAll(links => links.map(link => link.getAttribute('href'))),
    lintPaths,
  )

  await page.goBack()
  await page.waitForURL(new URL(firstPath, baseUrl).href)
  await page.waitForFunction(
    top =>
      document.title.startsWith('Button Group') && Math.abs(scrollY - top) < 4,
    initialScroll,
  )
  await page.goForward()
  await page.waitForURL(new URL(secondPath, baseUrl).href)
  await page.waitForFunction(
    () => document.title.startsWith('Accordion') && scrollY === 0,
  )

  await page.getByRole('button', { name: 'Search documentation' }).click()
  const search = page.getByRole('dialog', { name: 'Search documentation' })
  assert.deepEqual(
    (
      await search
        .locator('a[href^="/docs/lint/"]')
        .evaluateAll(links => links.map(link => link.getAttribute('href')))
    ).sort(),
    [...lintPaths].sort(),
  )
  await search.getByRole('searchbox').fill('theming')
  await search
    .getByRole('link', { name: /Theming/ })
    .first()
    .click()
  await page.waitForURL(new URL('/docs/theming', baseUrl).href)
  await search.waitFor({ state: 'hidden' })
  assert.ok(await page.title().then(title => title.startsWith('Theming')))

  const main = await page.locator('#docs-main').elementHandle()
  await page.locator('.docs-toc a[href="#change-the-theme"]').click()
  await page.waitForURL(new URL('/docs/theming#change-the-theme', baseUrl).href)
  await page.waitForFunction(() => {
    const top = document
      .getElementById('change-the-theme')
      ?.getBoundingClientRect().top
    return top !== undefined && top > 0 && top < 160
  })
  assert.ok(await main.evaluate(element => element.isConnected))
  assert.equal(
    documentRequests,
    1,
    'Internal links must stay in the original document',
  )

  const newTab = page.context().waitForEvent('page')
  await sidebar
    .getByRole('link', { name: 'Accordion', exact: true })
    .click({ modifiers: ['ControlOrMeta'] })
  const opened = await newTab
  await opened.waitForURL(new URL(secondPath, baseUrl).href)
  await opened.close()
  assert.equal(
    page.url(),
    new URL('/docs/theming#change-the-theme', baseUrl).href,
  )
}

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
      if (path === '/docs/lint')
        assert.deepEqual(
          await page
            .locator('#docs-main a[href^="/docs/lint/"]')
            .evaluateAll(links => links.map(link => link.getAttribute('href'))),
          lintPaths,
        )
      for (const error of pageErrors) failures.push(`${path} ${error}`)
    } catch (error) {
      failures.push(`${path} ${String(error)}`)
    }
  }

  await page.goto(new URL('/docs/behaviors', baseUrl).href)
  if ((await page.locator('#docs-main h1').innerText()) !== 'Page not found') {
    failures.push('/docs/behaviors is still publicly accessible')
  }
  pageErrors = []
  await validateNavigation(page)
  for (const error of pageErrors) failures.push(`Navigation ${error}`)
} finally {
  await browser.close()
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log(
    `Validated ${paths.length} docs guides and client-side navigation at ${baseUrl}`,
  )
}

import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'

import { chromium, type Locator, type Page } from 'playwright'

import { pageMetadata } from '../src/docs/metadata'
import { catalogOrder, componentPath } from '../src/docs/routes'

type PageReport = {
  readonly slug: string
  readonly title: string
  readonly ok: boolean
  readonly missingExamples: number
  readonly expectedExamples: number
  readonly exampleCards: number
  readonly exampleSections: number
  readonly expectedSections: number
  readonly titleMismatches: ReadonlyArray<string>
  readonly runtimeErrors: ReadonlyArray<string>
}

const argValue = (name: string): string | undefined => {
  const prefix = `--${name}=`
  return process.argv
    .find(argument => argument.startsWith(prefix))
    ?.slice(prefix.length)
}

const baseUrl = argValue('base-url') ?? 'http://127.0.0.1:5181'
const selected = new Set(
  (argValue('slugs') ?? '')
    .split(',')
    .map(slug => slug.trim())
    .filter(Boolean),
)
const strict = process.argv.includes('--strict')
const out = argValue('out')

const metadata = pageMetadata as Record<
  string,
  {
    readonly examples: ReadonlyArray<{
      readonly title: string
      readonly sectionId?: string
      readonly heroOnly?: boolean
    }>
  }
>

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const validateCalendarRange = async (page: Page) => {
  const calendar = page.locator('#range-calendar-3 [data-slot="calendar"]')
  const day = (number: number) =>
    calendar.getByRole('button', { name: new RegExp(`July ${number}, 2026$`) })
  const shown = calendar.locator('button[data-in-range]')
  const selected = calendar.locator('button[data-selected]')
  const paint = (days: Locator) =>
    days.evaluateAll(buttons =>
      buttons.map(button => {
        const { backgroundColor, color } = getComputedStyle(button)
        return { backgroundColor, color }
      }),
    )

  await day(14).waitFor()
  const initial = await shown.allTextContents()
  const initialPaint = await paint(shown)
  assert.deepEqual(initial, ['14', '15', '16', '17', '18', '19', '20'])
  const [neutral] = await paint(day(23))

  await day(26).click()
  await day(24).hover()
  await day(24).and(calendar.locator('button[data-range-start]')).waitFor()
  await calendar.getByRole('button', { name: 'Next month' }).hover()
  assert.deepEqual(await shown.allTextContents(), ['24', '25', '26'])
  assert.deepEqual(await selected.allTextContents(), initial)
  assert.equal(await calendar.locator('td[aria-selected="true"]').count(), 7)
  for (const state of await paint(selected)) {
    assert.deepEqual(
      state,
      neutral,
      'The old range should not be painted during preview',
    )
  }
  assert.deepEqual(await paint(shown), [
    initialPaint[0],
    initialPaint[1],
    initialPaint[6],
  ])

  await day(24).click()
  await day(24).and(selected).waitFor()
  assert.deepEqual(await selected.allTextContents(), ['24', '25', '26'])

  await day(18).click()
  await day(18).and(shown).waitFor()
  await day(18).press('Escape')
  await day(24).and(shown).waitFor()
  assert.deepEqual(await shown.allTextContents(), ['24', '25', '26'])

  await day(16).click()
  await day(16).and(shown).waitFor()
  await day(16).click()
  await day(16).and(selected).waitFor()
  assert.deepEqual(await selected.allTextContents(), ['16'])
}

const validateMenubar = async (page: Page) => {
  const bar = page.getByRole('menubar').first()
  const trigger = (name: string) =>
    bar.getByRole('menuitem', { name: `${name} menu`, exact: true })
  const active = bar.locator(
    '[data-slot="menubar-trigger"][aria-expanded="true"]',
  )
  const underlined = bar.locator('[data-slot="menubar-trigger"][data-selected]')
  const waitForOpen = (name: string) =>
    trigger(name).and(active).and(underlined).waitFor({ timeout: 5_000 })

  await trigger('File').click()
  await waitForOpen('File')
  await trigger('Edit').click()
  await waitForOpen('Edit')
  await page.keyboard.press('ArrowRight')
  await waitForOpen('View')
  await page.keyboard.press('Escape')
  await active.waitFor({ state: 'detached', timeout: 5_000 })
  await underlined.waitFor({ state: 'detached', timeout: 5_000 })
}

const validateOverflowActions = async (page: Page) => {
  for (const id of ['capped-toolbar', 'dropdown-actions']) {
    const section = page.locator(`[id="overflowlist-—-${id}"]`)
    const trigger = section.getByRole('button', { name: 'More actions' })
    const menu = section.getByRole('menu', { name: 'More actions' })
    const menuItems = menu.getByRole('menuitem')
    const hiddenItems = section.locator('[data-overflow-item][inert]')
    const deleteItem = menu.getByRole('menuitem', { name: 'Delete' })
    await trigger.click({ timeout: 5_000 })
    await menu.waitFor({ timeout: 5_000 })
    assert.deepEqual(
      await menuItems.allTextContents(),
      await hiddenItems.allTextContents(),
    )
    await deleteItem.click({ timeout: 5_000 })
    await menu.waitFor({ state: 'hidden', timeout: 5_000 })
    await section
      .getByRole('status')
      .getByText('Last action: Delete')
      .waitFor({ timeout: 5_000 })

    if (id !== 'dropdown-actions') continue
    const card = section.locator('.overflow-docs-resizable')
    const initialCount = await hiddenItems.count()
    await trigger.press('ArrowDown', { timeout: 5_000 })
    await menu.waitFor({ timeout: 5_000 })
    await card.evaluate(element => (element.style.width = '100%'))
    await trigger.waitFor({ state: 'hidden', timeout: 5_000 })
    await menu.waitFor({ state: 'hidden', timeout: 5_000 })
    await card.evaluate(element => (element.style.width = '190px'))
    await trigger.waitFor({ timeout: 5_000 })
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await trigger.press('ArrowDown', { timeout: 5_000 })
    await menu.waitFor({ timeout: 5_000 })
    assert.ok((await hiddenItems.count()) > initialCount)
    assert.deepEqual(
      await menuItems.allTextContents(),
      await hiddenItems.allTextContents(),
    )
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden', timeout: 5_000 })
  }
}

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext()
const reports: Array<PageReport> = []

for (const entry of catalogOrder) {
  if (selected.size > 0 && !selected.has(entry.slug)) continue
  const page = await context.newPage()
  const runtimeErrors: Array<string> = []
  page.on('pageerror', error =>
    runtimeErrors.push(`pageerror: ${error.message}`),
  )
  page.on('console', message => {
    if (message.type() === 'error')
      runtimeErrors.push(`console: ${message.text()}`)
  })

  const expected = metadata[entry.slug]?.examples ?? []
  const visible = expected.filter(example => example.heroOnly !== true)
  const expectedTitles = visible.map(example => example.title)

  try {
    await page.goto(`${baseUrl}${componentPath(entry.slug)}`, {
      waitUntil: 'domcontentloaded',
      timeout: 20_000,
    })
    await page.locator('h1').first().waitFor({ timeout: 10_000 })
    const h1 = await page.locator('h1').first().textContent()
    if (h1 !== entry.title) runtimeErrors.push(`h1 is ${JSON.stringify(h1)}`)

    const [noticeText] = await page
      .locator('.docs-main > .docs-pending')
      .allTextContents()
    const missingMatch = /(\d+) of (\d+) live examples/.exec(noticeText ?? '')
    const missingExamples =
      missingMatch?.[1] === undefined ? 0 : Number(missingMatch[1])

    const headings = await page
      .locator('.docs-example-section .docs-section-heading')
      .evaluateAll(elements =>
        elements.map(element => element.childNodes[0]?.textContent ?? ''),
      )
    const titleMismatches = expectedTitles.flatMap((title, index) =>
      headings[index] === title
        ? []
        : [
            `section ${String(index)} expected ${JSON.stringify(title)}, got ${JSON.stringify(headings[index])}`,
          ],
    )
    if (headings.length !== expectedTitles.length) {
      titleMismatches.push(
        `expected ${String(expectedTitles.length)} example sections, found ${String(headings.length)}`,
      )
    }

    const exampleCards = await page.locator('.docs-example-card').count()
    const exampleSections = await page.locator('.docs-example-section').count()
    if (entry.slug === 'calendar') await validateCalendarRange(page)
    if (entry.slug === 'menubar') await validateMenubar(page)
    if (entry.slug === 'overflow-list') await validateOverflowActions(page)
    reports.push({
      slug: entry.slug,
      title: entry.title,
      ok:
        missingExamples === 0 &&
        titleMismatches.length === 0 &&
        runtimeErrors.length === 0,
      missingExamples,
      expectedExamples: expected.length,
      exampleCards,
      exampleSections,
      expectedSections: expectedTitles.length,
      titleMismatches,
      runtimeErrors,
    })
  } catch (error) {
    reports.push({
      slug: entry.slug,
      title: entry.title,
      ok: false,
      missingExamples: expected.length,
      expectedExamples: expected.length,
      exampleCards: 0,
      exampleSections: 0,
      expectedSections: expectedTitles.length,
      titleMismatches: [],
      runtimeErrors: [error instanceof Error ? error.message : String(error)],
    })
  } finally {
    await page.close()
  }
}

await browser.close()

const summary = {
  total: reports.length,
  complete: reports.filter(report => report.ok).length,
  incomplete: reports.filter(report => !report.ok).length,
  missingExamples: reports.reduce(
    (sum, report) => sum + report.missingExamples,
    0,
  ),
  reports,
}
const output = JSON.stringify(summary, null, 2)
if (out !== undefined) writeFileSync(out, `${output}\n`)
console.log(output)
if (
  strict &&
  reports.some(
    report =>
      !report.ok ||
      report.exampleCards === 0 ||
      report.exampleSections !== report.expectedSections,
  )
) {
  process.exitCode = 1
}

import { readFile } from 'node:fs/promises'

import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

import { generateTasks } from '../../src/lib/tablecn-data'

/* Action Bar, Data Grid, faceted Data Table and the tablecn blocks render
   and behave the same on every renderer; Tailwind (port 4173) is the
   reference the StyleX and Pleat sites are compared against. */
const TAILWIND = 'http://127.0.0.1:4173'

const collectErrors = (page: Page): string[] => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  return errors
}

const tableSummary = async (page: Page) =>
  page.evaluate(() => {
    const table = document.querySelector('[data-slot="table"], table')
    const grid = document.querySelector('[data-slot="grid"]')
    const root = grid ?? table
    const box = root?.getBoundingClientRect()
    return {
      headers: [
        ...(root?.querySelectorAll(
          'th, [data-slot="grid-header-cell"], [role="columnheader"]',
        ) ?? []),
      ]
        .map(cell => (cell.textContent ?? '').trim())
        .filter(text => text.length > 0),
      rows: root?.querySelectorAll('tbody tr, [role="row"]').length ?? 0,
      width: Math.round(box?.width ?? 0),
    }
  })

for (const slug of ['action-bar', 'data-grid', 'data-table']) {
  test(`${slug} docs render without errors`, async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto(`/docs/components/${slug}`)
    await expect(page.locator('[data-site-header]')).toBeVisible()
    if (slug === 'data-grid')
      await expect(page.locator('[data-slot="grid"]').first()).toBeVisible()
    if (slug === 'data-table')
      await expect(page.locator('table').first()).toBeVisible()
    if (slug === 'action-bar') {
      const bar = page.locator('[data-slot="action-bar"]').first()
      await page.getByRole('button', { name: 'Select 3 tasks' }).first().click()
      await expect(bar).toBeVisible()
      await expect(bar).toHaveAttribute('role', 'toolbar')
      await bar.getByRole('button', { name: 'Clear selection' }).click()
      await expect(bar).toBeHidden()
    }
    expect(errors).toEqual([])
  })
}

for (const block of ['tablecn', 'tablecn-grid']) {
  test(`${block} block matches Tailwind`, async ({ page, browser }, info) => {
    const errors = collectErrors(page)
    await page.setViewportSize({ width: 1440, height: 1000 })
    await page.goto(`/blocks/preview/${info.project.name}--${block}`)
    const root =
      block === 'tablecn'
        ? page.locator('table').first()
        : page.locator('[data-slot="grid"]').first()
    await expect(root).toBeVisible()
    const summary = await tableSummary(page)
    expect(summary.headers.length).toBeGreaterThan(3)
    expect(summary.rows).toBeGreaterThan(3)

    if (info.project.name !== 'tailwind') {
      const reference = await browser.newPage({
        viewport: { width: 1440, height: 1000 },
      })
      await reference.goto(`${TAILWIND}/blocks/preview/tailwind--${block}`)
      await expect(
        block === 'tablecn'
          ? reference.locator('table').first()
          : reference.locator('[data-slot="grid"]').first(),
      ).toBeVisible()
      const expected = await tableSummary(reference)
      await reference.close()
      expect(summary.headers).toEqual(expected.headers)
      expect(summary.rows).toBe(expected.rows)
      expect(Math.abs(summary.width - expected.width)).toBeLessThanOrEqual(2)
    }

    if (block === 'tablecn') {
      const bar = page.locator('[data-slot="action-bar"]')
      await root.getByRole('checkbox').nth(1).click()
      await expect(bar).toBeVisible()
      await expect(
        bar.locator('[data-slot="action-bar-selection"]'),
      ).toContainText('1')
      await bar.getByRole('button', { name: 'Clear selection' }).click()
      await expect(bar).toBeHidden()
      const results = await new AxeBuilder({ page })
        .include('table')
        .withRules(['aria-required-children', 'aria-required-parent', 'label'])
        .analyze()
      expect(results.violations).toEqual([])
    }
    expect(errors).toEqual([])
  })
}

test('tablecn data-table applies a row Labels selection only to that row', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(`/blocks/preview/${info.project.name}--tablecn`)
  await expect(page.locator('table').first()).toBeVisible()

  const rows = page.locator('tbody tr')
  const labelBadge = (index: number) =>
    rows.nth(index).locator('td').nth(2).locator('span').first()
  const beforeLabels = await Promise.all(
    [0, 1, 2].map(index => labelBadge(index).textContent()),
  )

  await rows
    .nth(1)
    .getByRole('button', { name: /Open actions for/ })
    .click()
  await page.getByRole('menuitem', { name: 'Labels', exact: true }).click()
  const submenu = page.locator('[data-slot="dropdown-menu-sub-content"]')
  await expect(submenu).toBeVisible()

  const options = submenu.getByRole('menuitemradio')
  const count = await options.count()
  const choices = await Promise.all(
    Array.from({ length: count }, async (_, index) => ({
      index,
      checked: await options.nth(index).getAttribute('aria-checked'),
      label: (await options.nth(index).textContent())?.trim() ?? '',
    })),
  )
  const choice = choices.find(
    option => option.checked !== 'true' && option.label.length > 0,
  )
  expect(choice).toBeDefined()
  expect(choice!.label.toLowerCase()).not.toBe(beforeLabels[1]?.trim())

  await options.nth(choice!.index).click()
  await expect(submenu).toBeHidden()
  await expect(labelBadge(1)).toHaveText(choice!.label.toLowerCase())
  expect(await labelBadge(0).textContent()).toBe(beforeLabels[0])
  expect(await labelBadge(2).textContent()).toBe(beforeLabels[2])
})

test('tablecn action bar exports only the visible selected rows', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(`/blocks/preview/${info.project.name}--tablecn`)
  await expect(page.locator('table').first()).toBeVisible()

  const firstRow = page.locator('tbody tr').first()
  const code = (await firstRow.locator('td').nth(1).textContent())?.trim()
  await firstRow.getByRole('checkbox').click()
  const bar = page.locator('[data-slot="action-bar"]')
  await expect(bar).toBeVisible()

  const downloadPromise = page.waitForEvent('download')
  await bar.getByRole('button', { name: 'Export' }).click()
  const download = await downloadPromise
  const csv = await readFile(await download.path(), 'utf8')
  const lines = csv.trim().split('\n')
  expect(lines).toHaveLength(2)
  expect(lines[1]).toContain(code)
})

test('tablecn action bar bulk edits only the visible selected rows', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(`/blocks/preview/${info.project.name}--tablecn`)
  await expect(page.locator('table').first()).toBeVisible()

  const rows = page.locator('tbody tr')
  const statusBadge = (index: number) =>
    rows.nth(index).locator('td').nth(3).locator('span').first()
  const firstPageStatus = await statusBadge(0).textContent()
  await rows.nth(0).getByRole('checkbox').click()

  await page.getByRole('button', { name: 'Go to next page' }).click()
  await expect(page.getByText('Page 2 of 8')).toBeVisible()
  const secondPageStatus = await statusBadge(0).textContent()
  await rows.nth(0).getByRole('checkbox').click()
  const bar = page.locator('[data-slot="action-bar"]')
  await expect(bar).toBeVisible()
  await expect(bar.locator('[data-slot="action-bar-selection"]')).toContainText(
    '1',
  )

  const nextStatus = secondPageStatus?.trim() === 'done' ? 'Todo' : 'Done'
  await bar.getByRole('button', { name: 'Status' }).click()
  await page.getByRole('menuitem', { name: nextStatus, exact: true }).click()
  await expect(statusBadge(0)).toHaveText(nextStatus.toLowerCase())

  await page.getByRole('button', { name: 'Go to previous page' }).click()
  await expect(page.getByText('Page 1 of 8')).toBeVisible()
  expect(await statusBadge(0).textContent()).toBe(firstPageStatus)
})

test('tablecn action bar exports the visible rows after sorting Est. Hours', async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto(`/blocks/preview/${info.project.name}--tablecn`)
  await expect(page.locator('table').first()).toBeVisible()

  await page
    .getByLabel('Tasks')
    .getByRole('button', { name: 'Est. Hours' })
    .click()
  await page.getByRole('menuitemcheckbox', { name: 'Asc', exact: true }).click()
  await page.keyboard.press('Escape')

  const rows = page.locator('tbody tr')
  await expect(rows).toHaveCount(10)
  const hours = await rows.locator('td:nth-child(6)').allTextContents()
  const numericHours = hours.map(value => Number(value.trim()))
  const expectedHours = generateTasks(80)
    .map(task => task.estimatedHours)
    .sort((a, b) => a - b)
    .slice(0, 10)
  expect(numericHours).toEqual(expectedHours)

  const visibleCodes = await rows.locator('td:nth-child(2)').allTextContents()
  await page.locator('thead [role="checkbox"]').first().click()
  const bar = page.locator('[data-slot="action-bar"]')
  await expect(bar).toBeVisible()

  const downloadPromise = page.waitForEvent('download')
  await bar.getByRole('button', { name: 'Export' }).click()
  const download = await downloadPromise
  const csv = await readFile(await download.path(), 'utf8')
  expect(csv.trim().split('\n')).toHaveLength(visibleCodes.length + 1)
  for (const code of visibleCodes) expect(csv).toContain(code.trim())
})

test('tablecn data-table selects and clears a visible row range with Shift-click', async ({
  page,
}, info) => {
  await page.goto(`/blocks/preview/${info.project.name}--tablecn`)
  const table = page.locator('table').first()
  await expect(table).toBeVisible()
  const checkboxes = table.getByRole('checkbox')
  const bar = page.locator('[data-slot="action-bar"]')
  await checkboxes.nth(1).click()
  await expect(bar.locator('[data-slot="action-bar-selection"]')).toContainText(
    '1',
  )
  await checkboxes.nth(3).click({ modifiers: ['Shift'] })
  await expect(bar.locator('[data-slot="action-bar-selection"]')).toContainText(
    '3',
  )
  await checkboxes.nth(3).click({ modifiers: ['Shift'] })
  await expect(bar).toBeHidden()
})

for (const theme of ['light', 'dark'] as const) {
  for (const width of [390, 768, 1440]) {
    test(`tablecn columns remain readable at ${width}px in ${theme}`, async ({
      page,
    }, info) => {
      await page.setViewportSize({ width, height: 1000 })
      await page.addInitScript(theme => {
        localStorage.setItem('creaseui-theme', theme)
      }, theme)
      await page.goto(`/blocks/preview/${info.project.name}--tablecn`)
      const table = page.getByRole('table', { name: 'Tasks', exact: true })
      await expect(table.locator('tbody tr')).toHaveCount(10)
      await page.evaluate(() => document.fonts.ready)

      const geometry = await table.evaluate(table => {
        const overflow = [...table.querySelectorAll('th, td')].flatMap(cell => {
          const bounds = cell.getBoundingClientRect()
          return [...cell.children].flatMap(child => {
            const content = child.getBoundingClientRect()
            return content.left < bounds.left - 1 ||
              content.right > bounds.right + 1
              ? [cell.textContent?.trim()]
              : []
          })
        })
        const wrapper = table.parentElement!
        return {
          overflow,
          tableWidth: table.getBoundingClientRect().width,
          wrapperWidth: wrapper.clientWidth,
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: innerWidth,
          columns: [...table.querySelectorAll('th')].map(
            cell => cell.getBoundingClientRect().width,
          ),
        }
      })
      expect(geometry.overflow).toEqual([])
      expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth)
      if (width === 1440) {
        expect(geometry.tableWidth).toBe(geometry.wrapperWidth)
        expect(geometry.columns).toEqual([40, 225, 225, 225, 225, 225, 225, 40])
      } else {
        expect(geometry.tableWidth).toBeGreaterThan(geometry.wrapperWidth)
        const distance = await table.evaluate(table => {
          const wrapper = table.parentElement!
          wrapper.scrollLeft = wrapper.scrollWidth
          return wrapper.scrollLeft
        })
        expect(distance).toBeGreaterThan(0)
      }
    })
  }
}

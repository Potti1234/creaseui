import assert from 'node:assert/strict'

import { chromium, type Page } from 'playwright'

const baseUrl =
  process.argv.find(arg => arg.startsWith('--base-url='))?.slice(11) ??
  'http://127.0.0.1:5181'

type Block = { id: string; path: string }

const checkPreview = async (page: Page, block: Block, width: number) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto(new URL(block.path, baseUrl).href, {
    waitUntil: 'domcontentloaded',
  })
  const preview = page.locator('main#docs-main.block-preview-page')
  await preview.waitFor()
  await page.waitForFunction(() => {
    const root = document.querySelector('main#docs-main')
    return root !== null && root.childElementCount > 0
  })
  assert.ok(
    await preview.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
    'page overflows horizontally',
  )
  assert.equal(
    await preview.locator('[data-icon-missing]').count(),
    0,
    'missing icons',
  )
  assert.deepEqual(
    await preview.locator('img').evaluateAll(nodes =>
      nodes.flatMap(node => {
        const image = node as HTMLImageElement
        return image.complete && image.naturalWidth === 0 && image.src !== ''
          ? [image.getAttribute('src')?.slice(0, 100)]
          : []
      }),
    ),
    [],
    'broken images',
  )

  const charts = await preview.locator('[data-slot="echart"]').all()
  for (const chart of charts) {
    await chart.locator('canvas').first().waitFor()
    assert.ok(
      await chart.evaluate(
        element => element.clientWidth > 0 && element.clientHeight > 0,
      ),
    )
  }
  const toggle = preview
    .locator('[data-slot="sidebar-trigger"]:visible')
    .first()
  if ((await toggle.count()) > 0) {
    await toggle.locator('img, svg').first().waitFor()
    await toggle.click()
    if (width < 768) {
      const drawer = preview.locator(
        'dialog[data-slot="sidebar-mobile-modal"]:modal',
      )
      await drawer.waitFor()
      assert.equal(await drawer.count(), 1)
      const drawerPanel = await drawer
        .locator('[data-slot="sidebar-mobile"]')
        .boundingBox()
      const close = drawer.getByRole('button', {
        name: 'Close sidebar',
        exact: true,
      })
      const closeBox = await close.boundingBox()
      assert.ok(
        drawerPanel &&
          closeBox &&
          (closeBox.x + closeBox.width <= drawerPanel.x ||
            closeBox.x >= drawerPanel.x + drawerPanel.width),
        'close button overlaps the sidebar',
      )
      await page.keyboard.press('Escape')
      await drawer.waitFor({ state: 'hidden' })
      if (block.id === 'sidebar-12') {
        await toggle.click()
        await drawer.waitFor()
        await page.setViewportSize({ width: 1440, height: 900 })
        await preview
          .locator('dialog[data-slot="sidebar-mobile-modal"]')
          .waitFor({ state: 'detached' })
      }
    } else {
      await preview
        .locator('[data-slot="sidebar"][data-state="collapsed"]')
        .first()
        .waitFor()
    }
  }
  return charts.length
}

const checkGallery = async (page: Page, blocks: readonly Block[]) => {
  const tasks = page.locator('[data-block="tablecn"]')
  await tasks.locator('iframe').scrollIntoViewIfNeeded()
  const taskFrame = tasks.frameLocator('iframe')
  const taskSearch = taskFrame.getByRole('searchbox', { name: 'Search tasks' })
  await taskSearch.fill('update', { timeout: 20000 })
  const toggleTasksCode = tasks.locator('[data-code-toggle]')
  await toggleTasksCode.click()
  await tasks.locator('[data-block-code]').waitFor()
  await toggleTasksCode.click()
  await taskSearch.waitFor()
  assert.equal(await taskSearch.inputValue(), 'update')
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await taskFrame.locator('.effect-docs.dark').waitFor()
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await taskFrame.locator('.effect-docs.light').waitFor()
  assert.equal(await taskSearch.inputValue(), 'update')

  for (const { id } of blocks) {
    const section = page.locator(`[data-block="${id}"]`)
    const toggle = section.locator('[data-code-toggle]')
    await toggle.click()
    const source = section.locator('[data-block-code]')
    await source.waitFor()
    for (const file of await source.locator('[data-code-file]').all()) {
      await file.click()
      assert.equal(await file.getAttribute('aria-pressed'), 'true', id)
      assert.equal(
        await source
          .getByText('Source unavailable for this block.', { exact: true })
          .count(),
        0,
        id,
      )
    }
    await toggle.click()
    await source.waitFor({ state: 'detached' })
  }
  await page.setViewportSize({ width: 390, height: 844 })
  assert.ok(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  )
}

const exerciseControls = async (page: Page) => {
  const open = async (id: string) => {
    await page.goto(`${baseUrl}/blocks/preview/tailwind--${id}`, {
      waitUntil: 'domcontentloaded',
    })
  }
  for (const id of ['login-03', 'login-04']) {
    await open(id)
    const form = page.getByRole('form', { name: 'Demo login' })
    await form.getByRole('button', { name: 'Login', exact: true }).click()
    await form.getByText('Enter a valid email address.').waitFor()
    await form.getByText('Enter a password.').waitFor()
    await form
      .getByRole('textbox', { name: 'Email' })
      .fill('example@example.com')
    await form.getByLabel('Password', { exact: true }).fill('demo-password')
    await form.getByRole('button', { name: 'Login', exact: true }).click()
    await form.getByText('Demo sign-in validated.').waitFor()
  }
  await open('sidebar-13')
  await page.getByRole('button', { name: 'Open Dialog', exact: true }).click()
  const dialog = page.locator('#sidebar-13-settings-dialog:modal')
  await dialog.getByText('Messages & media', { exact: true }).first().waitFor()
  await dialog.getByRole('button', { name: 'Close', exact: true }).click()
  await dialog.waitFor({ state: 'hidden' })

  await open('sidebar-12')
  const calendar = page.locator('[data-slot="calendar"]')
  await calendar.getByRole('button', { name: 'Next month' }).click()
  await calendar.getByText('November 2024', { exact: true }).waitFor()
  const personal = page.getByRole('button', { name: 'Personal', exact: true })
  assert.equal(await personal.getAttribute('aria-pressed'), 'true')
  await personal.click()
  assert.equal(await personal.getAttribute('aria-pressed'), 'false')

  await open('sidebar-09')
  const unreads = page.getByRole('switch', { name: 'Toggle unread mail' })
  await unreads.press('Space')
  assert.equal(await unreads.getAttribute('aria-checked'), 'true')

  await open('sidebar-07')
  const team = page.getByRole('button', { name: 'Switch team', exact: true })
  await team.press('ArrowDown')
  const menu = page.getByRole('menu', { name: 'Switch team' })
  await menu.getByRole('menuitem', { name: 'Acme Corp.' }).click()
  assert.match(await team.innerText(), /Acme Corp\./)
  await team.click()
  await menu.waitFor()
  await page.keyboard.press('Escape')
  await menu.waitFor({ state: 'hidden' })

  await open('sidebar-11')
  const folder = page.getByRole('button', { name: 'components', exact: true })
  const folderContents = page.locator('#sidebar-11-tree-src-components-panel')
  await folderContents.waitFor({ state: 'hidden' })
  await folder.click()
  await folderContents.getByText('header.ts', { exact: true }).waitFor()
  await folder.click()
  await folderContents.waitFor({ state: 'hidden' })

  await open('tablecn')
  const table = page.getByRole('table', { name: 'Tasks' })
  await table.getByRole('button', { name: 'Sort by Est. Hours' }).click()
  await table.locator('th[aria-sort="ascending"]').waitFor()
  const values = (
    await table.locator('tbody td:nth-child(6)').allTextContents()
  ).map(Number)
  assert.ok(values.length > 1)
  assert.deepEqual(
    values,
    [...values].sort((a, b) => a - b),
  )
  await table.getByRole('checkbox', { name: 'Select all rows' }).click()
  await table
    .getByRole('checkbox', { name: 'Select all rows', checked: true })
    .waitFor()
  await page.getByRole('button', { name: 'Switch to RTL layout' }).click()
  await page.locator('[dir="rtl"]').first().waitFor()

  await open('tablecn-grid')
  const grid = page.getByRole('grid', { name: 'People data grid' })
  await grid.waitFor()
  const age = grid.locator('[data-grid-column="age"]').first()
  await age.dblclick()
  const editor = page.getByRole('spinbutton', { name: 'Edit Age' })
  await editor.fill('42')
  await editor.press('Enter')
  await age.getByText('42', { exact: true }).waitFor()
  const gridDirection = page.getByRole('button', { name: 'Toggle direction' })
  await gridDirection.click()
  await page.locator('[data-slot="data-grid"][dir="rtl"]').waitFor()
}

const browser = await chromium.launch()
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: 'light',
  })
  const errors: string[] = []
  context.on('page', page => {
    page.setDefaultTimeout(7500)
    page.on('pageerror', error =>
      errors.push(`${page.url()}: ${error.message}`),
    )
    page.on('console', message => {
      if (message.text().includes('failed in view'))
        errors.push(`${page.url()}: ${message.text().split('\n')[0]}`)
    })
  })
  const interactionPage = await context.newPage()
  await exerciseControls(interactionPage)
  await interactionPage.close()
  const gallery = await context.newPage()
  await gallery.goto(`${baseUrl}/blocks`, { waitUntil: 'domcontentloaded' })
  await gallery.locator('[data-block]').first().waitFor()
  const blocks = await gallery.locator('[data-block]').evaluateAll(nodes =>
    nodes.map(node => ({
      id: node.getAttribute('data-block') ?? '',
      path:
        node.querySelector('iframe')?.getAttribute('data-preview-src') ?? '',
    })),
  )
  assert.equal(blocks.length, 34)
  assert.equal(new Set(blocks.map(block => block.path)).size, blocks.length)
  await checkGallery(gallery, blocks)
  await gallery.close()
  const failures: string[] = []
  let next = 0
  let charts = 0
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const page = await context.newPage()
      try {
        for (let index = next++; index < blocks.length; index = next++) {
          const block = blocks[index]!
          for (const width of [1440, 390]) {
            try {
              const count = await checkPreview(page, block, width)
              if (width === 1440) charts += count
            } catch (error) {
              failures.push(`${block.id} at ${width}px: ${String(error)}`)
            }
          }
        }
      } finally {
        await page.close()
      }
    }),
  )
  assert.deepEqual(failures, [])
  assert.equal(charts, 18)
  assert.deepEqual(errors, [])
  console.log(
    `Validated ${blocks.length} previews and source panels, including ${charts} live charts`,
  )
} finally {
  await browser.close()
}

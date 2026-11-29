import { expect, test } from '@playwright/test'

test('Tree List navigates only visible rows and returns to the right parent', async ({
  page,
}) => {
  await page.goto('/docs/components/tree-list')
  const tree = page
    .getByRole('tree', { name: 'Project files', exact: true })
    .first()
  const item = (name: string) =>
    tree.getByRole('treeitem', { name, exact: true })
  const branch = item('components')
  const child = item('Button.ts')

  await expect(branch).toHaveAttribute('aria-expanded', 'false')
  await expect(child).toHaveCount(0)
  await branch.focus()
  await page.keyboard.press('ArrowDown')
  await expect(item('App.ts')).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await expect(branch).toBeFocused()

  await page.keyboard.press('ArrowRight')
  await expect(branch).toHaveAttribute('aria-expanded', 'true')
  await expect(child).toHaveAttribute('aria-level', '3')
  await page.keyboard.press('ArrowRight')
  await expect(child).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(branch).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(branch).toHaveAttribute('aria-expanded', 'false')
  await expect(child).toHaveCount(0)
})

test('Sidebar disclosure hides and restores ordered navigation links', async ({
  page,
}) => {
  await page.goto('/docs/components/sidebar')
  const preview = page.locator(
    'section#nested-navigation [data-example-preview]',
  )
  const trigger = preview.getByRole('button', {
    name: 'Documentation',
    exact: true,
  })
  const submenu = preview.locator('[data-slot="sidebar-menu-sub"]')
  const links = submenu.getByRole('link')
  const labels = ['Introduction', 'Components', 'Changelog']
  const current = submenu.getByRole('link', { name: 'Components', exact: true })

  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  await expect(links).toHaveText(labels)
  await expect(current).toHaveAttribute('aria-current', 'page')

  await trigger.press('Enter')
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await expect(submenu).toHaveCount(0)
  await expect(trigger).toBeFocused()

  await trigger.press('Enter')
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  await expect(links).toHaveText(labels)
  await expect(current).toHaveAttribute('aria-current', 'page')
  await expect(preview.getByRole('tree')).toHaveCount(0)
})

test('Tree List moves whole branches and cancels a nesting draft', async ({
  page,
}) => {
  await page.goto('/docs/components/tree-list')
  const tree = page
    .getByRole('tree', { name: 'Project files', exact: true })
    .first()
  const item = (name: string) =>
    tree.getByRole('treeitem', { name, exact: true })
  const app = item('App.ts')
  await app.focus()
  await expect(app).toBeFocused()
  await page.keyboard.press('Shift+Space')
  await page.keyboard.press('ArrowRight')
  await expect(app).toHaveAttribute('aria-level', '3')
  await expect(item('Button.ts')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(app).toHaveAttribute('aria-level', '2')
  await expect(app).toBeFocused()
  await page.keyboard.press('Shift+Space')
  await page.keyboard.press('ArrowRight')
  await expect(app).toHaveAttribute('aria-level', '3')
  await page.keyboard.press('Enter')
  await expect(app).toBeFocused()
  await expect(app).toHaveAttribute('aria-level', '3')
})

test('Tree List accepts a mouse drop into another branch', async ({ page }) => {
  await page.goto('/docs/components/tree-list')
  const tree = page
    .getByRole('tree', { name: 'Project files', exact: true })
    .first()
  const row = (name: string) =>
    tree
      .getByRole('treeitem', { name, exact: true })
      .locator('[data-slot="tree-list-item"]')
      .first()
  await expect(row('App.ts')).toBeVisible()
  const source = (await row('App.ts').boundingBox())!
  const target = (await row('components').boundingBox())!
  await page.mouse.move(
    source.x + source.width / 2,
    source.y + source.height / 2,
  )
  await page.mouse.down()
  await page.mouse.move(
    target.x + target.width / 2,
    target.y + target.height / 2,
    { steps: 8 },
  )
  await page.mouse.up()
  await expect(
    tree.getByRole('treeitem', { name: 'App.ts', exact: true }),
  ).toHaveAttribute('aria-level', '3')
})

test('Tree List preserves inner focus through a mouse reorder', async ({
  page,
}) => {
  await page.goto('/docs/components/tree-list')
  const tree = page
    .getByRole('tree', { name: 'Project files', exact: true })
    .first()
  const item = (name: string) =>
    tree.getByRole('treeitem', { name, exact: true })
  const row = (name: string) =>
    item(name).locator('[data-slot="tree-list-item"]').first()
  const action = item('App.ts').locator('a[href]').first()

  // The press itself focuses the link after pointerdown, so the drag-start
  // sample — not the press-time one — must be what the drop restores.
  const source = (await action.boundingBox())!
  const target = (await row('components').boundingBox())!
  await page.mouse.move(
    source.x + source.width / 2,
    source.y + source.height / 2,
  )
  await page.mouse.down()
  await page.mouse.move(
    target.x + target.width / 2,
    target.y + target.height / 2,
    { steps: 8 },
  )
  await page.mouse.up()

  await expect(item('App.ts')).toHaveAttribute('aria-level', '3')
  await expect(item('App.ts').locator('a[href]').first()).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(item('index.ts')).toBeFocused()
  await item('App.ts').focus()
  await expect(item('App.ts')).toBeFocused()
})

test('Tree List keeps a sibling drop ordered after further mouse movement', async ({
  page,
}) => {
  await page.goto('/docs/components/tree-list')
  const tree = page
    .getByRole('tree', { name: 'Project files', exact: true })
    .first()
  const row = (name: string) =>
    tree
      .getByRole('treeitem', { name, exact: true })
      .locator('[data-slot="tree-list-item"]')
      .first()

  const source = (await row('App.ts').boundingBox())!
  const sibling = (await row('index.ts').boundingBox())!
  const x = source.x + source.width / 2
  await page.mouse.move(x, source.y + source.height / 2)
  await page.mouse.down()
  await page.mouse.move(x, sibling.y + sibling.height + 4, { steps: 8 })
  await page.mouse.move(x, sibling.y + sibling.height + 5, { steps: 2 })
  await page.mouse.up()
  const labels = await tree
    .getByRole('treeitem')
    .evaluateAll(rows =>
      rows
        .map(row => row.textContent?.trim())
        .filter((label): label is string => label !== undefined),
    )
  expect(labels.indexOf('index.ts')).toBeLessThan(labels.indexOf('App.ts'))
})

test('Tree List keeps plain clicks targeted inside reorderable rows', async ({
  page,
}) => {
  await page.goto('/docs/components/tree-list')
  const tree = page
    .getByRole('tree', { name: 'Project files', exact: true })
    .first()
  const row = tree
    .getByRole('treeitem', { name: 'index.ts', exact: true })
    .locator('[data-slot="tree-list-item"]')
    .first()

  await page.evaluate(() => {
    ;(window as Window & { clickTargetTag?: string }).clickTargetTag = 'LI'
    document.addEventListener(
      'click',
      event => {
        ;(window as Window & { clickTargetTag?: string }).clickTargetTag =
          event.target instanceof Element ? event.target.tagName : ''
      },
      { capture: true, once: true },
    )
  })
  const box = (await row.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await expect
    .poll(() =>
      page.evaluate(
        () => (window as Window & { clickTargetTag?: string }).clickTargetTag,
      ),
    )
    .not.toBe('LI')
})

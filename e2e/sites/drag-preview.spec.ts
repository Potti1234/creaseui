import { expect, test } from '@playwright/test'

test('drag preview escapes the modal, stays out of hit testing, and cleans up', async ({
  page,
}) => {
  await page.goto('/src/docs/examples/drag-preview/')
  await page.getByRole('button', { name: 'Open demo' }).click()
  const dialog = page.getByRole('dialog')
  const source = dialog.getByText('Drag this card', { exact: true })
  const card = dialog.locator('#source')
  const preview = page.locator('body > [data-drag-preview]')
  await expect(dialog).toBeVisible()
  const original = (await card.boundingBox())!
  const x = Math.round(original.x + 20)
  const y = Math.round(original.y + 20)
  const dx = Math.round((await dialog.boundingBox())!.width)
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 1, y + 1)
  await expect(preview).toHaveCount(0)
  await page.mouse.move(x + dx, y + 35)
  await expect(preview).toHaveCSS('translate', `${dx}px 35px`)
  await expect(preview).toHaveCSS('background-color', 'rgb(23, 77, 114)')
  await expect(preview).toHaveAttribute('aria-hidden', 'true')
  const paint = await preview.evaluate(el => {
    const { x, y, width, height } = el.getBoundingClientRect()
    const hit = document.elementFromPoint(x + 6, y + 6)
    return {
      rect: { x, y, width, height },
      inTopLayer: el.matches(':popover-open'),
      inert: el.hasAttribute('inert'),
      hitPreview: hit !== null && el.contains(hit),
      hasId: el.hasAttribute('id') || el.querySelector('[id]') !== null,
    }
  })
  expect(paint).toEqual({
    rect: { ...original, x: original.x + dx, y: original.y + 35 },
    inTopLayer: true,
    inert: true,
    hitPreview: false,
    hasId: false,
  })
  expect(await card.boundingBox()).toEqual(original)
  await expect(source).toBeVisible()
  await page.mouse.up()
  await expect(preview).toHaveCount(0)

  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + dx, y)
  await expect(preview).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(preview).toHaveCount(0)
  await expect(dialog).toBeVisible()
  await page.mouse.up()

  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + dx, y)
  await expect(preview).toBeVisible()
  await dialog.evaluate(el => {
    if (el instanceof HTMLDialogElement) el.close()
  })
  await expect(preview).toHaveCount(0)
  await page.mouse.up()
})

test('the Drag guide links to Drag Preview docs with a live example', async ({
  page,
}) => {
  await page.goto('/docs/behaviors/drag')
  await page.getByRole('link', { name: 'bindDragPreview', exact: true }).click()
  await expect(page).toHaveURL(/\/docs\/behaviors\/drag-preview$/u)
  await expect(
    page.getByRole('heading', { name: 'Drag Preview', exact: true }),
  ).toBeVisible()
  const example = page.frameLocator(
    'iframe[title="Drag a card outside a clipped panel"]',
  )
  await example.getByRole('button', { name: 'Open demo' }).click()
  await expect(
    example.getByRole('dialog', { name: 'Drag outside the frame' }),
  ).toBeVisible()

  const standalone = page.getByRole('link', {
    name: 'standalone example',
    exact: true,
  })
  await expect(standalone).toHaveAttribute(
    'href',
    '/src/docs/examples/drag-preview/',
  )
  await standalone.click()
  await expect(page.getByRole('button', { name: 'Open demo' })).toBeVisible()
})

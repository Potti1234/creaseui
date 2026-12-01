import assert from 'node:assert/strict'

import { chromium, type Locator, type Page } from 'playwright'

const baseUrl =
  process.argv.find(arg => arg.startsWith('--base-url='))?.slice(11) ??
  'http://127.0.0.1:5181'

const center = (target: Locator) =>
  target.evaluate(element =>
    element.scrollIntoView({ block: 'center', inline: 'center' }),
  )

const drag = async (page: Page, target: Locator, from: number, to: number) => {
  await center(target)
  const { x, y, width, height } = (await target.boundingBox())!
  const mid = y + height / 2
  await page.mouse.move(x + width * from, mid)
  await page.mouse.down()
  await page.mouse.move(x + width * to, mid, { steps: 12 })
  await page.mouse.up()
}

const touchDrag = async (
  page: Page,
  target: Locator,
  from: number,
  to: number,
) => {
  await center(target)
  const { x, y, width, height } = (await target.boundingBox())!
  const mid = Math.round(y + height / 2)
  const input = await page.context().newCDPSession(page)
  try {
    await input.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: Math.round(x + width * from), y: mid }],
    })
    for (let step = 1; step <= 8; step++) {
      await input.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [
          {
            x: Math.round(x + width * (from + ((to - from) * step) / 8)),
            y: mid,
          },
        ],
      })
    }
    await input.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: [],
    })
  } finally {
    await input.detach()
  }
}

const waitForRangeValue = (slider: Locator, value: number) =>
  slider.and(slider.page().locator(`[aria-valuenow="${value}"]`)).waitFor()

const exerciseIconLibraries = async (page: Page) => {
  const panel = page.locator('#create-customizer')
  await panel.getByRole('button', { name: 'Themes', exact: true }).click()
  const choices = panel.locator('[data-seg="Icons"]')
  for (const name of [
    'Hugeicons',
    'Tabler',
    'Phosphor',
    'Remixicon',
    'Lucide',
  ]) {
    await choices.getByRole('button', { name, exact: true }).click()
    const board = page.locator(
      `[data-create-board][data-icon-library="${name.toLowerCase()}"]`,
    )
    await board.waitFor()
    const icons = board.locator('.crease-preview-icon')
    assert.ok((await icons.count()) > 0)
    const missing = await icons.evaluateAll(wrappers =>
      wrappers
        .filter(wrapper => {
          const svg = wrapper.querySelector('svg')
          return (
            svg === null ||
            svg.hasAttribute('data-icon-missing') ||
            svg.querySelector('path, circle, rect, ellipse') === null ||
            getComputedStyle(svg).display === 'none'
          )
        })
        .map(
          wrapper =>
            wrapper
              .closest('button, [data-slot="empty-icon"]')
              ?.textContent?.trim() || wrapper.outerHTML,
        ),
    )
    assert.deepEqual(missing, [], `${name} preview icons`)
  }
  const board = page.locator('[data-create-board]')
  const toolbar = page.locator('[data-create-canvas-toolbar]')
  await toolbar.getByRole('button', { name: 'Dark', exact: true }).click()
  await board.and(page.locator('.dark')).waitFor()
  assert.equal(await board.locator('img[class*="lucide-"]').count(), 0)
  await toolbar.getByRole('button', { name: 'Auto', exact: true }).click()
}

const exerciseBoard = async (page: Page) => {
  await page.goto(`${baseUrl}/create`, { waitUntil: 'domcontentloaded' })
  const board = page.locator('[data-create-board]')
  await board.waitFor()
  assert.equal(await board.locator('[data-slot="card"]').count(), 37)

  await exerciseIconLibraries(page)

  const qr = board.getByRole('img', { name: /QR code linking/ })
  assert.ok(
    await qr.evaluate((image: HTMLImageElement) =>
      image.decode().then(() => image.naturalWidth > 0),
    ),
  )

  const payout = board.getByRole('slider', { name: 'Minimum Payout Amount' })
  await payout.press('ArrowRight')
  await waitForRangeValue(payout, 2550)
  await board.getByText('$2550.00', { exact: true }).waitFor()
  const currency = board.getByRole('combobox', { name: 'Preferred Currency' })
  await currency.click()
  await page.getByRole('option', { name: 'EUR — Euro', exact: true }).click()
  await board.getByText('€2550.00', { exact: true }).waitFor()

  const light = board.locator('#kitchen-island-enabled-control')
  const thumb = light.locator('[data-slot="switch-thumb"]')
  const onPosition = await thumb.evaluate(
    element => getComputedStyle(element).translate,
  )
  await light.click()
  await light.and(page.locator('[aria-checked="false"]')).waitFor()
  await page.waitForFunction(onPosition => {
    const thumb = document.querySelector(
      '#kitchen-island-enabled-control [data-slot="switch-thumb"]',
    )
    return thumb !== null && getComputedStyle(thumb).translate !== onPosition
  }, onPosition)
  const brightness = board.getByRole('slider', { name: 'Brightness' })
  assert.ok(await brightness.isDisabled())
  await light.press('Space')
  await light.and(page.locator('[aria-checked="true"]')).waitFor()
  await board.getByRole('button', { name: 'Dining', exact: true }).click()
  await waitForRangeValue(brightness, 50)
  const brightnessTrack = board.locator(
    '[data-slider-id="kitchen-island-brightness"] [data-slot="slider-track"]',
  )
  await drag(page, brightnessTrack, 0.5, 0.75)
  await waitForRangeValue(brightness, 75)
  await brightness.press('Home')
  await waitForRangeValue(brightness, 0)

  const statistics = board.locator('#preferences-public-statistics-control')
  await statistics.click()
  await statistics.and(page.locator('[aria-checked="false"]')).waitFor()
  await board.getByRole('button', { name: 'Reset', exact: true }).click()
  await statistics.and(page.locator('[aria-checked="true"]')).waitFor()
  await waitForRangeValue(brightness, 0)

  const shade = board.getByRole('slider', { name: 'Shade position' })
  await shade.press('End')
  await waitForRangeValue(shade, 100)
  await board
    .getByRole('button', { name: 'Closed', exact: true, pressed: true })
    .waitFor()
  await board.getByRole('button', { name: 'Half', exact: true }).click()
  await waitForRangeValue(shade, 50)

  const market = board.locator('#notification-settings-market')
  await center(market)
  await market.click()
  await market.and(page.locator('[aria-checked="true"]')).waitFor()
  await market.locator('[data-slot="checkbox-indicator"] svg').waitFor()
  const all = board.locator('#notification-settings-all')
  await all.click()
  await all.and(page.locator('[aria-checked="true"]')).waitFor()
  await board.getByRole('radio', { name: 'Bank Transfer' }).press('ArrowRight')
  await board.getByRole('radio', { name: 'PayPal', checked: true }).waitFor()
  assert.equal(await all.getAttribute('aria-checked'), 'true')

  const ticker = board.getByRole('combobox', { name: 'Ticker' })
  await ticker.click()
  await page.getByRole('option', { name: 'AAPL', exact: true }).click()
  await board
    .getByRole('img', { name: 'AAPL six-month price history' })
    .waitFor()
  const orderType = board.getByRole('combobox', { name: 'Order Type' })
  await orderType.click()
  await page.getByRole('option', { name: 'Limit Order', exact: true }).click()
  await orderType.getByText('Limit Order', { exact: true }).waitFor()
  await board.getByRole('tab', { name: 'General' }).press('ArrowRight')
  await board.getByRole('tab', { name: 'Billing', selected: true }).waitFor()
  await board
    .getByRole('tabpanel', { name: 'Billing' })
    .getByRole('button', { name: /cancel my subscription/ })
    .click()
  await board.getByText(/Go to Settings > Billing > Manage Plan/).waitFor()

  const menu = board.getByRole('button', {
    name: 'Actions for Blue Bottle Coffee',
  })
  await menu.press('Enter')
  await page.getByRole('menuitem', { name: 'View details' }).waitFor()
  await page.keyboard.press('Escape')
  await menu.and(page.locator('[aria-expanded="false"]')).waitFor()

  const calendar = board.locator('.create-board-calendar')
  const next = calendar.getByRole('button', { name: 'Next month' })
  const grid = calendar.getByRole('grid')
  const monthId = await grid.getAttribute('aria-labelledby')
  assert.ok(monthId)
  const previousMonth = await page.locator(`[id="${monthId}"]`).innerText()
  await next.click()
  await page.waitForFunction(
    ({ monthId, previousMonth }) =>
      document.getElementById(monthId)?.textContent !== previousMonth,
    { monthId, previousMonth },
  )
}

const exerciseComparison = async (page: Page) => {
  await page.goto(`${baseUrl}/#comparison`, { waitUntil: 'domcontentloaded' })
  const comparison = page.locator('#comparison')
  const slider = comparison.getByRole('slider')
  await slider.waitFor()
  const imageWidths = await comparison
    .locator('img')
    .evaluateAll(async elements =>
      Promise.all(
        elements.map(async element => {
          const image = element as HTMLImageElement
          await image.decode()
          return image.naturalWidth
        }),
      ),
    )
  assert.deepEqual(imageWidths, [3000, 3000])
  await slider.press('Home')
  await slider
    .and(page.locator('[aria-valuetext="0% CreaseUI, 100% shadcn/ui"]'))
    .waitFor()
  await slider.press('End')
  await slider
    .and(page.locator('[aria-valuetext="100% CreaseUI, 0% shadcn/ui"]'))
    .waitFor()
  await drag(page, comparison, 0.98, 0.35)
  await page.waitForFunction(() => {
    const region = document.getElementById('comparison')
    if (region === null) return false
    const position = parseFloat(
      region.style.getPropertyValue('--comparison-position'),
    )
    return position >= 32 && position <= 38
  })
}

const exerciseCanvases = async (page: Page) => {
  const toolbar = page.locator('[data-create-canvas-toolbar]')
  const panel = page.locator('#create-customizer')
  await toolbar.getByRole('button', { name: 'Blocks', exact: true }).click()
  await page.locator('[data-create-canvas="blocks"] iframe').last().waitFor()
  const board = page.frameLocator('iframe[title="Kanban board"]')
  const card = board.getByRole('button', {
    name: 'Usage analytics for admin roles',
  })
  await card.press('Space')
  await card.press('ArrowRight')
  const inProgress = board.getByRole('group', { name: 'In progress' })
  await inProgress
    .getByRole('button', { name: 'Usage analytics for admin roles' })
    .press('Enter')
  await toolbar.getByRole('button', { name: 'Dark', exact: true }).click()
  await board.locator('.block-showcase-page.dark').waitFor()
  await inProgress
    .getByRole('button', { name: 'Usage analytics for admin roles' })
    .waitFor()
  await toolbar.getByRole('button', { name: 'Auto', exact: true }).click()

  await toolbar.getByRole('button', { name: 'Type', exact: true }).click()
  const specimen = page.locator('.create-type-specimen')
  const heading = specimen.getByRole('heading', {
    name: 'Heading 1',
    exact: true,
  })
  await heading.waitFor()
  await panel.getByRole('button', { name: 'Type', exact: true }).click()
  await panel
    .getByRole('button', { name: 'Type', exact: true, pressed: true })
    .waitFor()
  const headingFont = panel.getByRole('combobox', { name: 'Heading font' })
  await headingFont.click()
  await page.getByRole('option', { name: 'Lora', exact: true }).click()
  await page.waitForFunction(() => {
    const h1 = document.querySelector('.create-type-specimen h1')
    return h1 !== null && getComputedStyle(h1).fontFamily.startsWith('Lora')
  })
  await panel.getByRole('combobox', { name: 'Font', exact: true }).click()
  await page
    .getByRole('option', { name: 'JetBrains Mono', exact: true })
    .click()
  await page.waitForFunction(() => {
    const specimen = document.querySelector('.create-type-specimen')
    return (
      specimen !== null &&
      getComputedStyle(specimen).fontFamily.includes('JetBrains Mono') &&
      [...document.querySelectorAll('style')].some(style =>
        style.textContent.includes('family=JetBrains+Mono:'),
      )
    )
  })

  await toolbar.getByRole('button', { name: 'Palette', exact: true }).click()
  await panel.getByRole('button', { name: 'Color', exact: true }).click()
  const palette = page.locator('.create-palette-specimen')
  const oldPrimary = await palette.evaluate(node =>
    getComputedStyle(node).getPropertyValue('--primary'),
  )
  await panel.getByRole('button', { name: /^Accent,/ }).click()
  const colorInput = page.locator(
    '[data-slot="color-picker-content"] [data-slot="color-picker-value"]',
  )
  await colorInput.fill('#375fd6')
  await colorInput.press('Enter')
  await page.waitForFunction(previous => {
    const current = document.querySelector('.create-palette-specimen')
    return (
      current !== null &&
      getComputedStyle(current).getPropertyValue('--primary') !== previous
    )
  }, oldPrimary)
  await page.keyboard.press('Escape')
}

const exerciseMobile = async (page: Page) => {
  await page.goto(`${baseUrl}/create`, { waitUntil: 'domcontentloaded' })
  const board = page.locator('[data-create-board]')
  await board.waitFor()
  const toolbar = page.locator('[data-create-canvas-toolbar]')
  const bounds = (await toolbar.boundingBox())!
  assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 391)
  const panel = page.locator('#create-customizer')
  await panel.waitFor({ state: 'hidden' })
  await toolbar.getByRole('button', { name: 'Theme', exact: true }).tap()
  await panel.waitFor()
  await toolbar.getByRole('button', { name: 'Close theme', exact: true }).tap()
  await panel.waitFor({ state: 'hidden' })

  for (const canvas of ['Type', 'Palette']) {
    await toolbar.getByRole('button', { name: canvas, exact: true }).tap()
    const stage = page.locator(`[data-create-canvas="${canvas.toLowerCase()}"]`)
    await stage.waitFor()
    assert.ok(
      await stage.evaluate(
        element => element.scrollWidth <= element.clientWidth + 1,
      ),
    )
  }

  await toolbar.getByRole('button', { name: 'Board', exact: true }).tap()
  await board.waitFor()

  const brightness = board.getByRole('slider', { name: 'Brightness' })
  const track = board.locator(
    '[data-slider-id="kitchen-island-brightness"] [data-slot="slider-track"]',
  )
  await touchDrag(page, track, 0.9, 0.35)
  await page.waitForFunction(() => {
    const value = Number(
      document
        .getElementById('kitchen-island-brightness-thumb')
        ?.getAttribute('aria-valuenow'),
    )
    return value >= 33 && value <= 37
  })
  assert.ok(await brightness.isEnabled())

  await page.goto(`${baseUrl}/#comparison`, { waitUntil: 'domcontentloaded' })
  const comparison = page.locator('#comparison')
  await touchDrag(page, comparison, 0.5, 0.75)
  await page.waitForFunction(() => {
    const position = parseFloat(
      document
        .getElementById('comparison')
        ?.style.getPropertyValue('--comparison-position') ?? '',
    )
    return position >= 72 && position <= 78
  })
}

const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  page.setDefaultTimeout(7500)
  page.setDefaultNavigationTimeout(30_000)
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await exerciseBoard(page)
  await exerciseCanvases(page)
  console.log('Create board controls passed')
  await exerciseComparison(page)
  await page.setViewportSize({ width: 390, height: 844 })
  await exerciseComparison(page)
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  mobile.setDefaultTimeout(7500)
  mobile.setDefaultNavigationTimeout(30_000)
  mobile.on('pageerror', error => errors.push(error.message))
  await exerciseMobile(mobile)
  assert.deepEqual(errors, [])
  console.log('Landing comparison and mobile touch checks passed')
} finally {
  await browser.close()
}

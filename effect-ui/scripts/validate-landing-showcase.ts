import assert from 'node:assert/strict'

import {
  chromium,
  type FrameLocator,
  type Locator,
  type Page,
} from 'playwright'

const baseUrl =
  process.argv.find(arg => arg.startsWith('--base-url='))?.slice(11) ??
  'http://127.0.0.1:5181'
const names = ['Dashboard', 'Inbox', 'Kanban', 'Checkout'] as const
type Name = (typeof names)[number]

const preview = async (page: Page, name: Name, click = true) => {
  const tab = page.locator('#showcase').getByRole('tab', { name, exact: true })
  if (click) await tab.click()
  await tab.and(page.locator('[aria-selected="true"]')).waitFor()
  const title = `${name} application preview`
  const frame = page.frameLocator(`iframe[title="${title}"]`)
  await frame.locator('.block-showcase-page').waitFor({ timeout: 15_000 })
  await page.waitForFunction(
    title => {
      const iframe = document.querySelector<HTMLIFrameElement>(
        `iframe[title="${title}"]`,
      )
      const root = iframe?.contentDocument?.documentElement
      const view = iframe?.contentWindow
      return (
        root !== undefined &&
        view != null &&
        root.scrollWidth <= view.innerWidth + 1 &&
        root.scrollHeight <= view.innerHeight + 1
      )
    },
    title,
    { timeout: 5_000 },
  )
  return frame
}

const dashboard = async (frame: FrameLocator) => {
  const table = frame.getByRole('table', { name: 'Document sections' })
  await table.waitFor()
  const targets = () =>
    table.locator('tbody tr td:nth-child(5)').allTextContents()
  const sort = table.getByRole('button', { name: 'Sort by Target' })
  assert.equal(await sort.locator('svg').count(), 1)
  await sort.click()
  await table.locator('[aria-sort="ascending"]').waitFor()
  assert.deepEqual(
    (await targets()).map(Number),
    [2, 10, 12, 18, 19, 20, 27, 29],
  )
  await sort.click()
  await table.locator('[aria-sort="descending"]').waitFor()
  assert.deepEqual(
    (await targets()).map(Number),
    [29, 27, 20, 19, 18, 12, 10, 2],
  )
  const selectAll = table.getByRole('checkbox').first()
  await selectAll.click()
  await selectAll.and(table.locator('[aria-checked="true"]')).waitFor()
  assert.equal(await table.getByRole('checkbox', { checked: true }).count(), 9)
  await selectAll.click()
  await selectAll.and(table.locator('[aria-checked="false"]')).waitFor()
  await frame.getByLabel('Rows per page', { exact: true }).selectOption('5')
  await frame.getByText('Page 1 of 2', { exact: true }).waitFor()
  await frame.getByRole('button', { name: 'Next', exact: true }).click()
  await frame.getByText('Page 2 of 2', { exact: true }).waitFor()
  assert.deepEqual((await targets()).map(Number), [12, 10, 2])
  await frame
    .getByRole('searchbox', { name: 'Filter sections' })
    .fill('Appendix')
  await table
    .getByRole('cell', { name: 'Appendix', exact: true })
    .first()
    .waitFor()
  assert.deepEqual((await targets()).map(Number), [12])
}

const inbox = async (frame: FrameLocator) => {
  const table = frame.getByRole('table', { name: 'Messages' })
  const selected = table.getByRole('checkbox', {
    name: 'Select Re: Q4 restock forecast',
    exact: true,
  })
  await selected.click()
  await selected.and(table.locator('[aria-checked="true"]')).waitFor()
  const selectAll = table.getByRole('checkbox', {
    name: 'Select all visible messages',
  })
  assert.equal(await selectAll.getAttribute('aria-checked'), 'mixed')
  await frame.getByRole('button', { name: 'Unread', exact: true }).click()
  await table
    .getByRole('button', { name: /Question about the trade program/ })
    .waitFor()
  assert.equal(await table.locator('tbody [role="checkbox"]').count(), 3)
  await selectAll.click()
  await selectAll.and(table.locator('[aria-checked="true"]')).waitFor()
  assert.equal(await table.getByRole('checkbox', { checked: true }).count(), 4)
  await frame
    .getByRole('button', { name: 'Archive selected', exact: true })
    .click()
  await table.getByText('No messages', { exact: true }).waitFor()
  await frame
    .getByRole('button', { name: 'Archive', exact: true })
    .last()
    .click()
  await table.getByRole('button', { name: /Deploy finished/ }).click()
  await frame
    .getByRole('heading', {
      name: 'Deploy finished: storefront v2.31',
      exact: true,
    })
    .waitFor()
  await frame
    .getByRole('textbox', { name: 'Reply', exact: true })
    .fill('Thanks for confirming the deploy.')
  await frame.getByRole('button', { name: 'Send reply', exact: true }).click()
  await frame
    .getByText('Thanks for confirming the deploy.', { exact: true })
    .waitFor()
}

const drag = async (page: Page, source: Locator, target: Locator) => {
  await source.scrollIntoViewIfNeeded()
  await target.scrollIntoViewIfNeeded()
  const from = (await source.boundingBox())!
  const to = (await target.boundingBox())!
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
  await page.mouse.down()
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 3, {
    steps: 12,
  })
  await page.mouse.up()
}

const kanban = async (frame: FrameLocator, page: Page, narrow = false) => {
  const lane = (name: string) => frame.getByRole('group', { name, exact: true })
  const title = 'Usage analytics for admin roles'
  const card = (name: string) =>
    lane(name).getByRole('button', { name: title, exact: true })
  if (!narrow) {
    const review = lane('Review')
    const emptyState = 'Empty state for archived projects'
    await drag(
      page,
      lane('Backlog').getByRole('button', { name: emptyState, exact: true }),
      review.getByRole('heading'),
    )
    await review
      .getByRole('button', { name: emptyState, exact: true })
      .waitFor()
    const progress = lane('In progress')
    await drag(page, card('Backlog'), progress.getByRole('heading'))
    await card('In progress').waitFor()
    const bulkImport = 'Bulk import wizard for inventory'
    await drag(
      page,
      lane('Backlog').getByRole('button', { name: bulkImport, exact: true }),
      progress.getByRole('heading'),
    )
    await progress
      .getByRole('button', { name: bulkImport, exact: true })
      .waitFor()
    assert.equal(await progress.locator('[data-transfer-key]').count(), 5)
    await drag(
      page,
      lane('Backlog').getByRole('button', { name: 'Reorder Backlog column' }),
      lane('Done').getByRole('heading', { name: 'Done' }),
    )
    await frame
      .locator('[data-kanban-lane]')
      .last()
      .and(lane('Backlog'))
      .waitFor()
    assert.deepEqual(
      await frame
        .locator('[data-kanban-lane]')
        .evaluateAll(nodes =>
          nodes.map(node => node.getAttribute('aria-label')),
        ),
      ['In progress', 'Review', 'Done', 'Backlog'],
    )
  } else {
    await card('Backlog').press('Space')
    await frame.locator('[data-transfer-key][aria-pressed="true"]').waitFor()
    await card('Backlog').press('ArrowRight')
    await card('In progress').and(frame.locator(':focus')).waitFor()
    await card('In progress').press('Escape')
    await card('Backlog').and(frame.locator(':focus')).waitFor()
  }
}

const checkoutHeader = async (frame: FrameLocator) => {
  const breadcrumb = frame.getByRole('navigation', { name: 'Breadcrumb' })
  await breadcrumb.getByText('Checkout', { exact: true }).waitFor()
  await frame
    .locator('header')
    .getByRole('button', { name: 'Toggle Sidebar', exact: true })
    .waitFor()
  assert.equal(
    await frame.locator('[data-showcase-block="checkout"] header').count(),
    0,
  )
}

const checkout = async (frame: FrameLocator) => {
  await checkoutHeader(frame)
  const form = frame.getByRole('form', { name: 'Demo checkout' })
  await form.getByRole('button', { name: 'Pay $268.40', exact: true }).click()
  await form
    .getByText('Enter a valid email address.', { exact: true })
    .waitFor()
  await form
    .getByRole('textbox', { name: 'Email', exact: true })
    .and(frame.locator(':focus'))
    .waitFor()
  assert.equal(
    await form
      .getByRole('textbox', { name: 'Email', exact: true })
      .getAttribute('aria-invalid'),
    'true',
  )
  await form.getByRole('radio', { name: 'Express', exact: true }).click()
  await form.getByRole('button', { name: 'Pay $272.40', exact: true }).waitFor()
  await form.getByRole('combobox', { name: 'Country', exact: true }).click()
  await frame.getByRole('option', { name: 'Canada', exact: true }).click()
  await form
    .getByRole('combobox', { name: 'Country', exact: true })
    .getByText('Canada')
    .waitFor()
  await form.getByRole('radio', { name: 'Store pickup', exact: true }).click()
  for (const [label, value] of [
    ['Email', 'example@example.com'],
    ['Card number', '4242 4242 4242 4242'],
    ['Expiry', '02/30'],
    ['CVC', '123'],
  ] as const) {
    await form.getByRole('textbox', { name: label, exact: true }).fill(value)
  }
  await form.getByRole('button', { name: 'Pay $260.40', exact: true }).click()
  await frame
    .getByRole('heading', { name: 'Demo order confirmed', exact: true })
    .waitFor()
}

const touchKanban = async (page: Page) => {
  const frame = await preview(page, 'Kanban')
  const title = 'Usage analytics for admin roles'
  const source = frame.getByRole('button', { name: title, exact: true })
  const review = frame.getByRole('group', { name: 'Review', exact: true })
  await source.scrollIntoViewIfNeeded()
  const box = (await source.boundingBox())!
  const x = Math.round(box.x + box.width / 2)
  const y = Math.round(box.y + box.height / 2)
  const session = await page.context().newCDPSession(page)
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x, y }],
  })
  const edge = page.viewportSize()!.height - 18
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [{ x, y: edge }],
  })
  await frame.locator('.showcase-kanban-ghost').waitFor()
  await page.waitForFunction(() => {
    const frame = document.querySelector<HTMLIFrameElement>(
      'iframe[title="Kanban application preview"]',
    )
    const lane = frame?.contentDocument?.querySelector(
      '[data-kanban-lane="review"]',
    )
    if (frame == null || lane == null) return false
    const top =
      frame.getBoundingClientRect().top + lane.getBoundingClientRect().top
    return top < innerHeight - 130
  })
  const drop = (await review.getByRole('heading').boundingBox())!
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [
      {
        x: Math.round(drop.x + drop.width / 2),
        y: Math.round(drop.y + drop.height / 2),
      },
    ],
  })
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  })
  await review.getByRole('button', { name: title, exact: true }).waitFor()
  await frame.locator('.showcase-kanban-ghost').waitFor({ state: 'detached' })
}

const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(7_500)
  page.setDefaultNavigationTimeout(30_000)
  await page.goto(`${baseUrl}/#showcase`, { waitUntil: 'domcontentloaded' })
  await dashboard(await preview(page, 'Dashboard', false))
  await inbox(await preview(page, 'Inbox'))
  await kanban(await preview(page, 'Kanban'), page)
  await checkout(await preview(page, 'Checkout'))
  console.log('Dashboard, Inbox, Kanban, and Checkout interactions passed')

  await page.setViewportSize({ width: 390, height: 844 })
  await page
    .locator('#showcase')
    .getByRole('tab', { name: 'Checkout' })
    .press('Home')
  await preview(page, 'Dashboard', false)
  await page
    .locator('#showcase')
    .getByRole('tab', { name: 'Dashboard' })
    .press('ArrowRight')
  await preview(page, 'Inbox', false)
  await kanban(await preview(page, 'Kanban'), page, true)
  await checkoutHeader(await preview(page, 'Checkout'))
  await page
    .locator('#showcase')
    .getByRole('link', { name: 'View code' })
    .click()
  await page.getByText('ShowcaseCheckout', { exact: false }).first().waitFor()
  assert.deepEqual(errors, [])
  console.log('Mobile frame sizing and keyboard navigation passed')

  const touch = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  touch.setDefaultTimeout(7_500)
  touch.setDefaultNavigationTimeout(30_000)
  touch.on('pageerror', error => errors.push(error.message))
  await touch.goto(`${baseUrl}/#showcase`, { waitUntil: 'domcontentloaded' })
  await touchKanban(touch)
  assert.deepEqual(errors, [])
  console.log('Mobile Kanban touch drag and edge scrolling passed')
} finally {
  await browser.close()
}

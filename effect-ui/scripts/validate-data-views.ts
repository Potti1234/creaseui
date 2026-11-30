import assert from 'node:assert/strict'

import { chromium, type Locator, type Page } from 'playwright'

const base =
  process.argv.find(arg => arg.startsWith('--base-url='))?.slice(11) ??
  'http://127.0.0.1:5181'
const openDocs = (page: Page, slug: string) =>
  page.goto(`${base}/docs/components/${slug}`, {
    waitUntil: 'domcontentloaded',
  })

const checkSelectionAlignment = async (root: Locator) => {
  const header = root.getByRole('checkbox', {
    name: 'Select all rows',
    exact: true,
  })
  const marker = root.locator('tbody tr[data-row-key] td:first-child').first()
  const row = marker.getByRole('checkbox', {
    name: 'Select row 1',
    exact: true,
  })
  const center = (control: Locator) =>
    control.evaluate(button => {
      const box = button.getBoundingClientRect()
      const cell = button.closest('td, th')!.getBoundingClientRect()
      const x = box.left + box.width / 2
      return {
        x,
        dx: x - (cell.left + cell.width / 2),
        dy: box.top + box.height / 2 - (cell.top + cell.height / 2),
      }
    })
  const assertCentered = async () => {
    const head = await center(header)
    const body = await center(row)
    assert.ok(
      Math.abs(head.dx) <= 1 && Math.abs(head.dy) <= 1,
      'Select-all checkbox should be centered',
    )
    assert.ok(
      Math.abs(body.dx) <= 1 && Math.abs(body.dy) <= 1,
      'Row checkbox should be centered',
    )
    assert.ok(
      Math.abs(head.x - body.x) <= 1,
      'Selection checkboxes should line up',
    )
  }
  const background = () =>
    row.evaluate(button => getComputedStyle(button).backgroundColor)
  await header.hover()
  assert.equal(await row.innerText(), '1')
  const restingBackground = await background()
  await assertCentered()

  const markerEdge = { x: 4, y: 4 }
  await marker.hover({ position: markerEdge })
  assert.notEqual(
    await background(),
    restingBackground,
    'Hovering the marker should reveal its checkbox',
  )
  await assertCentered()
  await marker.click({ position: markerEdge })
  assert.equal(await row.getAttribute('aria-checked'), 'true')
  assert.equal(await header.getAttribute('aria-checked'), 'mixed')

  await header.hover()
  assert.notEqual(
    await background(),
    restingBackground,
    'A selected checkbox should stay visible',
  )
  await assertCentered()
  await row.press('Space')
  assert.equal(await row.getAttribute('aria-checked'), 'false')
  await header.click()
  assert.equal(await row.getAttribute('aria-checked'), 'true')
  await header.click()
  assert.equal(await row.getAttribute('aria-checked'), 'false')
}

const checkGrid = async (page: Page, mobile = false) => {
  await openDocs(page, 'data-grid')
  const root = page.locator('.docs-hero [data-slot="data-grid"]')
  const viewport = root.locator('[data-slot="data-grid-viewport"]')
  const rows = root.locator('tbody tr[data-row-key]')
  const cell = (key: string, column: string) =>
    root.locator(`[data-grid-row="${key}"][data-grid-column="${column}"]`)
  const value = (key: string, column: string) =>
    cell(key, column).locator(':scope > div').first().innerText()
  const keys = () =>
    rows.evaluateAll(items =>
      items.map(item => item.getAttribute('data-row-key')),
    )
  const sort = async (
    column: string,
    action: 'Sort asc' | 'Sort desc' | 'Remove sort',
  ) => {
    await root
      .getByRole('button', { name: `${column} column menu`, exact: true })
      .click()
    const menu = root.getByRole('menu', {
      name: `${column} column menu`,
      exact: true,
    })
    await menu.getByText(action, { exact: true }).click()
    await menu.waitFor({ state: 'hidden' })
    await page.waitForFunction(
      element => element.scrollTop === 0,
      await viewport.elementHandle(),
    )
    await viewport.locator('tbody tr[data-index="0"][data-row-key]').waitFor()
  }

  await cell('p-1', 'name').waitFor()
  await checkSelectionAlignment(root)
  const initial = await keys()
  const start = await viewport.evaluate(element => ({
    client: element.clientWidth,
    scroll: element.scrollWidth,
    left: element.scrollLeft,
  }))
  assert.ok(
    start.scroll > start.client,
    'Wide grid should scroll within its viewport',
  )
  assert.ok(start.client <= (mobile ? 390 : 1280))
  const nearEdge = await viewport.evaluate(element => {
    const right = element.getBoundingClientRect().right
    return Array.from(
      element.querySelectorAll<HTMLButtonElement>('th button[aria-haspopup]'),
    )
      .filter(button => button.getBoundingClientRect().right <= right - 4)
      .at(-1)
      ?.getAttribute('aria-label')
  })
  assert.ok(nearEdge)
  await root.getByRole('button', { name: nearEdge, exact: true }).click()
  const edgeMenu = root.getByRole('menu', { name: nearEdge, exact: true })
  assert.equal(
    await viewport.evaluate(element => element.scrollWidth),
    start.scroll,
  )
  await edgeMenu.getByText('Sort asc', { exact: true }).click()
  await edgeMenu.waitFor({ state: 'hidden' })
  assert.equal(
    await viewport.evaluate(element => element.scrollLeft),
    start.left,
  )
  assert.ok(
    await viewport.evaluate(element => {
      const name = element
        .querySelector('[data-grid-column="name"]')
        ?.getBoundingClientRect()
      return (
        name !== undefined &&
        name.left >= element.getBoundingClientRect().left &&
        name.width > 0
      )
    }),
    'First data column remains visible',
  )

  await sort('Name', 'Sort asc')
  const name = root
    .getByRole('button', { name: 'Name column menu', exact: true })
    .locator('span.truncate')
  await page.waitForFunction(
    element => element.clientWidth >= element.scrollWidth,
    await name.elementHandle(),
  )
  await sort('Age', 'Sort asc')
  const ascending = await root
    .locator('[data-grid-column="age"] > div:first-child')
    .allTextContents()
  const ages = ascending.map(Number)
  assert.deepEqual(
    ages,
    [...ages].sort((a, b) => a - b),
  )
  await sort('Age', 'Sort desc')
  assert.deepEqual(
    (
      await root
        .locator('[data-grid-column="age"] > div:first-child')
        .allTextContents()
    ).map(Number),
    [...ages].reverse(),
  )
  await sort('Age', 'Remove sort')
  assert.deepEqual(await keys(), initial)

  const age = cell('p-1', 'age')
  await age.dblclick()
  const editor = root.getByRole('spinbutton', { name: 'Edit Age' })
  assert.equal(await editor.inputValue(), '36')
  await editor.fill('17')
  await editor.press('Enter')
  await root
    .getByRole('alert')
    .getByText('Enter a number from 18 to 100.')
    .waitFor()
  assert.equal(await value('p-1', 'age'), '36')
  await editor.press('Control+a')
  await editor.pressSequentially('3e')
  await editor.press('Enter')
  await root.getByRole('alert').waitFor()
  assert.equal(await value('p-1', 'age'), '36')
  await editor.press('Control+a')
  await editor.pressSequentially('37.5')
  assert.equal(await editor.inputValue(), '37.5')
  await editor.press('Enter')
  await editor.waitFor({ state: 'hidden' })
  assert.equal(await value('p-1', 'age'), '37.5')

  if (mobile) return
  await age.press('F2')
  await editor.fill('40')
  await editor.press('Escape')
  await editor.waitFor({ state: 'hidden' })
  assert.equal(await value('p-1', 'age'), '37.5')
  await age.press('Control+z')
  await age.getByText('36', { exact: true }).waitFor()
  await age.press('Control+y')
  await age.getByText('37.5', { exact: true }).waitFor()

  const salary = cell('p-1', 'salary')
  await salary.dblclick()
  const pay = root.getByRole('spinbutton', { name: 'Edit Salary' })
  await pay.fill('0')
  await root.getByRole('button', { name: 'Save', exact: true }).click()
  await pay.waitFor({ state: 'hidden' })
  assert.equal(await value('p-1', 'salary'), '0')
  await salary.dblclick()
  await pay.fill('')
  await pay.press('Tab')
  await pay.waitFor({ state: 'hidden' })
  assert.equal(await value('p-1', 'salary'), '')
  for (const [key, number] of [
    ['p-2', '10.9'],
    ['p-3', '10.12'],
  ] as const) {
    await cell(key, 'salary').dblclick()
    await pay.fill(number)
    await pay.press('Tab')
    await pay.waitFor({ state: 'hidden' })
    assert.equal(await value(key, 'salary'), number)
  }
  await sort('Salary', 'Sort asc')
  assert.deepEqual((await keys()).slice(0, 2), ['p-3', 'p-2'])
  assert.deepEqual(
    (await keys()).slice(-3),
    ['p-1', 'p-6', 'p-8'],
    'Empty numeric cells sort last',
  )

  await age.focus()
  await age.evaluate(element => {
    const data = new DataTransfer()
    data.setData('text/plain', '43\tupdated@example.com')
    element.dispatchEvent(
      new ClipboardEvent('paste', {
        bubbles: true,
        cancelable: true,
        clipboardData: data,
      }),
    )
  })
  await cell('p-1', 'email')
    .getByText('updated@example.com', { exact: true })
    .waitFor()
  assert.equal(await value('p-1', 'age'), '43')
  const rtl = page.locator('#rtl [data-slot="data-grid"]')
  assert.equal(await rtl.getAttribute('dir'), 'rtl')
  await checkSelectionAlignment(rtl)
  await rtl.getByRole('button', { name: 'Name column menu' }).click()
  await rtl
    .getByRole('menu', { name: 'Name column menu' })
    .getByText('Sort asc', { exact: true })
    .click()
  await rtl
    .getByRole('menu', { name: 'Name column menu' })
    .waitFor({ state: 'hidden' })
  assert.match(
    await rtl.locator('th[aria-sort="ascending"]').innerText(),
    /Name/,
  )
}

const checkTable = async (page: Page) => {
  await openDocs(page, 'data-table')
  const section = (id: string) =>
    page.locator(`#${id} [data-slot="data-table"]`)
  const basic = page.locator('.docs-hero [data-slot="data-table"]')
  const rows = (table: typeof basic) => table.locator('tbody tr[data-row-key]')
  const cells = (table: typeof basic) =>
    rows(table).evaluateAll(items =>
      items.map(item => [
        item.getAttribute('data-row-key'),
        ...Array.from(item.querySelectorAll('td'), cell => cell.textContent),
      ]),
    )
  const values = async (table: typeof basic) =>
    (await cells(table)).map(row => Number(row[4]?.replace('$', '')))
  const sort = (table: typeof basic, name: string, extend = false) =>
    table
      .getByRole('button', { name: `Sort by ${name}`, exact: true })
      .click({ modifiers: extend ? ['Shift'] : [] })
  const row = (table: typeof basic, key: string) =>
    table.locator(`tbody tr[data-row-key="${key}"]`)

  await rows(basic).first().waitFor()
  const initial = await cells(basic)
  await row(basic, '728ed52f').getByRole('checkbox').click()
  await sort(basic, 'Amount')
  assert.deepEqual(await values(basic), [75, 88, 100, 125, 250])
  assert.equal(
    await row(basic, '728ed52f').getAttribute('aria-selected'),
    'true',
  )
  await sort(basic, 'Amount')
  assert.deepEqual(await values(basic), [340, 250, 125, 100, 88])
  await sort(basic, 'Amount')
  assert.deepEqual(
    (await cells(basic)).map(([key, , ...data]) => [key, ...data]),
    initial.map(([key, , ...data]) => [key, ...data]),
  )

  const filter = section('filter-and-paginate')
  await filter.getByRole('button', { name: 'Next', exact: true }).click()
  assert.deepEqual(await values(filter), [88])
  await filter.getByPlaceholder('Filter payments…').fill('r@example.com')
  assert.deepEqual(await values(filter), [340])
  assert.match(await filter.innerText(), /Page 1 of 1/)
  await filter.getByPlaceholder('Filter payments…').fill('not present')
  assert.equal(await rows(filter).count(), 0)

  const server = section('server-owned-query')
  await sort(server, 'Amount')
  assert.deepEqual(await values(server), [48, 64, 75, 88, 99])
  await server.getByRole('button', { name: '3', exact: true }).click()
  assert.deepEqual(await values(server), [230, 250, 275, 320, 340])

  const faceted = section('faceted-filters')
  await sort(faceted, 'Status')
  await sort(faceted, 'Amount', true)
  await faceted
    .getByRole('button', { name: 'Sort columns', exact: true })
    .click()
  const popup = faceted.getByRole('dialog', {
    name: 'Sort columns',
    exact: true,
  })
  assert.equal(
    await popup.getByRole('combobox', { name: 'Sort column 2' }).inputValue(),
    'amount',
  )
  await popup.getByRole('button', { name: 'Move up' }).last().click()
  assert.equal(
    await popup.getByRole('combobox', { name: 'Sort column 1' }).inputValue(),
    'amount',
  )
  await popup
    .getByRole('combobox', { name: 'Sort direction 1' })
    .selectOption('desc')
  assert.deepEqual(await values(faceted), [410, 340, 320, 275, 250])
  await popup.getByRole('button', { name: 'Reset sort' }).click()
  assert.equal(await faceted.locator('th[aria-sort]').count(), 0)
  await page.keyboard.press('Escape')
  await faceted
    .getByRole('button', { name: 'Filter Amount', exact: true })
    .click()
  const range = faceted.getByRole('dialog', {
    name: 'Filter Amount',
    exact: true,
  })
  await range.getByRole('spinbutton', { name: 'Minimum' }).fill('200')
  await range.getByRole('spinbutton', { name: 'Maximum' }).fill('300')
  assert.deepEqual(await values(faceted), [250, 230, 275])
  await page.keyboard.press('Escape')
  await faceted
    .getByRole('button', { name: 'Filter Status', exact: true })
    .click()
  await faceted.getByRole('button', { name: 'Pending', exact: true }).click()
  assert.deepEqual(await values(faceted), [230, 275])
  await page.keyboard.press('Escape')

  const actions = section('row-action-menu')
  const editedRow = row(actions, '728ed52f')
  await editedRow.getByRole('button', { name: 'Actions for row 1' }).click()
  await editedRow.getByRole('button', { name: 'Edit', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Edit payment amount' })
  const amount = dialog.getByRole('textbox', { name: 'Amount (USD)' })
  assert.equal(await amount.inputValue(), '100.00')
  await amount.fill('3e')
  await dialog.getByRole('button', { name: 'Save amount' }).click()
  await dialog.getByRole('alert').waitFor()
  await amount.fill('75.25')
  await amount.press('Enter')
  await dialog.waitFor({ state: 'hidden' })
  assert.match(await editedRow.innerText(), /\$75\.25/)
  await sort(actions, 'Amount')
  assert.ok((await values(actions)).includes(75.25))
  assert.match(await editedRow.innerText(), /\$75\.25/)

  const bulk = section('bulk-actions')
  await bulk.getByRole('checkbox', { name: 'Select all rows' }).click()
  const bar = bulk.locator('[data-slot="data-table-actions"]')
  await bar
    .getByRole('combobox', { name: 'Set status' })
    .selectOption('processing')
  assert.ok((await cells(bulk)).every(row => row[2] === 'processing'))
  const csv = page.waitForEvent('download')
  await bar.getByRole('button', { name: 'Export CSV' }).click()
  assert.equal((await csv).suggestedFilename(), 'payments.csv')

  const rtl = section('rtl')
  assert.equal(await rtl.getAttribute('dir'), 'rtl')
  await sort(rtl, 'المبلغ')
  assert.deepEqual(await values(rtl), [75, 88, 100, 125, 250])
}

const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 920 } })
  page.setDefaultTimeout(7_000)
  page.setDefaultNavigationTimeout(30_000)
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await checkGrid(page)
  await checkTable(page)
  await page.setViewportSize({ width: 390, height: 844 })
  await checkGrid(page, true)
  assert.deepEqual(errors, [])
  console.log(`Validated Data Grid and Data Table interactions at ${base}`)
} finally {
  await browser.close()
}

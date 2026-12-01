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
const dateTimeSlugs = new Set([
  'calendar',
  'date-input',
  'date-picker',
  'date-range-input',
  'date-time-input',
  'time-input',
])

const mapPickers = new Map([
  [
    'map-styles',
    {
      section: 'basemap-styles',
      label: 'Map style',
      option: 'Dark',
      config: {
        styles: {
          light: 'https://tiles.openfreemap.org/styles/dark',
          dark: 'https://tiles.openfreemap.org/styles/dark',
        },
      },
    },
  ],
  [
    'map-localization',
    {
      section: 'localized-map',
      label: 'Map language',
      option: 'Deutsch',
      config: { language: 'de' },
    },
  ],
])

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

const pickTimeOption = async (
  page: Page,
  trigger: Locator,
  label: string,
  keyboard = false,
) => {
  if (keyboard) await trigger.press('ArrowDown')
  else await trigger.click()
  const list = page.getByRole('listbox')
  await list.getByRole('option', { name: label, exact: true }).click()
  await list.waitFor({ state: 'hidden' })
}

const validateCalendarTime = async (page: Page) => {
  const example = page.locator('#date-and-time-picker-6')
  const part = (name: string) =>
    example.getByRole('combobox', { name, exact: true })
  const startHour = part('Start Time, hour')
  const startMinute = part('Start Time, minute')
  const endHour = part('End Time, hour')
  const endMinute = part('End Time, minute')
  assert.equal(await startHour.innerText(), '10')
  assert.equal(await startMinute.innerText(), '30')
  assert.equal(await endHour.innerText(), '12')
  assert.equal(await endMinute.innerText(), '30')

  await pickTimeOption(page, startHour, '09')
  await pickTimeOption(page, startMinute, '45')
  await pickTimeOption(page, endMinute, '15')
  assert.equal(await startHour.innerText(), '09')
  assert.equal(await startMinute.innerText(), '45')
  assert.equal(await endHour.innerText(), '12')
  assert.equal(await endMinute.innerText(), '15')
  await example.getByRole('button', { name: /July 22, 2026$/ }).click()
  assert.equal(await startMinute.innerText(), '45')
  assert.equal(await endMinute.innerText(), '15')
}

const validateCalendarTimeTouch = async (url: string) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  try {
    await page.goto(`${url}#date-and-time-picker-6`, {
      waitUntil: 'domcontentloaded',
    })
    const hour = page.getByRole('combobox', {
      name: 'Start Time, hour',
      exact: true,
    })
    await hour.tap()
    const list = page.getByRole('listbox')
    await list.waitFor({ timeout: 5_000 })
    await page.waitForFunction(
      element => {
        const box = element.getBoundingClientRect()
        return box.top >= -1 && box.bottom <= innerHeight + 1
      },
      await list.elementHandle(),
      { timeout: 5_000 },
    )
    await list.getByRole('option', { name: '09', exact: true }).tap()
    await list.waitFor({ state: 'hidden' })
    assert.equal(await hour.innerText(), '09')
  } finally {
    await page.close()
  }
}

const validateDatePickerTime = async (page: Page) => {
  const example = page.locator('#time-picker-5')
  const hour = example.getByRole('combobox', {
    name: 'Time, hour',
    exact: true,
  })
  const minute = example.getByRole('combobox', {
    name: 'Time, minute',
    exact: true,
  })
  await pickTimeOption(page, hour, '14', true)
  await pickTimeOption(page, minute, '45')
  assert.equal(await hour.innerText(), '14')
  assert.equal(await minute.innerText(), '45')
}

const validateTimeInputPicker = async (page: Page) => {
  const part = (name: string) =>
    page.getByRole('combobox', { name, exact: true })
  const hour = part('Business hours, hour')
  await hour.click()
  const list = page.getByRole('listbox')
  assert.ok(
    await list.getByRole('option', { name: '08', exact: true }).isDisabled(),
  )
  await list.getByRole('option', { name: '09', exact: true }).click()
  await list.waitFor({ state: 'hidden' })
  const minute = part('Business hours, minute')
  await pickTimeOption(page, minute, '15')
  assert.equal(await hour.innerText(), '09')
  assert.equal(await minute.innerText(), '15')
  assert.ok(await part('Disabled picker, hour').isDisabled())
}

const validateTimeSuggestions = async (page: Page) => {
  const trigger = page.getByRole('combobox', { name: /time suggestions$/ })
  const timeInput = page
    .locator('[data-slot="time-input"]')
    .filter({ has: trigger })
  const input = timeInput.getByRole('textbox')
  await pickTimeOption(page, trigger, '2:30 PM')
  assert.equal(await input.inputValue(), '2:30 PM')
  await input.fill('15:45')
  await input.press('Enter')
  assert.equal(await input.inputValue(), '3:45 PM')
}

const validateToasts = async (page: Page) => {
  for (const [addLabel, limit] of [
    ['Add 6 toasts', 3],
    ['Add 6 expanded toasts', 3],
    ['Add 6 toasts with limit 5', 5],
  ] as const) {
    const add = page.getByRole('button', { name: addLabel, exact: true })
    const provider = page
      .locator('[data-slot="toast-provider"]')
      .filter({ has: add })
    const viewport = provider.locator('[data-slot="toast-viewport"]')
    const clear = provider.getByRole('button', {
      name: 'Clear toasts',
      exact: true,
    })
    const cards = viewport.locator('[data-slot="toast"]')
    const visible = viewport.locator(
      '[data-slot="toast"]:not([data-limited], [data-ending-style])',
    )
    const overflow = await viewport.evaluateHandle(element => {
      let max = 0
      const sampler = {
        sample() {
          if (getComputedStyle(element).overflowY === 'auto') {
            max = Math.max(max, element.scrollHeight - element.clientHeight)
          }
          frame = requestAnimationFrame(sampler.sample)
        },
      }
      let frame = requestAnimationFrame(sampler.sample)
      return () => {
        cancelAnimationFrame(frame)
        return max
      }
    })

    await add.click()
    await cards.nth(5).waitFor({ state: 'attached', timeout: 5_000 })
    assert.equal(await cards.count(), 6)
    assert.equal(await visible.count(), limit)
    const newest = viewport.getByRole('dialog', {
      name: 'Toast 6',
      exact: true,
    })
    await newest.getByRole('button', { name: 'Dismiss notification' }).click()
    await newest.waitFor({ state: 'detached', timeout: 5_000 })
    assert.equal(await cards.count(), 5)
    assert.equal(await visible.count(), limit)

    await clear.click()
    await cards.first().waitFor({ state: 'detached', timeout: 5_000 })
    await clear.click()
    await add.click()
    await viewport
      .getByRole('dialog', { name: 'Toast 12', exact: true })
      .waitFor()
    if (addLabel === 'Add 6 toasts') {
      // A closing backlog can be taller than the viewport even when the live stack fits.
      for (let batch = 0; batch < 11; batch += 1) await add.click()
      await cards.nth(71).waitFor({ state: 'attached', timeout: 5_000 })
      assert.equal(await visible.count(), limit)
    }
    await clear.click()
    await cards.first().waitFor({ state: 'detached', timeout: 5_000 })
    assert.equal(
      await overflow.evaluate(stop => stop()),
      0,
      `Transient scrollbar in ${addLabel}`,
    )
    await overflow.dispose()
  }
}

const validateToastPositions = async (page: Page) => {
  const example = page.locator('#position-6')
  for (const [label, position] of [
    ['Top Left', 'top-start'],
    ['Top Center', 'top-center'],
    ['Top Right', 'top-end'],
    ['Bottom Left', 'bottom-start'],
    ['Bottom Center', 'bottom-center'],
    ['Bottom Right', 'bottom-end'],
  ] as const) {
    await example.getByRole('button', { name: label, exact: true }).click()
    const viewport = example.locator(
      `[data-slot="toast-viewport"][data-position="${position}"]`,
    )
    await viewport
      .getByRole('dialog', { name: 'Event has been created' })
      .waitFor({ timeout: 5_000 })
    const { vertical, horizontal } = await viewport.evaluate(node => {
      const box = node.getBoundingClientRect()
      const inset = Number.parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      )
      return {
        vertical: {
          top: box.top - inset,
          bottom: innerHeight - box.bottom - inset,
        },
        horizontal: {
          start: box.left - inset,
          center: box.left + box.width / 2 - innerWidth / 2,
          end: innerWidth - box.right - inset,
        },
      }
    })
    const [edge, alignment] = position.split('-') as [
      keyof typeof vertical,
      keyof typeof horizontal,
    ]
    assert.ok(
      Math.abs(vertical[edge]) <= 1,
      `${label} should align to the ${edge} edge`,
    )
    assert.ok(
      Math.abs(horizontal[alignment]) <= 1,
      `${label} should align to ${alignment}`,
    )
    if (position === 'top-center') {
      assert.equal(
        await example
          .locator('[data-position="top-start"] [data-slot="toast"]')
          .count(),
        1,
      )
    }
  }
}

const openColorPicker = async (page: Page, trigger: Locator, touch = false) => {
  await trigger.scrollIntoViewIfNeeded()
  const frames = await trigger.evaluateHandle(anchor => {
    const anchorId = anchor.id
    const failures: string[] = []
    let painted = 0
    const initialPageWidth = document.documentElement.scrollWidth
    const frames = {
      sample() {
        const current = document.getElementById(anchorId)
        const panel = current?.parentElement?.querySelector(
          '[data-dialog-portal] [data-slot="color-picker-content"]',
        )
        if (current && panel) {
          const box = panel.getBoundingClientRect()
          const style = getComputedStyle(panel)
          if (
            box.width > 0 &&
            style.visibility === 'visible' &&
            Number(style.opacity) > 0
          ) {
            painted += 1
            const button = current.getBoundingClientRect()
            const gap = Math.min(
              Math.abs(box.top - button.bottom),
              Math.abs(button.top - box.bottom),
            )
            if (
              gap > 8 ||
              box.left < 0 ||
              box.right > innerWidth + 1 ||
              box.top < 0 ||
              box.bottom > innerHeight + 1
            ) {
              failures.push(
                'The picker painted outside the viewport or away from its trigger',
              )
            }
            if (
              panel.scrollWidth > panel.clientWidth + 1 ||
              style.scrollbarWidth !== 'none'
            ) {
              failures.push(
                'The picker has horizontal overflow or visible scrollbars',
              )
            }
          }
          if (document.documentElement.scrollWidth > initialPageWidth)
            failures.push('The picker widened the page')
        }
        frame = requestAnimationFrame(frames.sample)
      },
    }
    let frame = requestAnimationFrame(frames.sample)
    return {
      get painted() {
        return painted
      },
      stop() {
        cancelAnimationFrame(frame)
        return failures
      },
    }
  })

  if (touch) await trigger.tap()
  else await trigger.click()
  const panel = page.locator(
    '[data-dialog-portal] [data-slot="color-picker-content"]',
  )
  await panel.waitFor({ timeout: 5_000 })
  await page.waitForFunction(sample => sample.painted >= 2, frames, {
    timeout: 5_000,
  })
  const failures = await frames.evaluate(sample => sample.stop())
  await frames.dispose()
  assert.deepEqual(failures, [])
  return panel
}

const validateColorPicker = async (page: Page) => {
  const triggers = page.locator('[data-slot="color-picker-trigger"]:enabled')
  const swatch = triggers.first()
  const panel = await openColorPicker(page, swatch)
  await panel.getByRole('button', { name: 'Forest green' }).click()
  assert.equal(
    await panel.getByRole('textbox', { name: 'Color value' }).inputValue(),
    '#15803d',
  )
  const opacity = panel.getByRole('slider', { name: 'Opacity', exact: true })
  await opacity.press('Home')
  assert.equal(await opacity.inputValue(), '0')
  await opacity.press('End')
  assert.equal(await opacity.inputValue(), '100')
  assert.ok(
    await panel.evaluate(node => node.scrollWidth <= node.clientWidth + 1),
  )
  await page.keyboard.press('Escape')
  await panel.waitFor({ state: 'hidden' })

  const scrolled = triggers.nth(1)
  await page.setViewportSize({ width: 1280, height: 580 })
  const compact = await openColorPicker(page, scrolled)
  assert.ok(
    await compact.getByRole('textbox', { name: 'Color value' }).isVisible(),
  )

  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  try {
    await mobile.goto(page.url(), { waitUntil: 'domcontentloaded' })
    const button = mobile.locator('[data-slot="color-picker-trigger"]').nth(1)
    const picker = await openColorPicker(mobile, button, true)
    await picker.getByRole('button', { name: 'Rose pink' }).tap()
    assert.equal(
      await picker.getByRole('textbox', { name: 'Color value' }).inputValue(),
      '#be185d',
    )
  } finally {
    await mobile.close()
  }
}

const paymentLegends = ['Payment Method', 'Billing Address'] as const

const validateFieldLabelSpacing = async (
  page: Page,
  expectedLegends: readonly string[],
  root: Page | Locator = page,
) => {
  const stage = root.locator('.docs-example-stage')
  const legends = stage.locator('fieldset > legend')
  const labels = stage.locator(
    '[data-slot="field"][data-layout="vertical"] > [data-slot="field-label"]',
  )
  await legends.first().waitFor()
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 900 })
    const measured = await legends.evaluateAll(elements =>
      elements.flatMap(legend => {
        const description = legend.nextElementSibling
        if (!description?.matches('p')) return []
        return [
          {
            name: legend.textContent,
            gap:
              description.getBoundingClientRect().top -
              legend.getBoundingClientRect().bottom,
          },
        ]
      }),
    )
    for (const name of expectedLegends) {
      assert.ok(
        measured.some(fieldset => fieldset.name === name),
        `Missing ${name} fieldset`,
      )
    }
    for (const { name, gap } of measured) {
      assert.ok(
        gap >= 0,
        `${name} overlaps its description at ${width}px by ${-gap}px`,
      )
    }
    const labelGaps = await labels.evaluateAll(elements =>
      elements.map(label => ({
        name: label.textContent,
        gap:
          label.nextElementSibling!.getBoundingClientRect().top -
          label.getBoundingClientRect().bottom,
      })),
    )
    assert.ok(labelGaps.length > 0)
    for (const { name, gap } of labelGaps) {
      assert.ok(
        gap >= 0,
        `${name} overlaps its control at ${width}px by ${-gap}px`,
      )
    }
  }
}

const validatePaymentAlignment = async (page: Page) => {
  const forms = page.getByRole('form', {
    name: /^(Payment Method|طريقة الدفع)$/,
  })
  const checkRows = async () => {
    const rows = await forms.evaluateAll(elements =>
      elements.map(form =>
        [
          ...form.querySelectorAll(
            '[data-slot="select-trigger"], input[id$="-cvv"]',
          ),
        ].map(control => {
          const { top, height, width } = control.getBoundingClientRect()
          const column = control
            .closest('[data-slot="field"]')!
            .getBoundingClientRect()
          const value = control.querySelector('[data-slot="select-value"]')
          return {
            top,
            height,
            width,
            columnWidth: column.width,
            clippedText: value ? value.scrollWidth - value.clientWidth : 0,
            fontSize: getComputedStyle(control).fontSize,
          }
        }),
      ),
    )
    assert.equal(rows.length, 2)
    for (const row of rows) {
      assert.equal(row.length, 3)
      const [month] = row
      assert.ok(month)
      for (const control of row) {
        assert.ok(
          Math.abs(control.top - month.top) < 1,
          'Month, Year, and CVV should line up',
        )
        assert.equal(control.height, month.height)
        assert.equal(control.fontSize, month.fontSize)
        assert.ok(Math.abs(control.width - control.columnWidth) < 1)
        assert.ok(control.clippedText <= 1)
      }
    }
  }

  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 900 })
    await checkRows()
  }
  await forms
    .first()
    .getByText('Month', { exact: true })
    .evaluate(label => {
      label.textContent = 'Expiration month'
    })
  await checkRows()
}

const validateFieldReset = async (page: Page) => {
  for (const [
    formLabel,
    cancelLabel,
    submitLabel,
    monthLabel,
    yearLabel,
    shippingLabel,
  ] of [
    [
      'Payment Method',
      'Cancel',
      'Submit',
      'Month',
      'Year',
      'Same as shipping address',
    ],
    ['طريقة الدفع', 'إلغاء', 'إرسال', 'الشهر', 'السنة', 'نفس عنوان الشحن'],
  ] as const) {
    const form = page.getByRole('form', { name: formLabel, exact: true })
    const textboxes = form.getByRole('textbox')
    const month = form.getByRole('combobox', { name: monthLabel })
    const year = form.getByRole('combobox', { name: yearLabel })
    const shipping = form.getByRole('checkbox', { name: shippingLabel })
    const status = form.getByRole('status')
    const editAndSubmit = async () => {
      for (const [index, value] of [
        'Ada Lovelace',
        '4242424242424242',
        '123',
        'Deliver on Friday',
      ].entries()) {
        await textboxes.nth(index).fill(value)
      }
      await month.click()
      await form.getByRole('option', { name: '02', exact: true }).click()
      await year.click()
      await form.getByRole('option', { name: '2029', exact: true }).click()
      await shipping.click()
      assert.equal(await month.innerText(), '02')
      assert.equal(await year.innerText(), '2029')
      assert.equal(await shipping.getAttribute('aria-checked'), 'false')
      await form.getByRole('button', { name: submitLabel, exact: true }).click()
      await status.waitFor({ timeout: 5_000 })
    }
    const assertReset = async () => {
      await status.waitFor({ state: 'hidden', timeout: 5_000 })
      const values = await textboxes.evaluateAll(elements =>
        elements.map(
          element => (element as HTMLInputElement | HTMLTextAreaElement).value,
        ),
      )
      assert.deepEqual(values, ['', '', '', ''])
      assert.equal(await month.innerText(), 'MM')
      assert.equal(await year.innerText(), 'YYYY')
      assert.equal(await shipping.getAttribute('aria-checked'), 'true')
    }

    await editAndSubmit()
    await form
      .getByRole('button', { name: cancelLabel, exact: true })
      .press('Enter')
    await assertReset()
    await editAndSubmit()
    await form.evaluate(element => (element as HTMLFormElement).reset())
    await assertReset()
  }

  const profile = page.getByRole('group', { name: 'Profile', exact: true })
  const name = profile.getByRole('textbox', { name: 'Name', exact: true })
  await name.fill('Ada')
  await profile.getByRole('button', { name: 'Cancel', exact: true }).click()
  assert.equal(await name.inputValue(), '')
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

const validateMultiSelectorChecks = async (page: Page) => {
  for (const [section, label] of [
    ['.docs-hero', 'Name'],
    ['#bottom-sheet-6', 'Design'],
  ]) {
    await page
      .locator(`${section} [data-slot="multi-selector-trigger"]`)
      .click({ timeout: 5_000 })
    const option = page.getByRole('option', { name: label, exact: true })
    const square = option.locator('[data-slot="multi-selector-check"]')
    const glyph = square.locator('svg[aria-hidden="true"]')
    await square.waitFor({ timeout: 5_000 })
    const idleFill = await square.evaluate(
      element => getComputedStyle(element).backgroundColor,
    )
    assert.equal(await square.locator('svg').count(), 0)

    await option.click({ timeout: 5_000 })
    await glyph.waitFor({ timeout: 5_000 })
    assert.equal(await option.getAttribute('aria-selected'), 'true')
    assert.equal(await option.textContent(), label)
    const { boxSize, iconSize, offset, fill, color, stroke } =
      await glyph.evaluate(icon => {
        const square = icon.closest('[data-slot="multi-selector-check"]')!
        const box = square.getBoundingClientRect()
        const mark = icon.getBoundingClientRect()
        const { backgroundColor, color } = getComputedStyle(square)
        return {
          boxSize: [box.width, box.height],
          iconSize: [mark.width, mark.height],
          offset: [
            mark.left + mark.width / 2 - box.left - box.width / 2,
            mark.top + mark.height / 2 - box.top - box.height / 2,
          ],
          fill: backgroundColor,
          color,
          stroke: getComputedStyle(icon).stroke,
        }
      })
    assert.deepEqual(boxSize, [16, 16])
    assert.deepEqual(iconSize, [14, 14])
    assert.ok(offset.every(delta => Math.abs(delta) < 1))
    assert.notEqual(fill, idleFill)
    assert.equal(stroke, color)

    await option.click({ timeout: 5_000 })
    await glyph.waitFor({ state: 'detached', timeout: 5_000 })
    assert.equal(await option.getAttribute('aria-selected'), 'false')
    if (section === '.docs-hero') {
      await page.keyboard.press('Escape')
    } else {
      await page.getByRole('button', { name: 'Done', exact: true }).click()
    }
    await option.waitFor({ state: 'hidden', timeout: 5_000 })
  }
}

const validateSliderCrossing = async (page: Page) => {
  for (const [label, moves] of [
    [
      'range',
      [
        [0, 80, 24, [50, 80]],
        [1, 10, 24, [10, 50]],
      ],
    ],
    [
      'multi',
      [
        [0, 90, 1, [20, 70, 90]],
        [2, 10, 1, [10, 20, 70]],
        [1, 90, 24, [10, 70, 90]],
      ],
    ],
  ] as const) {
    const slider = page.getByRole('group', { name: label, exact: true })
    const thumbs = slider.locator('[data-slot="slider-thumb"]')
    const inputs = slider.getByRole('slider')
    const track = slider.locator('[data-slot="slider-track"]')
    const fill = slider.locator('[data-slot="slider-range"]')
    for (const [index, target, steps, expected] of moves) {
      const thumb = thumbs.nth(index)
      await thumb.scrollIntoViewIfNeeded({ timeout: 5_000 })
      const bounds = (await track.boundingBox())!
      const dot = (await thumb.boundingBox())!
      await page.mouse.move(dot.x + dot.width / 2, dot.y + dot.height / 2)
      await page.mouse.down()
      await track
        .and(slider.locator('[data-dragging]'))
        .waitFor({ timeout: 5_000 })
      await page.mouse.move(
        bounds.x + (bounds.width * target) / 100,
        bounds.y + bounds.height / 2,
        { steps },
      )
      await page.mouse.up()
      await track.and(slider.locator('[data-dragging]')).waitFor({
        state: 'hidden',
        timeout: 5_000,
      })
      assert.deepEqual(
        await inputs.evaluateAll(elements =>
          elements.map(element =>
            Number(element.getAttribute('aria-valuenow')),
          ),
        ),
        expected,
      )
      assert.deepEqual(
        await fill.evaluate(element => {
          const style = (element as HTMLElement).style
          return [
            Number.parseFloat(
              style.getPropertyValue('--slider-indicator-start'),
            ),
            Number.parseFloat(
              style.getPropertyValue('--slider-indicator-size'),
            ),
          ]
        }),
        [expected[0], expected[expected.length - 1]! - expected[0]],
      )
    }
  }
}

const validateConnect = async (page: Page) => {
  const example = page.locator('.docs-hero')
  const board = example.locator('[data-slot="connect"]')
  const draft = board.locator('[data-slot="connect-draft"]')
  const edges = board.locator('[data-slot="connect-edge"]')
  const port = (name: string) =>
    board.getByRole('button', { name, exact: true })
  const count = (value: number) =>
    example
      .getByText(`Saved connections: ${value}`, { exact: true })
      .waitFor({ timeout: 5_000 })
  const center = async (locator: Locator) => {
    const box = (await locator.boundingBox({ timeout: 5_000 }))!
    return [box.x + box.width / 2, box.y + box.height / 2] as const
  }
  const finishDrag = async (from: Locator, to: Locator, snaps: boolean) => {
    await board.scrollIntoViewIfNeeded({ timeout: 5_000 })
    await page.mouse.move(...(await center(from)))
    await page.mouse.down()
    await draft.waitFor({ state: 'attached', timeout: 5_000 })
    await page.mouse.move(...(await center(board)), { steps: 5 })
    await page.waitForFunction(
      () => {
        const draft = document.querySelector(
          '.docs-hero [data-slot="connect-draft"]',
        )
        return (
          Math.abs(Number.parseFloat(draft?.getAttribute('x2') ?? '') - 50) < 1
        )
      },
      undefined,
      { timeout: 5_000 },
    )
    await page.mouse.move(...(await center(to)), { steps: 5 })
    if (snaps)
      await to
        .and(board.locator('[data-connect="Target"]'))
        .waitFor({ timeout: 5_000 })
    await page.mouse.up()
    await draft.waitFor({ state: 'detached', timeout: 5_000 })
  }

  const prompt = port('prompt out')
  const context = port('context out')
  const answer = port('answer in')
  await count(0)
  await finishDrag(prompt, context, false)
  await count(0)
  await finishDrag(prompt, answer, true)
  await count(1)
  assert.equal(await edges.count(), 1)
  await finishDrag(prompt, answer, true)
  await count(1)
  assert.equal(await edges.count(), 1)

  await context.press('Enter')
  await draft.waitFor({ state: 'attached', timeout: 5_000 })
  await context.press('ArrowRight')
  const summary = port('summary in')
  await summary
    .and(board.locator('[data-connect="Target"]'))
    .waitFor({ timeout: 5_000 })
  await context.press('ArrowUp')
  await answer
    .and(board.locator('[data-connect="Target"]'))
    .waitFor({ timeout: 5_000 })
  await context.press('Escape')
  await draft.waitFor({ state: 'detached', timeout: 5_000 })
  await count(1)
  await context.press('Enter')
  await draft.waitFor({ state: 'attached', timeout: 5_000 })
  await context.press('Tab')
  await draft.waitFor({ state: 'detached', timeout: 5_000 })
  assert.ok(
    await answer.evaluate(element => element === document.activeElement),
  )
  await context.press('Space')
  await context.press('ArrowRight')
  await context.press('Enter')
  await count(2)
  assert.equal(await edges.count(), 2)
  assert.equal(await board.locator('[data-connect]').count(), 0)
}

const validateSidebarAlignment = async (page: Page) => {
  const sidebar = page.locator('.docs-hero [data-slot="sidebar-wrapper"]')
  const toggle = sidebar.locator('[data-slot="sidebar-trigger"]')
  const panel = sidebar.locator('[data-slot="sidebar"][data-icon-only]')
  const aligned = async (row: Locator, icons: string, axis: 'x' | 'y') => {
    const offsets = await row.evaluate(
      (element, { icons, axis }) => {
        const row = element.getBoundingClientRect()
        return Array.from(element.querySelectorAll(icons))
          .filter(icon => icon.getClientRects().length > 0)
          .map(icon => {
            const rect = icon.getBoundingClientRect()
            return axis === 'x'
              ? rect.x + rect.width / 2 - row.x - row.width / 2
              : rect.y + rect.height / 2 - row.y - row.height / 2
          })
      },
      { icons, axis },
    )
    assert.ok(offsets.length > 0)
    assert.ok(
      offsets.every(offset => Math.abs(offset) < 1),
      `${icons} offsets on ${axis}: ${offsets.join(', ')}`,
    )
  }

  await aligned(toggle.locator('..'), '[data-slot="sidebar-trigger"] svg', 'y')
  await toggle.click({ timeout: 5_000 })
  await panel.waitFor({ timeout: 5_000 })
  await aligned(toggle.locator('..'), '[data-slot="sidebar-trigger"] svg', 'y')
  await aligned(panel, '[data-slot="sidebar-header"] .place-items-center', 'x')
  await aligned(panel, '[data-slot="sidebar-menu-button"] svg', 'x')
  await toggle.click({ timeout: 5_000 })
  await panel.waitFor({ state: 'detached', timeout: 5_000 })

  const disclosure = page.getByRole('button', {
    name: 'Documentation',
    exact: true,
  })
  for (const open of [true, false]) {
    await disclosure
      .and(page.locator(`[aria-expanded="${open}"]`))
      .waitFor({ timeout: 5_000 })
    await aligned(disclosure, 'svg', 'y')
    await disclosure.click({ timeout: 5_000 })
  }
  await disclosure
    .and(page.locator('[aria-expanded="true"]'))
    .waitFor({ timeout: 5_000 })
}

const validateMobileNavAlignment = async (page: Page) => {
  await page.setViewportSize({ width: 390, height: 800 })
  const hero = page.locator('.docs-hero [data-slot="mobile-nav-toggle"]')
  const end = page.getByRole('button', { name: 'Open settings', exact: true })
  const titleless = page
    .locator('.docs-example-section')
    .filter({
      has: page.getByRole('heading', {
        name: 'MobileNav — Without Title',
        exact: true,
      }),
    })
    .locator('[data-slot="mobile-nav-toggle"]')
  const popup = page.locator('[data-slot="mobile-nav-content"]')
  const body = popup.locator('[data-slot="mobile-nav-body"]')
  for (const [trigger, label] of [
    [hero, 'Dashboard'],
    [end, 'General'],
    [titleless, 'Dashboard'],
  ] as const) {
    await trigger.click({ timeout: 5_000 })
    const firstLink = popup.getByRole('link', { name: label, exact: true })
    await firstLink.waitFor({ timeout: 5_000 })
    const offset = await firstLink.evaluate(link => {
      const panel = link.closest('[data-slot="mobile-nav-content"]')!
      const pane = panel.getBoundingClientRect()
      return {
        top: pane.top,
        bottom: pane.bottom,
        linkTop: link.getBoundingClientRect().top - pane.top,
      }
    })
    assert.ok(Math.abs(offset.top) < 1)
    assert.ok(Math.abs(offset.bottom - 800) < 1)
    assert.ok(
      offset.linkTop < 120,
      `First navigation link starts ${offset.linkTop}px from the top`,
    )

    if (trigger === hero) {
      await page.setViewportSize({ width: 390, height: 250 })
      const scroll = await body.evaluate(element => {
        element.scrollTop = element.scrollHeight
        return element.scrollTop
      })
      assert.ok(scroll > 0, 'Navigation links can scroll on a short screen')
      await page.setViewportSize({ width: 390, height: 800 })
    }

    await page.keyboard.press('Escape')
    await popup.waitFor({ state: 'hidden', timeout: 5_000 })
  }
}

const validateNavigationMenu = async (page: Page) => {
  const timeout = 5_000
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  const menuIn = (scope: Locator) =>
    scope.locator('[data-slot="navigation-menu"]')
  const section = (name: string) =>
    page.locator('.docs-example-section').filter({
      has: page.getByRole('heading', { name, exact: true }),
    })
  const hero = page.locator('.docs-hero')
  const semantic = section('Semantic links')
  const responsive = section('Responsive fallback')
  const rtl = section('RTL')
  const documentLoads: string[] = []
  page.on('request', request => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame())
      documentLoads.push(request.url())
  })
  const locationState = () =>
    page.evaluate(() => ({
      url: window.location.href,
      scrollY: window.scrollY,
      document: performance.timeOrigin,
      historySize: window.history.length,
    }))
  for (const example of [hero, semantic, responsive, rtl]) {
    const menu = menuIn(example)
    for (const link of await menu.getByRole('link').all()) {
      await link.scrollIntoViewIfNeeded({ timeout })
      const before = await locationState()
      await link.click({ timeout })
      await link.and(menu.locator('[aria-current="page"]')).waitFor({ timeout })
      assert.deepEqual(await locationState(), before)
      assert.equal(await menu.locator('[aria-current="page"]').count(), 1)
    }
  }
  await semantic
    .getByRole('button', { name: 'Reflect external route' })
    .click({ timeout })
  await menuIn(semantic)
    .getByRole('link', { name: 'Home', exact: true })
    .and(semantic.locator('[aria-current="page"]'))
    .waitFor({ timeout })

  const disclosure = section('Popover disclosure')
  const menu = menuIn(disclosure)
  const trigger = menu.getByRole('button', { name: 'Products', exact: true })
  const popup = page.locator('[data-slot="navigation-menu-content"]')
  const open = trigger.and(menu.locator('[aria-expanded="true"]'))
  const waitForDisclosure = async (action: string) => {
    try {
      await open.waitFor({ timeout })
    } catch (error) {
      throw new Error(`Products did not open after ${action}`, { cause: error })
    }
  }
  const layout = () => Promise.all([menu.boundingBox(), trigger.boundingBox()])
  await page.mouse.move(8, 96)
  await trigger.evaluate(element => element.scrollIntoView({ block: 'center' }))
  const closedLayout = await layout()
  const beforeHover = await locationState()
  await trigger.hover({ timeout })
  await waitForDisclosure('hover')
  const reports = popup.getByRole('link', { name: 'Reports', exact: true })
  await reports.waitFor({ timeout })
  assert.ok(await trigger.getAttribute('id'))
  assert.equal(
    await popup.getAttribute('aria-labelledby'),
    await trigger.getAttribute('id'),
  )
  assert.deepEqual(await layout(), closedLayout)
  await reports.click({ timeout })
  await popup.waitFor({ state: 'detached', timeout })
  assert.deepEqual(await layout(), closedLayout)
  assert.deepEqual(await locationState(), beforeHover)

  await trigger.press('Enter', { timeout })
  await waitForDisclosure('Enter')
  const analytics = popup.getByRole('link', { name: 'Analytics', exact: true })
  await analytics.and(page.locator(':focus')).waitFor({ timeout })
  assert.equal(await reports.getAttribute('aria-current'), 'page')
  await page.keyboard.press('Escape')
  await popup.waitFor({ state: 'detached', timeout })
  await trigger.and(page.locator(':focus')).waitFor({ timeout })
  const beforePress = await locationState()
  await trigger.click({ timeout })
  await waitForDisclosure('click')
  await analytics.press('Enter', { timeout })
  await popup.waitFor({ state: 'detached', timeout })
  assert.deepEqual(await locationState(), beforePress)

  await page.setViewportSize({ width: 390, height: 800 })
  const list = (example: Locator) =>
    menuIn(example).locator('[data-slot="navigation-menu-list"]')
  assert.equal(
    await list(responsive).evaluate(
      node => getComputedStyle(node).flexDirection,
    ),
    'column',
  )
  assert.equal(
    await list(rtl).evaluate(node => getComputedStyle(node).direction),
    'rtl',
  )
  assert.ok(
    await menuIn(rtl).evaluate(node => node.scrollWidth > node.clientWidth),
  )
  await list(rtl)
    .getByRole('link', { name: 'Home', exact: true })
    .press('ArrowLeft', { timeout })
  await list(rtl)
    .getByRole('link', { name: 'Products', exact: true })
    .and(page.locator(':focus'))
    .waitFor({ timeout })
  await trigger.evaluate(element => element.scrollIntoView({ block: 'center' }))
  await trigger.click({ timeout })
  await waitForDisclosure('click on a narrow screen')
  await analytics.waitFor({ timeout })
  await page.waitForFunction(
    () => {
      const flyout = document.querySelector(
        '[data-slot="navigation-menu-content"]',
      )
      if (flyout === null) return false
      const box = flyout.getBoundingClientRect()
      return (
        box.width > 0 &&
        box.left >= 0 &&
        box.right <= window.innerWidth &&
        box.top >= 0 &&
        box.bottom <= window.innerHeight
      )
    },
    undefined,
    { timeout },
  )
  const beforeOutsidePress = await locationState()
  await page.mouse.click(8, 96)
  await popup.waitFor({ state: 'detached', timeout })
  assert.deepEqual(await locationState(), beforeOutsidePress)
  assert.deepEqual(documentLoads, [])
}

const validatePagination = async (page: Page) => {
  const timeout = 5_000
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  const example = (name: string) =>
    page.locator('.docs-example-section').filter({
      has: page.getByRole('heading', { name, exact: true }),
    })
  const documentLoads: string[] = []
  page.on('request', request => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame())
      documentLoads.push(request.url())
  })
  const locationState = () =>
    page.evaluate(() => ({
      url: window.location.href,
      top: window.scrollY,
      timeOrigin: performance.timeOrigin,
      historySize: window.history.length,
    }))
  const activate = async (
    button: Locator,
    expected: Locator,
    key?: 'Enter' | 'Space',
  ) => {
    await button.evaluate(
      element => element.scrollIntoView({ block: 'center' }),
      undefined,
      { timeout },
    )
    const before = await locationState()
    if (key === undefined) await button.click({ timeout })
    else await button.press(key, { timeout })
    await expected.waitFor({ timeout })
    assert.deepEqual(
      await locationState(),
      before,
      `Page changed after activating ${await button.getAttribute('aria-label')}`,
    )
  }
  const button = (scope: Locator, name: string) =>
    scope.getByRole('button', { name, exact: true })
  const current = (scope: Locator, name: string) =>
    button(scope, name).and(scope.locator('[aria-current="page"]'))
  for (const [scope, label] of [
    [page.locator('.docs-hero'), 'Page 7'],
    [example('Addressable pages'), 'Page 5'],
    [example('In-place results'), 'Page 3'],
    [example('Compact neighborhood'), 'Page 12'],
    [example('Simple'), 'Page 3'],
  ] as const) {
    await activate(button(scope, label), current(scope, label))
    assert.equal(await scope.locator('[aria-current="page"]').count(), 1)
  }

  const boundary = example('Disabled boundary')
  const previous = button(boundary, 'Previous')
  assert.ok(await previous.isDisabled())
  await activate(button(boundary, 'Next'), current(boundary, 'Page 2'), 'Space')
  await activate(previous, current(boundary, 'Page 1'), 'Enter')
  assert.ok(await previous.isDisabled())

  const rtl = example('RTL')
  assert.equal(await rtl.getByRole('navigation').getAttribute('dir'), 'rtl')
  await activate(button(rtl, 'التالي'), current(rtl, 'الصفحة 3'))
  await activate(button(rtl, 'السابق'), current(rtl, 'الصفحة 2'))

  const icons = example('Icons Only')
  const count = icons.getByRole('status')
  await activate(
    button(icons, 'Next'),
    count.getByText('Page 3 of 5', { exact: true }),
  )
  await activate(
    button(icons, 'Previous'),
    count.getByText('Page 2 of 5', { exact: true }),
  )
  const rows = icons.getByRole('combobox', {
    name: 'Rows per page',
    exact: true,
  })
  await rows.evaluate(
    element => element.scrollIntoView({ block: 'center' }),
    undefined,
    { timeout },
  )
  const beforeRows = await locationState()
  await rows.click({ timeout })
  await page.getByRole('option', { name: '50', exact: true }).click({ timeout })
  await count.getByText('Page 1 of 5', { exact: true }).waitFor({ timeout })
  assert.match(await rows.innerText(), /50/u)
  assert.ok(await button(icons, 'Previous').isDisabled())
  assert.deepEqual(
    await locationState(),
    beforeRows,
    'Page changed after selecting rows per page',
  )
  assert.deepEqual(documentLoads, [])
}

const validateLineTabs = async (page: Page) => {
  const list = page.locator('#line-1').getByRole('tablist')
  await list.waitFor({ timeout: 5_000 })
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 })
    const tab = list.getByRole('tab', {
      name: width === 1280 ? 'Analytics' : 'Overview',
      exact: true,
    })
    await tab.click({ timeout: 5_000 })
    await tab
      .and(list.locator('[aria-selected="true"]'))
      .waitFor({ timeout: 5_000 })
    const overflow = await list.evaluate(element => [
      element.scrollWidth - element.clientWidth,
      element.scrollHeight - element.clientHeight,
    ])
    assert.deepEqual(overflow, [0, 0], `Line tabs overflow at ${width}px`)
  }

  await page.setViewportSize({ width: 240, height: 900 })
  const first = list.getByRole('tab', { name: 'Overview', exact: true })
  const last = list.getByRole('tab', { name: 'Reports', exact: true })
  assert.ok(
    await list.evaluate(element => element.scrollWidth > element.clientWidth),
  )
  assert.equal(
    await list.evaluate(element => element.scrollHeight - element.clientHeight),
    0,
  )
  const contained = (tab: Locator) =>
    tab.evaluate(element => {
      const list = element.closest('[role="tablist"]')!.getBoundingClientRect()
      const bounds = element.getBoundingClientRect()
      return bounds.left >= list.left && bounds.right <= list.right
    })
  assert.ok(await contained(first))
  await first.press('End', { timeout: 5_000 })
  await last
    .and(list.locator('[aria-selected="true"]'))
    .waitFor({ timeout: 5_000 })
  await list.evaluate(element => {
    element.scrollLeft = element.scrollWidth
  })
  assert.ok(await contained(last))
}

const validateIconTabsLayout = async (page: Page) => {
  const tabs = page.locator('#icons-4 [data-slot="tabs"]')
  await tabs.waitFor({ timeout: 5_000 })
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  for (const [width, label] of [
    [1280, 'Code'],
    [390, 'Preview'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await tabs.evaluate(element => element.scrollIntoView({ block: 'center' }))
    const boxes = await tabs.evaluate(async (root, label) => {
      const list = root.querySelector('[role="tablist"]')!
      const stage = root
        .closest('[data-example-preview]')!
        .getBoundingClientRect()
      const triggers = Array.from(
        list.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
      )
      const target = triggers.find(element => element.textContent === label)!
      const samples = []
      // Sample the transition itself because the outgoing panel can be gone
      // by the time a normal click assertion reads the layout.
      for (let frame = 0; frame < 8; frame += 1) {
        if (frame > 0)
          await new Promise(resolve => requestAnimationFrame(resolve))
        const position = list.getBoundingClientRect()
        samples.push({
          height: root.getBoundingClientRect().height,
          position: position.toJSON(),
          scroll: window.scrollY,
          centerOffset: [
            position.x + position.width / 2 - (stage.x + stage.width / 2),
            position.y + position.height / 2 - (stage.y + stage.height / 2),
          ],
        })
        if (frame === 0) target.click()
      }
      return samples
    }, label)
    assert.ok(
      boxes[0]?.centerOffset.every(offset => Math.abs(offset) < 1),
      `Icons tabs are off-center at ${width}px`,
    )
    for (const box of boxes.slice(1)) {
      assert.deepEqual(
        box,
        boxes[0],
        `Icons tabs move when switching at ${width}px`,
      )
    }
    const selected = tabs
      .getByRole('tab', { name: label, exact: true })
      .and(tabs.locator('[aria-selected="true"]'))
    await selected.waitFor({ timeout: 5_000 })
    const panel = tabs.getByRole('tabpanel', { name: label, exact: true })
    assert.equal(
      await panel.getAttribute('id'),
      await selected.getAttribute('aria-controls'),
    )
  }
}

const validateAlertDialogMedia = async (page: Page) => {
  const popup = page.locator('[data-slot="alert-dialog-content"]')
  for (const [width, label, stacked] of [
    [1280, 'Share Project', false],
    [1280, 'Delete Chat', true],
    [1280, 'إظهار الحوار (صغير)', true],
    [390, 'Share Project', true],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page.getByRole('button', { name: label, exact: true }).click()
    await popup.waitFor({ timeout: 5_000 })
    const layout = await popup.evaluate(element => {
      const header = element.querySelector('[data-slot="alert-dialog-header"]')!
      const media = header.querySelector('[data-slot="alert-dialog-media"]')!
      const title = header.querySelector('h2')!
      const frame = element.getBoundingClientRect()
      const tile = media.getBoundingClientRect()
      const heading = title.getBoundingClientRect()
      return {
        centered:
          Math.abs(tile.x + tile.width / 2 - (frame.x + frame.width / 2)) < 1 &&
          Math.abs(
            heading.x + heading.width / 2 - (frame.x + frame.width / 2),
          ) < 1,
        above: tile.bottom <= heading.top,
        beside: tile.right <= heading.left && Math.abs(tile.y - heading.y) < 1,
      }
    })
    assert.ok(
      stacked ? layout.centered && layout.above : layout.beside,
      `${label} media and title are misaligned at ${width}px`,
    )
    await page.keyboard.press('Escape')
    await popup.waitFor({ state: 'hidden', timeout: 5_000 })
  }
}

const validateDialogTitleAlignment = async (page: Page) => {
  await page.setViewportSize({ width: 390, height: 900 })
  const heading = page.locator('[data-slot="dialog-title"]')
  for (const label of ['Open Dialog', 'No Close Button']) {
    await page.getByRole('button', { name: label, exact: true }).first().click()
    await heading.waitFor({ timeout: 5_000 })
    const style = await heading.evaluate(element => {
      const { paddingInlineStart, paddingInlineEnd, textAlign } =
        getComputedStyle(element)
      return { paddingInlineStart, paddingInlineEnd, textAlign }
    })
    assert.equal(style.textAlign, 'center')
    assert.equal(style.paddingInlineStart, style.paddingInlineEnd)
    if (label === 'No Close Button') assert.equal(style.paddingInlineEnd, '0px')
    await page.keyboard.press('Escape')
    await heading.waitFor({ state: 'hidden', timeout: 5_000 })
  }
}

const validateDialogInviteForm = async (page: Page) => {
  const section = page.locator('#invite-member-form-7')
  const open = section.getByRole('button', {
    name: 'Invite member',
    exact: true,
  })
  const form = page.getByRole('form', { name: 'Invite member', exact: true })
  const email = form.getByRole('textbox', { name: 'Email', exact: true })
  const send = page.getByRole('button', { name: 'Send invite', exact: true })
  const address = 'teammate@example.com'
  const url = page.url()

  await open.click()
  assert.ok(
    await form.evaluate(element => (element as HTMLFormElement).noValidate),
  )
  await send.click()
  const required = form
    .getByRole('alert')
    .filter({ hasText: 'Enter an email address.' })
  await required.waitFor({ timeout: 5_000 })
  await email.and(form.locator(':focus')).waitFor({ timeout: 5_000 })
  assert.equal(await email.getAttribute('aria-invalid'), 'true')
  assert.equal(
    await email.getAttribute('aria-describedby'),
    await required.getAttribute('id'),
  )

  await email.fill('invalid-address')
  await email.press('Enter')
  await form
    .getByRole('alert')
    .filter({ hasText: 'Enter a valid email address.' })
    .waitFor({ timeout: 5_000 })

  await email.fill(address)
  await form.getByRole('alert').waitFor({ state: 'hidden', timeout: 5_000 })
  await email.press('Enter')
  await form.waitFor({ state: 'hidden', timeout: 5_000 })
  await section
    .getByText(`Invited: ${address}`, { exact: true })
    .waitFor({ timeout: 5_000 })

  await open.click()
  await email.fill(address)
  await send.click()
  await form
    .getByRole('alert')
    .filter({ hasText: `${address} is already invited.` })
    .waitFor({ timeout: 5_000 })
  assert.equal(page.url(), url)
}

const validateOverlayAnchor = async (
  page: Page,
  triggerSelector: string,
  popupSlot: string,
  openOnHover = false,
) => {
  const trigger = page.locator(triggerSelector).first()
  const popup = page.locator(`[data-slot="${popupSlot}"][data-open]`).first()
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 860 })
    await trigger.evaluate(element =>
      element.scrollIntoView({ block: 'center' }),
    )
    const id = await trigger.getAttribute('id')
    assert.ok(id)
    if (openOnHover) await trigger.hover()
    else if (width === 390) await trigger.press('Enter')
    else await trigger.click()
    await popup.waitFor({ state: 'attached', timeout: 5_000 })

    const frames = await trigger.evaluate(async (element, popupSlot) => {
      const samples = []
      for (let index = 0; index < 10; index += 1) {
        await new Promise(resolve => requestAnimationFrame(resolve))
        const popup = document.getElementById(
          element.getAttribute('aria-controls') ?? '',
        )
        const positioner = popup?.matches(`[data-slot="${popupSlot}"]`)
          ? popup.parentElement
          : undefined
        const anchor = element.getBoundingClientRect()
        const bounds = positioner?.getBoundingClientRect()
        samples.push({
          id: element.id,
          anchored:
            bounds !== undefined &&
            !positioner!.hasAttribute('data-anchor-hidden') &&
            Math.max(bounds.left - anchor.right, anchor.left - bounds.right) <
              12 &&
            Math.max(bounds.top - anchor.bottom, anchor.top - bounds.bottom) <
              12,
        })
      }
      return samples
    }, popupSlot)
    assert.ok(
      frames.every(frame => frame.id === id),
      `${popupSlot} trigger ID changed during open`,
    )
    assert.ok(
      frames.every(frame => frame.anchored),
      `${popupSlot} lost its anchor at ${width}px`,
    )

    if (openOnHover) await page.mouse.move(0, 0)
    else await page.keyboard.press('Escape')
    await popup.waitFor({ state: 'hidden', timeout: 5_000 })
  }
}

const validateSideDrawerHandle = async (page: Page) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, section, trigger, side] of [
    [1280, '#side-drawer-1', 'Open right drawer', 'right'],
    [390, '#position-2', 'Left', 'left'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page
      .locator(section)
      .getByRole('button', { name: trigger, exact: true })
      .click()
    const panel = page.locator(
      `[data-slot="drawer-content"][data-side="${side}"]`,
    )
    const handle = panel.locator('[data-slot="drawer-handle"]')
    await handle.click({ trial: true, timeout: 5_000 })
    const geometry = await handle.evaluate(element => {
      const handle = element.getBoundingClientRect()
      const panel = element.parentElement!.getBoundingClientRect()
      const x = handle.x + handle.width / 2
      const y = handle.y + handle.height / 2
      const style = getComputedStyle(element)
      return {
        x,
        y,
        panelWidth: panel.width,
        vertical: handle.height > handle.width,
        centered: Math.abs(y - (panel.y + panel.height / 2)) < 1,
        leftInset: handle.left - panel.left,
        rightInset: panel.right - handle.right,
        reachable: document.elementFromPoint(x, y) === element,
        painted: style.backgroundColor !== 'rgba(0, 0, 0, 0)',
      }
    })
    assert.ok(geometry.vertical && geometry.centered && geometry.painted)
    assert.ok(geometry.reachable, `${side} drawer handle cannot receive a drag`)
    assert.ok(
      Math.abs(side === 'right' ? geometry.leftInset : geometry.rightInset) < 3,
    )
    await page.mouse.move(geometry.x, geometry.y)
    await page.mouse.down()
    await page.mouse.move(
      geometry.x + (side === 'right' ? 1 : -1) * geometry.panelWidth * 0.7,
      geometry.y,
      { steps: 12 },
    )
    await page.mouse.up()
    await panel.waitFor({ state: 'hidden', timeout: 5_000 })
  }
}

const validateMapPicker = async (
  page: Page,
  {
    section,
    label,
    option,
    config,
  }: NonNullable<ReturnType<typeof mapPickers.get>>,
) => {
  const map = page.locator(`#${section} [data-slot="map"]`)
  const trigger = map.getByRole('combobox', { name: label, exact: true })
  await trigger.click({ trial: true, timeout: 10_000 })
  const state = () =>
    page.evaluate(() => ({
      url: location.href,
      document: performance.timeOrigin,
      scrollY: window.scrollY,
      bodyOverflow: document.body.style.overflow,
    }))
  const before = await state()
  assert.ok(before.scrollY > 0)
  const scrollTrace = await page.evaluateHandle(() => {
    const positions: number[] = []
    window.addEventListener('scroll', () => positions.push(window.scrollY))
    return positions
  })
  await trigger.click()
  const item = page.getByRole('option', { name: option, exact: true })
  await item.waitFor({ timeout: 5_000 })
  assert.deepEqual(
    await state(),
    before,
    `${label} moved the page when it opened`,
  )
  await item.click()
  await trigger.getByText(option, { exact: true }).waitFor({ timeout: 5_000 })
  const result = JSON.parse((await map.getAttribute('data-map-config'))!)
  for (const [key, value] of Object.entries(config)) {
    assert.deepEqual(result[key], value)
  }
  assert.deepEqual(
    await state(),
    before,
    `${label} moved the page after selection`,
  )
  assert.ok(
    (await scrollTrace.jsonValue()).every(
      position => position === before.scrollY,
    ),
    `${label} caused a transient scroll jump`,
  )
}

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext()
const reports: Array<PageReport> = []

for (const entry of catalogOrder) {
  if (selected.size > 0 && !selected.has(entry.slug)) continue
  const page = await context.newPage()
  const mapPicker = mapPickers.get(entry.slug)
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
    if (mapPicker !== undefined) {
      // The controls can be verified independently of the hosted styles and tiles.
      await page.route('https://tiles.openfreemap.org/styles/*', route =>
        route.fulfill({
          headers: { 'access-control-allow-origin': '*' },
          json: { version: 8, sources: {}, layers: [] },
        }),
      )
    }
    const fragment = mapPicker === undefined ? '' : `#${mapPicker.section}`
    await page.goto(`${baseUrl}${componentPath(entry.slug)}${fragment}`, {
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
    if (dateTimeSlugs.has(entry.slug)) {
      const native = page
        .locator('.docs-example-card')
        .locator(
          'select, datalist, input:is([type="date"],[type="time"],[type="datetime-local"],[type="month"],[type="week"])',
        )
      assert.equal(
        await native.count(),
        0,
        'The date and time demos should use styled controls',
      )
    }
    if (entry.slug === 'alert-dialog') await validateAlertDialogMedia(page)
    if (entry.slug === 'dialog') {
      await validateDialogTitleAlignment(page)
      await validateDialogInviteForm(page)
    }
    if (entry.slug === 'drawer') await validateSideDrawerHandle(page)
    if (mapPicker !== undefined) await validateMapPicker(page, mapPicker)
    if (entry.slug === 'popover')
      await validateOverlayAnchor(
        page,
        '[data-popover-trigger]',
        'popover-content',
      )
    if (entry.slug === 'hover-card')
      await validateOverlayAnchor(
        page,
        '[data-slot="hover-card-trigger"]',
        'hover-card-content',
        true,
      )
    if (entry.slug === 'calendar') {
      await validateCalendarRange(page)
      await validateCalendarTime(page)
      await validateCalendarTimeTouch(page.url())
    }
    if (entry.slug === 'date-picker') await validateDatePickerTime(page)
    if (entry.slug === 'time-input') await validateTimeInputPicker(page)
    if (entry.slug === 'date-time-input') await validateTimeSuggestions(page)
    if (entry.slug === 'color-picker') await validateColorPicker(page)
    if (entry.slug === 'connect') await validateConnect(page)
    if (entry.slug === 'field') {
      await validateFieldReset(page)
      await validateFieldLabelSpacing(page, [
        ...paymentLegends,
        'طريقة الدفع',
        'عنوان الفوترة',
        'Responses',
        'Tasks',
      ])
      await validatePaymentAlignment(page)
    }
    if (entry.slug === 'label') {
      await validateFieldLabelSpacing(
        page,
        paymentLegends,
        page.locator('#label-in-field-1'),
      )
    }
    if (entry.slug === 'toast') {
      await validateToasts(page)
      await validateToastPositions(page)
    }
    if (entry.slug === 'menubar') await validateMenubar(page)
    if (entry.slug === 'mobile-nav') await validateMobileNavAlignment(page)
    if (entry.slug === 'multi-selector') await validateMultiSelectorChecks(page)
    if (entry.slug === 'navigation-menu') await validateNavigationMenu(page)
    if (entry.slug === 'overflow-list') await validateOverflowActions(page)
    if (entry.slug === 'pagination') await validatePagination(page)
    if (entry.slug === 'sidebar') await validateSidebarAlignment(page)
    if (entry.slug === 'slider') await validateSliderCrossing(page)
    if (entry.slug === 'tabs') {
      await validateLineTabs(page)
      await validateIconTabsLayout(page)
    }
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

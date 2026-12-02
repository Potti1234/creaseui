import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { expect, test, type Page } from '@playwright/test'
import stylex from '@stylexjs/unplugin'
import {
  build,
  preview,
  type InlineConfig,
  type PluginOption,
  type PreviewServer,
} from 'vite'

import { stylexCompilerOptions } from '../stylex.config.js'

/* Dedicated tree-reorder focus fixture: a reorderable Tree List whose App.ts
   row is a real link, rendered outside the docs shell (whose showcase keeps
   strict APG tree ownership). One renderer-neutral program, three styled
   kits, real production builds. Proves the beta.13 nested-focus contract:
   a mouse press that itself focuses the link keeps that focus through the
   reorder, and the row is tracked so ArrowDown continues from it. */
const RENDERERS = ['tailwind', 'stylex', 'pleat'] as const
type Renderer = (typeof RENDERERS)[number]

const pluginsFor = (renderer: Renderer): Array<PluginOption> => {
  if (renderer === 'tailwind') return [tailwindcss()]
  const noTailwind: PluginOption = {
    name: 'assert-no-tailwind-runtime',
    generateBundle() {
      expect(
        [...this.getModuleIds()].filter(id =>
          /node_modules[/\\](?:tailwind-merge|clsx|tailwindcss)[/\\]/u.test(id),
        ),
      ).toEqual([])
    },
  }
  return renderer === 'stylex'
    ? [stylex.vite(stylexCompilerOptions), noTailwind]
    : [noTailwind]
}

const openFixture = async (page: Page, url: string) => {
  const errors: Array<string> = []
  page.on('pageerror', error => errors.push(error.message))
  await page.setViewportSize({ width: 900, height: 700 })
  await page.goto(url)
  await expect(page.getByRole('tree', { name: 'Project files' })).toBeVisible()
  return errors
}

test.describe('tree-reorder focus fixture', () => {
  const servers = new Map<Renderer, PreviewServer>()
  const outputs: Array<string> = []

  test.beforeAll(async () => {
    test.setTimeout(240_000)
    for (const renderer of RENDERERS) {
      const output = mkdtempSync(resolve(tmpdir(), 'crease-tree-focus-'))
      outputs.push(output)
      const config: InlineConfig = {
        configFile: false,
        root: resolve('e2e/fixtures/tree-reorder-focus', renderer),
        logLevel: 'error',
        plugins: pluginsFor(renderer),
        resolve: {
          alias: {
            '@/ui/stylex': resolve('src/stylex'),
            '@/ui/pleat': resolve('src/pleat'),
            '@': resolve('src'),
          },
        },
        build: { outDir: output },
      }
      await build(config)
      servers.set(
        renderer,
        await preview({ ...config, preview: { host: '127.0.0.1', port: 0 } }),
      )
    }
  })

  test.afterAll(async () => {
    for (const server of servers.values())
      await new Promise<void>((done, fail) =>
        server.httpServer.close(error => (error ? fail(error) : done())),
      )
    for (const output of outputs)
      if (output.startsWith(resolve(tmpdir(), 'crease-tree-focus-')))
        rmSync(output, { recursive: true, force: true })
  })

  for (const renderer of RENDERERS)
    test(`${renderer}: a nested link keeps focus through a mouse reorder`, async ({
      page,
    }) => {
      const errors = await openFixture(
        page,
        servers.get(renderer)!.resolvedUrls!.local[0]!,
      )
      const tree = page.getByRole('tree', { name: 'Project files' })
      const item = (name: string) =>
        tree.getByRole('treeitem', { name, exact: true })
      const row = (name: string) =>
        item(name).locator('[data-slot="tree-list-item"]').first()
      const action = item('App.ts').locator('a[href]').first()

      // The press itself focuses the link after pointerdown, so the
      // drag-start sample — not the press-time one — must be restored.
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
      // The tree tracked the restored row: ArrowDown continues from it
      // instead of restarting from the first row.
      await page.keyboard.press('ArrowDown')
      await expect(item('index.ts')).toBeFocused()
      await item('App.ts').focus()
      await expect(item('App.ts')).toBeFocused()
      expect(errors).toEqual([])
    })
})

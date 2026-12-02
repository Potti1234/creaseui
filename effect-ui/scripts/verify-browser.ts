import { spawn } from 'node:child_process'
import { once } from 'node:events'

import { preview } from 'vite'

const guides = ['validate-docs-guides.ts'] as const
const rendererChecks = {
  tailwind: [
    guides,
    ['validate-data-views.ts'],
    ['validate-landing-showcase.ts'],
    [
      'validate-docs-pages.ts',
      '--strict',
      '--slugs=calendar,dialog,popover,slider,toast',
    ],
  ],
  stylex: [guides],
  pleat: [guides],
} as const

for (const [renderer, checks] of Object.entries(rendererChecks)) {
  const server = await preview({
    mode: renderer,
    preview: { host: '127.0.0.1', port: 0 },
  })
  try {
    const previewUrl = server.resolvedUrls?.local[0]
    if (!previewUrl) throw new Error(`Could not start the ${renderer} preview`)

    const baseUrl = new URL(previewUrl).origin

    for (const [script, ...args] of checks) {
      console.log(`Checking ${renderer} with ${script}`)
      const child = spawn(
        process.execPath,
        [
          '--import',
          'tsx',
          `scripts/${script}`,
          `--base-url=${baseUrl}`,
          `--renderer=${renderer}`,
          ...args,
        ],
        { stdio: 'inherit' },
      )
      const [code, signal] = await once(child, 'close')
      if (code !== 0)
        throw new Error(`${renderer} ${script} exited with ${signal ?? code}`)
    }
  } finally {
    await server.close()
  }
}

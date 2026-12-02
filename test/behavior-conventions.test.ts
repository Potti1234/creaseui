import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { describe, it } from 'node:test'

const readmePath = resolve('src/lib/behaviors/README.md')
const readme = readFileSync(readmePath, 'utf8')
const conventions = readme.slice(
  readme.indexOf('## UI SDK kernel and adapter APIs'),
)

describe('shared behavior conventions', () => {
  it('documents the Foldkit equivalent for each unported UI SDK adapter API', () => {
    for (const api of [
      'definePrimitive',
      'css',
      'live',
      'direct',
      'selects',
      'openAttrs',
      'checkedAttrs',
      'createController',
    ]) {
      assert.ok(conventions.includes(`\`${api}\``), api)
    }

    for (const equivalent of [
      'Schema Model',
      'h.Style',
      'createLazy',
      'createKeyedLazy',
      'popup-controller.ts',
    ]) {
      assert.ok(conventions.includes(equivalent), equivalent)
    }
  })

  it('keeps every relative code pointer in the conventions valid', () => {
    assert.notEqual(conventions.length, 0)
    const links = [
      ...conventions.matchAll(
        /\]\((\.{1,2}\/[^)\s#]+)(?:#L(\d+)(?:-L\d+)?)?\)/gu,
      ),
    ]
    assert.ok(links.length >= 10)
    for (const link of links) {
      const target = resolve(dirname(readmePath), link[1]!)
      assert.ok(existsSync(target), link[1])
      if (link[2] !== undefined) {
        const lineCount = readFileSync(target, 'utf8').split('\n').length
        assert.ok(Number(link[2]) <= lineCount, `${link[1]} line ${link[2]}`)
      }
    }
  })
})

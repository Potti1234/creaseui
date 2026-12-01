import { defineComponentDocs, type DocsExampleImplementation } from '../types'
import { ConnectDemo } from './connect-demo'
import demoSource from './connect-demo.ts?raw'

const source = `${demoSource
  .replace('import { Html }', 'import { BrowserHost, Html }')
  .replace('import { Schema }', 'import { Effect, Layer, Schema }')
  .replace('../../behaviors/connect', '@/ui/effect/behaviors/connect')
  .trimEnd()}

const root = document.getElementById('root')
if (root === null) throw new Error('Missing root')
Layer.launch(BrowserHost.mount(ConnectDemo, {}, root)).pipe(Effect.runFork)`

const view: DocsExampleImplementation['view'] = (h, context) =>
  ConnectDemo(h, { key: context.idPrefix, props: {} })

export const componentDocs = defineComponentDocs({
  sourcePath: 'behaviors/connect.ts',
  usage: source,
  examples: [
    { title: 'Keyboard connections', view, source },
    { title: 'Pointer connections', view, source },
  ],
})

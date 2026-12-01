export const exampleApplicationSource = ({
  imports,
  body,
  state,
  mainClassName = 'mx-auto flex min-h-screen w-full max-w-xl items-center p-8',
}: Readonly<{
  imports: string
  body: string
  mainClassName?: string | false
  state?: Readonly<{
    declarations: string
    model: string
    message: string
    init: string
    update: string
  }>
}>): string => `import { BrowserHost, Html } from '@effect/ui/html'
import { Effect, Layer, Schema } from 'effect'
${imports}${state === undefined ? '' : `\n\n${state.declarations}`}

const App = Html.component({
  name: 'DocsExample',
  model: ${state?.model ?? 'Schema.Null'},
  message: ${state?.message ?? 'Schema.Never'},
}).make({
  init: ${state?.init ?? '() => null'},
  update: ${state?.update ?? '$ => $.model'},
  view: ${state === undefined ? 'h' : '(h, model)'} =>
    h.main${mainClassName === false ? '' : `.class('${mainClassName}')`}.children(
      ${body},
    ),
})

const root = document.getElementById('root')
if (root === null) throw new Error('Missing root')
Layer.launch(BrowserHost.mount(App, {}, root)).pipe(Effect.runFork)`

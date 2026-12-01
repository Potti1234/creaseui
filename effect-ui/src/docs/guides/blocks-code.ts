import type { Html } from 'effect/ui/html'

import { CodeBlock, Icon } from '#components'
import appShell from '../../../../src/demo/blocks/app-shell.ts?raw'
import analytics from '../../../../src/demo/blocks/chart-analytics-dashboard.ts?raw'
import dashboards from '../../../../src/demo/blocks/creaseui-dashboards.ts?raw'
import blocks from '../../../../src/demo/blocks/creaseui-blocks.ts?raw'
import dashboardCharts from '../../../../src/demo/blocks/dashboard-echarts.ts?raw'
import tableGrid from '../../../../src/demo/blocks/tablecn-grid-view.ts?raw'
import table from '../../../../src/demo/blocks/tablecn-page.ts?raw'
import loginArtwork from '../../../../src/ui/composition/login-artwork.ts?raw'
import { DocsMessage } from '../types'
import { blockSourceText } from './block-source-text'
import { blockCodeDom } from './blocks-code-static'
import showcaseDashboard from './showcase-dashboard.ts?raw'
import showcaseInbox from './showcase-inbox.ts?raw'
import showcaseKanban from './showcase-kanban.ts?raw'
import showcaseCheckout from './showcase-checkout.ts?raw'
import blockCharts from './block-charts.ts?raw'
import blockControls from './block-controls.ts?raw'
import blockTables from './block-tables.ts?raw'
import type { SerializedNode } from './tutorial-static'

// A few preview IDs refer to a view exported from a differently named file.
const renamedPaths: Readonly<Record<string, string>> = {
  '/src/demo/blocks/app-shell-01.ts': '/src/demo/blocks/app-shell.ts',
  '/src/demo/blocks/tablecn-grid.ts': '/src/demo/blocks/tablecn-grid-view.ts',
  '/src/demo/blocks/tablecn.ts': '/src/demo/blocks/tablecn-page.ts',
}
const rawSources: Readonly<Record<string, string>> = {
  '/src/demo/blocks/app-shell.ts': appShell,
  '/src/demo/blocks/chart-analytics-dashboard.ts': analytics,
  '/src/demo/blocks/creaseui-dashboards.ts': dashboards,
  '/src/demo/blocks/creaseui-blocks.ts': blocks,
  '/src/demo/blocks/dashboard-echarts.ts': dashboardCharts,
  '/src/demo/blocks/tablecn-grid-view.ts': tableGrid,
  '/src/demo/blocks/tablecn-page.ts': table,
  '/src/ui/composition/login-artwork.ts': loginArtwork,
  '/src/docs/guides/showcase-dashboard.ts': showcaseDashboard,
  '/src/docs/guides/showcase-inbox.ts': showcaseInbox,
  '/src/docs/guides/showcase-kanban.ts': showcaseKanban,
  '/src/docs/guides/showcase-checkout.ts': showcaseCheckout,
  '/src/docs/guides/block-charts.ts': blockCharts,
  '/src/docs/guides/block-controls.ts': blockControls,
  '/src/docs/guides/block-tables.ts': blockTables,
}

export const readBlockSource = (path: string): string | undefined =>
  rawSources[path] ?? blockSourceText[path]

const filePaths = (node: SerializedNode): readonly string[] => {
  if (typeof node === 'string') return []
  const path = node.attrs?.['data-code-file']
  return path === undefined
    ? (node.children ?? []).flatMap(filePaths)
    : [renamedPaths[path] ?? path]
}

const blockFiles = new Map(
  Object.entries(blockCodeDom).map(([id, node]) => [
    id,
    [...new Set(filePaths(node))],
  ]),
)
const showcaseFiles: Readonly<Record<string, string>> = {
  'dashboard-01': '/src/docs/guides/showcase-dashboard.ts',
  'creaseui-inbox-table': '/src/docs/guides/showcase-inbox.ts',
  'creaseui-kanban-board': '/src/docs/guides/showcase-kanban.ts',
  'creaseui-checkout-form': '/src/docs/guides/showcase-checkout.ts',
}
const previewFiles: Readonly<Record<string, string>> = {
  tablecn: '/src/docs/guides/block-tables.ts',
  'tablecn-grid': '/src/docs/guides/block-tables.ts',
  'login-03': '/src/docs/guides/block-controls.ts',
  'login-04': '/src/docs/guides/block-controls.ts',
  'sidebar-12': '/src/docs/guides/block-controls.ts',
  'sidebar-13': '/src/docs/guides/block-controls.ts',
  'sidebar-15': '/src/docs/guides/block-controls.ts',
}
const chartsFile = '/src/docs/guides/block-charts.ts'

export const BlockSourcePanel = (
  h: Html.H<DocsMessage>,
  id: string,
  selected: string | undefined,
  copied: string,
) => {
  const showcaseFile = showcaseFiles[id]
  const originalFiles =
    showcaseFile === undefined
      ? (blockFiles.get(id) ??
        [`/src/demo/blocks/${id}.ts`].map(path => renamedPaths[path] ?? path))
      : [showcaseFile]
  const previewFile = previewFiles[id]
  const files =
    previewFile !== undefined
      ? [previewFile, ...originalFiles]
      : id === 'dashboard-01' ||
          id === 'chart-analytics-dashboard' ||
          originalFiles.includes('/src/demo/blocks/dashboard-echarts.ts')
        ? [...originalFiles, chartsFile]
        : originalFiles
  const file =
    selected !== undefined && files.includes(selected) ? selected : files[0]
  const code = file === undefined ? undefined : readBlockSource(file)
  const isCopied = copied === `${id}\0${file}`
  const groups = new Map<string, string[]>()
  for (const path of files) {
    const directory = path.slice(5, path.lastIndexOf('/'))
    const group = groups.get(directory)
    if (group === undefined) groups.set(directory, [path])
    else group.push(path)
  }

  return h.div
    .class('block-source-panel')
    .attr('data-block-code', id)
    .children(
      h.div.class('block-source-header').children(
        h.span.class('block-source-path').children(file?.slice(1)),
        file === undefined || code === undefined
          ? undefined
          : h.button
              .class('block-source-copy')
              .attrs({
                type: 'button',
                title: isCopied ? 'Copied' : 'Copy code',
                'aria-label': isCopied
                  ? `${id} source copied`
                  : `Copy ${id} source`,
              })
              .on(
                'click',
                DocsMessage.RequestedBlockCodeCopy({ id, path: file }),
              )
              .children(Icon(h, { name: isCopied ? 'check' : 'copy' })),
      ),
      h.div.class('block-source-body').children(
        h.div
          .class('block-source-files')
          .attrs({
            role: 'group',
            'aria-label': `Source files for ${id}`,
          })
          .children(
            [...groups].map(([directory, paths]) =>
              h.div.key(directory).children(
                h.div.class('block-source-directory').children(directory),
                paths.map(path =>
                  h.button
                    .key(path)
                    .class('block-source-file')
                    .attrs({
                      type: 'button',
                      title: path.slice(5),
                      'aria-pressed': path === file ? 'true' : 'false',
                      'data-code-file': path,
                    })
                    .on(
                      'click',
                      DocsMessage.SelectedBlockCodeFile({ id, path }),
                    )
                    .children(path.slice(path.lastIndexOf('/') + 1)),
                ),
              ),
            ),
          ),
        h.div
          .class('block-source-view')
          .attr('data-code-view', id)
          .children(
            file === undefined || code === undefined
              ? h.p
                  .class('block-source-unavailable')
                  .children('Source unavailable for this block.')
              : CodeBlock<DocsMessage>(h, {
                  id: `block-source-${id}`,
                  key: `${id}:${file}`,
                  props: { code },
                  language: file.endsWith('.json') ? 'json' : 'ts',
                  languageLabel: false,
                  copyButton: false,
                  lineNumbers: true,
                  width: '100%',
                  size: 'sm',
                  container: 'section',
                  className: 'block-source-code',
                }),
          ),
      ),
    )
}

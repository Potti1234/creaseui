import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'

import * as DataTable from '@/lib/data-table-state'
import { projectDataTable } from '@/lib/data-table-adapter'

const step = (
  model: DataTable.Model,
  message: DataTable.Message,
): DataTable.Model => DataTable.update(model, message).model

describe('data table interaction model', () => {
  it('folds accents in state filtering while retaining contains semantics', () => {
    const rows = [{ name: 'Łódź' }, { name: 'Paris' }]
    const config: DataTable.DataTableConfig<{ name: string }> = {
      columns: [{ id: 'name', header: 'Name', get: row => row.name }],
      rowKey: row => row.name,
    }
    const model = { ...DataTable.init(), filter: 'LOD' }
    assert.deepEqual(DataTable.filteredRows(model, config, rows), [rows[0]])
    assert.deepEqual(
      DataTable.filteredRows({ ...model, filter: '' }, config, rows),
      rows,
    )
    assert.deepEqual(
      DataTable.filteredRows({ ...model, filter: 'ldz' }, config, rows),
      [],
    )
    assert.deepEqual(DataTable.filteredRows(model, config, []), [])
  })
  it('folds accents in client search', () => {
    const projection = projectDataTable({
      columns: [{ key: 'name' }],
      filterText: (row: { name: string }) => row.name,
      model: { ...DataTable.init(), filter: 'lodz' },
      rowKey: row => row.name,
      rows: [{ name: 'Łódź' }, { name: 'Paris' }],
    })
    assert.deepEqual(projection.rows, [{ name: 'Łódź' }])
  })
  it('keeps controlled selection stable by row key', () => {
    const first = step(
      DataTable.init(10),
      DataTable.Message.ToggledRow({ key: 'alpha', isSelected: true }),
    )
    const selected = step(
      first,
      DataTable.Message.ToggledRows({
        keys: ['alpha', 'beta'],
        isSelected: true,
      }),
    )
    assert.deepEqual(selected.selectedRowKeys, ['alpha', 'beta'])

    const deselected = step(
      selected,
      DataTable.Message.ToggledRows({ keys: ['alpha'], isSelected: false }),
    )
    assert.deepEqual(deselected.selectedRowKeys, ['beta'])
    assert.deepEqual(
      step(deselected, DataTable.Message.ClearedSelection()).selectedRowKeys,
      [],
    )
  })

  it('selects and deselects the visible row range from its anchor', () => {
    const rows = [
      { id: 'alpha', name: 'Alpha' },
      { id: 'beta', name: 'Beta' },
      { id: 'gamma', name: 'Gamma' },
    ]
    const config: DataTable.DataTableConfig<(typeof rows)[number]> = {
      columns: [{ id: 'name', header: 'Name', get: row => row.name }],
      rowKey: row => row.id,
    }
    const anchored = step(
      DataTable.init(10),
      DataTable.Message.ToggledRowSelected({ id: 'alpha', keys: [] }),
    )
    const ranged = step(
      anchored,
      DataTable.rowRangeMessage(
        DataTable.RowRangeMountMessage.ShiftClickedRow({
          id: 'gamma',
          keys: DataTable.rangeKeys(anchored, config, rows, 'gamma'),
        }),
      ),
    )
    assert.deepEqual(ranged.selectedRowKeys, ['alpha', 'beta', 'gamma'])
    const cleared = step(
      ranged,
      DataTable.rowRangeMessage(
        DataTable.RowRangeMountMessage.ShiftClickedRow({
          id: 'gamma',
          keys: DataTable.rangeKeys(ranged, config, rows, 'gamma'),
        }),
      ),
    )
    assert.deepEqual(cleared.selectedRowKeys, [])
  })

  it('uses the first Shift-clicked row as the range anchor', () => {
    const rows = [
      { id: 'alpha', name: 'Alpha' },
      { id: 'beta', name: 'Beta' },
      { id: 'gamma', name: 'Gamma' },
    ]
    const config: DataTable.DataTableConfig<(typeof rows)[number]> = {
      columns: [{ id: 'name', header: 'Name', get: row => row.name }],
      rowKey: row => row.id,
    }
    const first = step(
      DataTable.init(10),
      DataTable.rowRangeMessage(
        DataTable.RowRangeMountMessage.ShiftClickedRow({
          id: 'alpha',
          keys: DataTable.rangeKeys(DataTable.init(10), config, rows, 'alpha'),
        }),
      ),
    )
    assert.equal(first.anchorKey, 'alpha')
    const second = step(
      first,
      DataTable.rowRangeMessage(
        DataTable.RowRangeMountMessage.ShiftClickedRow({
          id: 'gamma',
          keys: DataTable.rangeKeys(first, config, rows, 'gamma'),
        }),
      ),
    )
    assert.deepEqual(second.selectedRowKeys, ['alpha', 'beta', 'gamma'])
  })

  it('controls column visibility without losing other state', () => {
    const model = step(
      DataTable.init(10),
      DataTable.Message.ToggledColumn({ key: 'reviewer', isVisible: false }),
    )
    assert.deepEqual(model.hiddenColumnKeys, ['reviewer'])
    assert.deepEqual(
      step(
        model,
        DataTable.Message.ToggledColumn({ key: 'reviewer', isVisible: true }),
      ).hiddenColumnKeys,
      [],
    )
  })

  it('resets pagination when page size or filtering changes', () => {
    const onLaterPage = step(
      DataTable.init(10),
      DataTable.Message.ChangedPage({ page: 4 }),
    )
    const resized = step(
      onLaterPage,
      DataTable.Message.ChangedPageSize({ pageSize: 25 }),
    )
    assert.equal(resized.page, 0)
    assert.equal(resized.pageSize, 25)

    const filtered = step(
      { ...resized, page: 2 },
      DataTable.Message.Filtered({ value: 'done' }),
    )
    assert.equal(filtered.page, 0)
    assert.equal(filtered.filter, 'done')
  })

  it('keeps Tailwind and StyleX renderers on the shared state contract', () => {
    for (const file of ['src/ui/data-table.ts', 'src/stylex/data-table.ts']) {
      assert.match(
        readFileSync(file, 'utf8'),
        /export \* from '@\/lib\/data-table-state'/u,
      )
    }
  })

  it('projects large client collections through deterministic TanStack mechanics', () => {
    const rows = Array.from({ length: 10_000 }, (_, index) => ({
      id: String(index),
      label: `Record ${String(index).padStart(5, '0')}`,
    }))
    const projection = projectDataTable({
      columns: [{ key: 'label', sortValue: row => row.label }],
      filterText: row => row.label,
      model: {
        ...DataTable.init(25),
        filter: 'Record 099',
        sortKey: 'label',
        sortDirection: 'descending',
      },
      rowKey: row => row.id,
      rows,
    })

    assert.equal(projection.filteredRowCount, 100)
    assert.equal(projection.rows.length, 25)
    assert.equal(projection.rows[0]?.label, 'Record 09999')
  })

  it('passes server-owned pages through without applying client query policy', () => {
    const rows = [{ id: 'external-2', label: 'Externally refreshed' }]
    const projection = projectDataTable({
      columns: [{ key: 'label', sortValue: row => row.label }],
      filterText: row => row.label,
      mode: 'server',
      model: {
        ...DataTable.init(1),
        filter: 'does not match',
        page: 2,
        sortKey: 'label',
        sortDirection: 'descending',
        selectedRowKeys: ['external-2'],
      },
      rowCount: 8,
      rowKey: row => row.id,
      rows,
    })

    assert.deepEqual(projection.rows, rows)
    assert.equal(projection.page, 2)
    assert.equal(projection.pageCount, 8)
    assert.equal(projection.selectedRowCount, 1)
  })

  it('filters when all visible columns are unsortable', () => {
    const projection = projectDataTable({
      columns: [{ key: 'name' }],
      filterText: row => row.name,
      model: { ...DataTable.init(), filter: 'Nobody' },
      rowKey: row => row.id,
      rows: [{ id: '1', name: 'Ada' }],
    })
    assert.equal(projection.filteredRowCount, 0)
    assert.deepEqual(projection.rows, [])
  })

  it('uses the shared framework-neutral TanStack adapter and semantic Table helpers', () => {
    const adapter = readFileSync('src/lib/data-table-adapter.ts', 'utf8')
    assert.match(adapter, /from '@tanstack\/table-core'/u)
    assert.doesNotMatch(adapter, /@tanstack\/(react|vue|solid|svelte)-table/u)
    for (const file of ['src/ui/data-table.ts', 'src/stylex/data-table.ts']) {
      const source = readFileSync(file, 'utf8')
      assert.match(source, /projectDataTable/u)
      assert.match(source, /Table\.table/u)
    }
  })
})

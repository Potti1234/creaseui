import { view } from '@/pleat/tree-list'

import { runFixture } from '../shared'
import { installThemeVariables } from '../../app-shell/theme'

installThemeVariables()

runFixture({ treeListView: view })

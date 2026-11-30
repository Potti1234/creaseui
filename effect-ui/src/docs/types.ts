import { UiSchema } from '@effect/ui'
import type { View } from '@effect/ui'
import type { Html } from '@effect/ui/html'
import { Schema } from 'effect'

export const DocsLocation = Schema.Struct({
  href: Schema.String,
  scrollTop: Schema.NullOr(Schema.Number),
  focusPage: Schema.Boolean,
})
export type DocsLocation = typeof DocsLocation.Type

export const DocsMessage = UiSchema.TaggedEnum({
  Navigated: DocsLocation.fields,
  Filtered: { query: Schema.String },
  SearchFiltered: { query: Schema.String },
  SelectedBlockCategory: { category: Schema.String },
  ToggledBlockPreviewSidebar: {},
  ToggledBlockPreviewMobileSidebar: {},
  ClosedBlockPreviewMobileSidebar: {},
  ToggledBlockVersionMenu: {},
  SelectedBlockVersion: { value: Schema.String },
  ToggledBlockCollapsible: { id: Schema.String },
  SelectedBlockDelivery: { value: Schema.String },
  ToggledBlockTableRow: { id: Schema.String },
  ChangedBlockPageSize: { value: Schema.String },
  ClickedBlockPagination: { direction: Schema.String },
  ClickedBlockSort: { column: Schema.String },
  ChangedBlockCatalogQuery: { value: Schema.String },
  SelectedBlockCatalogKind: { value: Schema.String },
  ClickedBlockCatalogClear: {},
  ClickedBlockKanbanLane: { lane: Schema.String },
  KeyedBlockKanbanLane: { key: Schema.String },
  ChangedBlockCheckoutField: { name: Schema.String, value: Schema.String },
  ToggledBlockTableDirection: {},
  SelectedBlockMailFilter: { value: Schema.String },
  SelectedBlockMailThread: { value: Schema.String },
  ToggledBlockCode: { id: Schema.String },
  SelectedBlockCodeFile: { id: Schema.String, path: Schema.String },
  RequestedBlockCodeCopy: { id: Schema.String, path: Schema.String },
  CopiedBlockCode: {
    id: Schema.String,
    path: Schema.String,
    copied: Schema.Boolean,
  },
  ResetBlockCodeCopy: {},
  SelectedCreateCanvas: { canvas: Schema.String },
  SelectedCreateScheme: { scheme: Schema.String },
  SelectedCreateSection: { section: Schema.String },
  SelectedCreateTokenScheme: { scheme: Schema.String },
  SelectedCreatePreset: { name: Schema.String },
  SelectedCreateStyle: { style: Schema.String },
  SelectedCreateIconLibrary: { iconLibrary: Schema.String },
  SelectedCreateOption: { field: Schema.String, value: Schema.String },
  ToggledCreatePicker: { picker: Schema.String },
  ChangedCreateColor: { target: Schema.String, value: Schema.String },
  ChangedCreateColorFormat: { target: Schema.String, value: Schema.String },
  ToggledCreateTokenPicker: { token: Schema.String, y: Schema.Number },
  ChangedCreateTokenColor: { token: Schema.String, value: Schema.String },
  ClearedCreateToken: { token: Schema.String },
  ClearedCreateTokens: {},
  ChangedCreateField: { id: Schema.String, value: Schema.String },
  SelectedCreateToggle: { group: Schema.String, value: Schema.String },
  ToggledCreateCheck: { id: Schema.String },
  SelectedCreateFaqTab: { index: Schema.Number },
  ClickedCreateFaqItem: { index: Schema.Number },
  PressedCreateSliderKey: { id: Schema.String, key: Schema.String },
  DraggedCreateSlider: { id: Schema.String, value: Schema.Number },
  ToggledCreateCardSelect: {
    id: Schema.String,
    x: Schema.Number,
    y: Schema.Number,
  },
  SelectedCreateCardOption: { id: Schema.String, value: Schema.String },
  ClosedCreateCardSelect: {},
  ClickedCreateCalendarNavigation: { direction: Schema.String },
  SelectedCreateCalendarDay: { date: Schema.String },
  PickedCreateColorChannel: {
    target: Schema.String,
    channel: Schema.String,
    xRatio: Schema.Number,
    yRatio: Schema.Number,
  },
  ClickedCreateShuffle: {},
  ClickedCreateReset: {},
  ChangedCreatePresetInput: { value: Schema.String },
  AppliedCreatePresetInput: {},
  RequestedCreatePresetCopy: { code: Schema.String },
  CopiedCreatePreset: { copied: Schema.Boolean },
  ResetCreatePresetCopy: {},
  ToggledTheme: {},
  ToggledThemeLab: {},
  ClosedThemeLab: {},
  ToggledThemeLabApply: {},
  ResetSiteTheme: {},
  SelectedTheme: { dark: Schema.Boolean },
  OpenedSearch: {},
  ClosedSearch: {},
  ChartEvent: {},
  SelectedChartVariant: { hostId: Schema.String, variant: Schema.String },
  ToggledChartSelect: { hostId: Schema.String },
  SelectedLandingShowcase: { value: Schema.String },
  ChangedLandingProjectName: { value: Schema.String },
  ToggledLandingNotifications: {},
  OpenedLandingStateDialog: {},
  ClosedLandingStateDialog: {},
  ResetLandingStateDemo: {},
  ToggledLandingSort: {},
  ChangedLandingFormEmail: { value: Schema.String },
  SubmittedLandingForm: {},
  OpenedLandingPlaygroundDialog: {},
  ClosedLandingPlaygroundDialog: {},
  SelectedLandingChartPeriod: { value: Schema.String },
  SelectedLandingChartSeries: { value: Schema.String },
  ClickedLandingCopyInstall: {},
  CompletedLandingCopyInstall: { success: Schema.Boolean },
  ClearedLandingCopyInstall: {},
  PickedLandingFramework: { value: Schema.NullOr(Schema.String) },
  PickedLandingCommand: { value: Schema.NullOr(Schema.String) },
  PickedLandingDateRange: {
    value: Schema.NullOr(
      Schema.Struct({ start: Schema.String, end: Schema.String }),
    ),
  },
})
export type DocsMessage = typeof DocsMessage.Type

export type DocsGuide = {
  readonly title: string
  readonly description?: string
  readonly toc?: ReadonlyArray<readonly [string, string]>
  readonly view: (
    h: Html.H<DocsMessage>,
    context?: {
      readonly blockCategory: string
      readonly chartVariants?: readonly string[]
      readonly chartOpenSelect?: string
    },
  ) => View.Input<DocsMessage>
}

export type DocsExampleRenderContext = {
  readonly exampleIndex: number
  readonly instance: 'hero' | 'section'
  readonly idPrefix: string
}

export type DocsExampleImplementation = {
  /** Must match the Foldkit reference title exactly; the docs shell validates
     ordering and completeness against page-metadata.ts. */
  readonly title: string
  readonly view: (
    h: Html.H<DocsMessage>,
    context: DocsExampleRenderContext,
  ) => View.Input<DocsMessage>
  /** Runnable Effect UI application source displayed with the example. */
  readonly source: string
}

export type ComponentDocsModule = {
  readonly examples: ReadonlyArray<DocsExampleImplementation>
  readonly sourcePath?: string
  readonly usage?: string
  readonly composition?: string
  readonly apiEntries?: ReadonlyArray<{
    readonly name: string
    readonly kind: string
    readonly signature: string
  }>
}

export const defineComponentDocs = (
  docs: ComponentDocsModule,
): ComponentDocsModule => docs

export type DocsExample = {
  readonly description: string
  readonly view: (
    h: Html.H<DocsMessage>,
    context?: {
      readonly blockCategory: string
      readonly chartVariants?: readonly string[]
      readonly chartOpenSelect?: string
    },
  ) => View.Input<DocsMessage>
  readonly source?: string
}

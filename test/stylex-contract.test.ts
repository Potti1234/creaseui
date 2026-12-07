import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'

const componentFiles = ['badge.ts', 'button.ts', 'card.ts', 'input.ts'] as const
const componentSources = componentFiles.map(file => ({
  file,
  source: readFileSync(`src/stylex/${file}`, 'utf8'),
}))

describe('StyleX component authoring contract', () => {
  it('does not expose unrestricted styling escape hatches at call sites', () => {
    for (const { file, source } of componentSources) {
      assert.doesNotMatch(
        source,
        /\b(?:style|class|className|unsafeStyle)\??\s*:/u,
        file,
      )
      assert.doesNotMatch(
        source,
        /props\.(?:style|class|className|unsafeStyle)\b/u,
        file,
      )
      assert.match(source, /layoutStyle\?: ComponentLayoutStyle/u, file)
    }
  })

  it('keeps the Foldkit adapter static-only so inline styles cannot be lost', () => {
    const adapter = readFileSync('src/stylex/style.ts', 'utf8')
    const contract = readFileSync('src/stylex/contracts.ts', 'utf8')

    assert.match(adapter, /ReadonlyArray<StaticStyles \| Marker>/u)
    assert.doesNotMatch(adapter, /StyleXStyles/u)
    assert.match(contract, /ComponentLayoutStyle = StaticStyles/u)
    assert.match(
      contract,
      /expectTrue<\s*_RejectedInlineLayoutStyle extends ComponentLayoutStyle \? false : true\s*>\(\)/u,
    )
  })

  it('centralizes component color, border-color, and shadow values in tokens', () => {
    const directVisualLiteral =
      /\b(?:backgroundColor|borderColor|boxShadow|color):\s*(?:'[^']*'|`[^`]*`|"[^"]*")/u

    for (const { file, source } of componentSources) {
      assert.doesNotMatch(source, directVisualLiteral, file)
    }
  })

  it('keeps Accordion behavior in the skin-neutral state module', () => {
    const accordion = readFileSync('src/stylex/accordion.ts', 'utf8')
    const viewInputs = accordion.slice(
      accordion.indexOf('export type ViewInputs'),
      accordion.indexOf('const itemDomId'),
    )

    assert.match(accordion, /from '@\/lib\/accordion-state'/u)
    assert.doesNotMatch(accordion, /export const Model =/u)
    assert.doesNotMatch(accordion, /export const update =/u)
    assert.match(accordion, /defineView</u)
    assert.doesNotMatch(
      viewInputs,
      /\b(?:style|class|className|unsafeStyle)\??\s*:/u,
    )
    assert.match(viewInputs, /layoutStyle\?: ComponentLayoutStyle/u)
  })

  it('keeps Button behavior in the skin-neutral behavior module', () => {
    const tailwind = readFileSync('src/ui/button.ts', 'utf8')
    const stylex = readFileSync('src/stylex/button.ts', 'utf8')

    assert.match(tailwind, /from '@\/lib\/button'/u)
    assert.match(stylex, /from '@\/lib\/button'/u)
    assert.doesNotMatch(stylex, /from '@\/ui\/button'/u)
    assert.match(stylex, /renderButton\(/u)
    assert.match(stylex, /renderButtonLink\(/u)
  })

  it('keeps Input behavior in the skin-neutral behavior module', () => {
    const tailwind = readFileSync('src/ui/input.ts', 'utf8')
    const stylex = readFileSync('src/stylex/input.ts', 'utf8')

    assert.match(tailwind, /from '@\/lib\/input'/u)
    assert.match(stylex, /from '@\/lib\/input'/u)
    assert.doesNotMatch(stylex, /from '@\/ui\/input'/u)
    assert.match(stylex, /renderInput\(/u)
  })

  it('keeps Textarea behavior in the skin-neutral behavior module', () => {
    const tailwind = readFileSync('src/ui/textarea.ts', 'utf8')
    const stylex = readFileSync('src/stylex/textarea.ts', 'utf8')

    assert.match(tailwind, /from '@\/lib\/textarea'/u)
    assert.match(stylex, /from '@\/lib\/textarea'/u)
    assert.doesNotMatch(stylex, /from '@\/ui\/textarea'/u)
    assert.match(stylex, /renderTextarea\(/u)
  })

  it('keeps Field behavior in the skin-neutral behavior module', () => {
    const tailwind = readFileSync('src/ui/field.ts', 'utf8')
    const stylex = readFileSync('src/stylex/field.ts', 'utf8')

    assert.match(tailwind, /from '@\/lib\/field'/u)
    assert.match(stylex, /from ['"]@\/lib\/field['"]/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/field['"]/u)
    assert.match(stylex, /renderControlField\(/u)
  })

  it('keeps Form behavior in the skin-neutral behavior module', () => {
    const tailwind = readFileSync('src/ui/form.ts', 'utf8')
    const stylex = readFileSync('src/stylex/form.ts', 'utf8')

    assert.match(tailwind, /from '@\/lib\/form'/u)
    assert.match(stylex, /from '@\/lib\/form'/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/form['"]/u)
    assert.match(stylex, /renderForm\(/u)
    assert.match(stylex, /renderErrorSummary\(/u)
  })

  it('keeps Checkbox behavior in the skin-neutral behavior module', () => {
    const tailwind = readFileSync('src/ui/checkbox.ts', 'utf8')
    const stylex = readFileSync('src/stylex/checkbox.ts', 'utf8')

    assert.match(tailwind, /from '@\/lib\/checkbox'/u)
    assert.match(stylex, /from '@\/lib\/checkbox'/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/checkbox['"]/u)
    assert.match(stylex, /renderCheckbox\(/u)
  })

  it('keeps Switch behavior in the skin-neutral behavior module', () => {
    const tailwind = readFileSync('src/ui/switch.ts', 'utf8')
    const stylex = readFileSync('src/stylex/switch.ts', 'utf8')

    assert.match(tailwind, /from '@\/lib\/switch'/u)
    assert.match(stylex, /from '@\/lib\/switch'/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/switch['"]/u)
    assert.match(stylex, /renderSwitch\(/u)
  })

  it('keeps Radio Group behavior in the skin-neutral behavior module', () => {
    const tailwind = readFileSync('src/ui/radio-group.ts', 'utf8')
    const stylex = readFileSync('src/stylex/radio-group.ts', 'utf8')

    assert.match(tailwind, /from '@\/lib\/radio-group'/u)
    assert.match(stylex, /from '@\/lib\/radio-group'/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/radio-group['"]/u)
    assert.match(stylex, /renderRadioGroup\(/u)
  })

  it('keeps both Dialog skins on the shared CreaseUI submodel', () => {
    const tailwind = readFileSync('src/ui/dialog.ts', 'utf8')
    const stylex = readFileSync('src/stylex/dialog.ts', 'utf8')

    const behavior = readFileSync('src/lib/behaviors/dialog.ts', 'utf8')
    assert.match(behavior, /import \* as Popup from '\.\/popup'/u)
    assert.match(behavior, /export const Model = S\.Struct/u)
    assert.match(
      tailwind,
      /import \* as DialogPrimitive from '@\/lib\/behaviors\/dialog'/u,
    )
    assert.match(
      stylex,
      /import \* as DialogPrimitive from '@\/lib\/behaviors\/dialog'/u,
    )
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/dialog['"]/u)
    assert.match(tailwind, /view: DialogPrimitive\.view/u)
    assert.match(stylex, /view: DialogPrimitive\.view/u)
  })

  it('keeps Sheet as a render-only specialization of Dialog in both skins', () => {
    const behavior = readFileSync('src/lib/sheet.ts', 'utf8')
    const tailwind = readFileSync('src/ui/sheet.ts', 'utf8')
    const stylex = readFileSync('src/stylex/sheet.ts', 'utf8')

    // The shared engine wraps the Dialog submodel and adds the bottom-side
    // gesture state machine; both skins only render through DialogPrimitive.
    assert.match(
      behavior,
      /import \* as Dialog from ['"][^'"]*behaviors\/dialog['"]/u,
    )
    for (const source of [tailwind, stylex]) {
      assert.match(source, /Model = SheetBehavior\.Model/u)
      assert.match(source, /update = SheetBehavior\.update/u)
      assert.match(source, /open = SheetBehavior\.open/u)
      assert.match(source, /close = SheetBehavior\.close/u)
      assert.match(source, /view: DialogPrimitive\.view/u)
      assert.match(source, /side\?: SheetSide/u)
      assert.doesNotMatch(source, /S\.Struct/u)
    }
  })

  it('shares Drawer drag physics while retaining canonical Dialog behavior', () => {
    const behavior = readFileSync('src/lib/drawer.ts', 'utf8')
    const tailwind = readFileSync('src/ui/drawer.ts', 'utf8')
    const stylex = readFileSync('src/stylex/drawer.ts', 'utf8')

    assert.match(
      behavior,
      /import \* as Dialog from ['"][^'"]*behaviors\/dialog['"]/u,
    )
    assert.match(behavior, /ReleaseDecision/u)
    assert.match(behavior, /releaseVelocity/u)
    assert.match(behavior, /CancelledSwipe/u)
    assert.match(tailwind, /@\/lib\/drawer/u)
    assert.match(stylex, /@\/lib\/drawer/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/drawer['"]/u)
  })

  it('keeps Embla lifecycle ownership shared across both Carousel skins', () => {
    const behavior = readFileSync('src/lib/carousel.ts', 'utf8')
    const tailwind = readFileSync('src/ui/carousel.ts', 'utf8')
    const stylex = readFileSync('src/stylex/carousel.ts', 'utf8')
    assert.match(behavior, /Effect\.acquireRelease/u)
    assert.match(behavior, /api\.destroy/u)
    assert.match(tailwind, /CarouselBehavior\.mountCarousel/u)
    assert.match(stylex, /CarouselBehavior\.mountCarousel/u)
    assert.doesNotMatch(tailwind, /EmblaCarousel\(/u)
    assert.doesNotMatch(stylex, /EmblaCarousel\(/u)
  })

  it('shares Disclosure across all renderers and keeps Collapsible controlled', () => {
    for (const renderer of ['ui', 'stylex', 'pleat']) {
      for (const component of ['accordion', 'banner', 'collapsible']) {
        const source = readFileSync(`src/${renderer}/${component}.ts`, 'utf8')
        assert.match(source, /@\/lib\/disclosure/u)
        assert.match(source, /DisclosureBehavior\.view/u)
      }
      const source = readFileSync(`src/${renderer}/collapsible.ts`, 'utf8')
      assert.match(source, /isOpen: props\.isOpen/u)
      assert.match(source, /onToggle: props\.onToggle/u)
      assert.doesNotMatch(source, /export const Model/u)
    }
  })

  it('shares stateless Progress normalization across both skins', () => {
    const behavior = readFileSync('src/lib/progress.ts', 'utf8')
    const tailwind = readFileSync('src/ui/progress.ts', 'utf8')
    const stylex = readFileSync('src/stylex/progress.ts', 'utf8')
    assert.match(behavior, /normalizeProgress/u)
    assert.match(tailwind, /@\/lib\/progress/u)
    assert.match(stylex, /@\/lib\/progress/u)
    assert.doesNotMatch(tailwind, /export const Model/u)
    assert.doesNotMatch(stylex, /export const Model/u)
  })

  it('keeps Skeleton and Spinner presentational with finite visual vocabularies', () => {
    for (const path of ['src/ui/skeleton.ts', 'src/stylex/skeleton.ts']) {
      const source = readFileSync(path, 'utf8')
      assert.match(source, /'text' \| 'rectangle' \| 'circle'/u)
      assert.match(source, /'sm' \| 'md' \| 'lg'/u)
      assert.match(source, /AriaHidden\(true\)/u)
      assert.doesNotMatch(source, /export const Model/u)
    }
    for (const path of ['src/ui/spinner.ts', 'src/stylex/spinner.ts']) {
      const source = readFileSync(path, 'utf8')
      assert.match(source, /isDecorative: true/u)
      assert.match(source, /'sm' \| 'md' \| 'lg'/u)
      assert.match(source, /'current' \| 'muted' \| 'primary'/u)
      assert.doesNotMatch(source, /export const Model/u)
    }
  })

  it('keeps Empty and Message as stateless semantic compositions', () => {
    for (const path of ['src/ui/empty.ts', 'src/stylex/empty.ts']) {
      const source = readFileSync(path, 'utf8')
      assert.match(source, /emptyTitle/u)
      assert.match(source, /h\.h2/u)
      assert.doesNotMatch(source, /export const Model/u)
    }
    for (const path of ['src/ui/message.ts', 'src/stylex/message.ts']) {
      const source = readFileSync(path, 'utf8')
      assert.match(source, /messageAuthor/u)
      assert.match(source, /messageMetadata/u)
      assert.match(source, /messageActions/u)
      assert.match(source, /announcement\?: 'none' \| 'status'/u)
      assert.doesNotMatch(source, /export const Model/u)
    }
  })

  it('keeps Table native, stateless, and semantically scoped in both skins', () => {
    for (const path of ['src/ui/table.ts', 'src/stylex/table.ts']) {
      const source = readFileSync(path, 'utf8')
      assert.match(source, /h\.table/u)
      assert.match(source, /h\.caption/u)
      assert.match(source, /h\.Scope\(props\.scope \?\? 'col'\)/u)
      assert.match(source, /h\.Colspan/u)
      assert.doesNotMatch(source, /export const Model/u)
    }
  })

  it('keeps both Popover skins on the shared CreaseUI submodel', () => {
    const tailwind = readFileSync('src/ui/popover.ts', 'utf8')
    const stylex = readFileSync('src/stylex/popover.ts', 'utf8')

    const behavior = readFileSync('src/lib/behaviors/popover.ts', 'utf8')
    assert.match(behavior, /import \* as Popup from '\.\/popup'/u)
    assert.match(behavior, /import \* as Animation from '\.\/animation'/u)
    assert.doesNotMatch(
      behavior,
      /import \{[^}]*\bPopover\b[^}]*\} from '@foldkit\/ui'/u,
    )
    assert.match(
      tailwind,
      /import \* as PopoverPrimitive from '@\/lib\/behaviors\/popover'/u,
    )
    assert.match(
      stylex,
      /import \* as PopoverPrimitive from '@\/lib\/behaviors\/popover'/u,
    )
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/popover['"]/u)
    assert.match(tailwind, /view: PopoverPrimitive\.view/u)
    assert.match(stylex, /view: PopoverPrimitive\.view/u)
  })

  it('binds Select value types once and shares the canonical Listbox behavior', () => {
    const tailwind = readFileSync('src/ui/select.ts', 'utf8')
    const stylex = readFileSync('src/stylex/select.ts', 'utf8')

    assert.match(
      tailwind,
      /as ListboxPrimitive from '@\/lib\/behaviors\/anchored-listbox'/u,
    )
    assert.match(
      stylex,
      /as ListboxPrimitive from '@\/lib\/behaviors\/anchored-listbox'/u,
    )
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/select['"]/u)
    assert.match(tailwind, /export const create = <\s*Value extends string/u)
    assert.match(stylex, /export const create = <\s*Value extends string/u)
    assert.doesNotMatch(
      tailwind,
      /const listbox = ListboxPrimitive\.create\(\);/u,
    )
    assert.doesNotMatch(
      stylex,
      /const listbox = ListboxPrimitive\.create\(\);/u,
    )
  })

  it('binds Combobox value types once and shares the canonical primitive behavior', () => {
    const tailwind = readFileSync('src/ui/combobox.ts', 'utf8')
    const stylex = readFileSync('src/stylex/combobox.ts', 'utf8')

    assert.match(
      tailwind,
      /as ComboboxPrimitive from '@\/lib\/behaviors\/combobox'/u,
    )
    assert.match(
      stylex,
      /as ComboboxPrimitive from '@\/lib\/behaviors\/combobox'/u,
    )
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/combobox['"]/u)
    assert.match(tailwind, /export const create = <\s*Value extends string/u)
    assert.match(stylex, /export const create = <\s*Value extends string/u)
    assert.doesNotMatch(
      tailwind,
      /const comboboxPrimitive = ComboboxPrimitive\.create<Value>\(\);/u,
    )
    assert.doesNotMatch(
      stylex,
      /const comboboxPrimitive = ComboboxPrimitive\.create<Value>\(\);/u,
    )
  })

  it('keeps Dropdown Menu interaction policy in one skin-neutral module', () => {
    const behavior = readFileSync('src/lib/dropdown-menu-behavior.ts', 'utf8')
    const tailwind = readFileSync('src/ui/dropdown-menu.ts', 'utf8')
    const stylex = readFileSync('src/stylex/dropdown-menu.ts', 'utf8')

    assert.match(tailwind, /@\/lib\/dropdown-menu-behavior/u)
    assert.match(stylex, /@\/lib\/dropdown-menu-behavior/u)
    assert.match(behavior, /export const update/u)
    assert.match(behavior, /export const keyMessage/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/dropdown-menu['"]/u)
    assert.doesNotMatch(tailwind, /const enabled = items/u)
    assert.doesNotMatch(stylex, /const enabled = items/u)
    assert.doesNotMatch(tailwind, /window\.(?:innerWidth|innerHeight)/u)
    assert.doesNotMatch(stylex, /window\.(?:innerWidth|innerHeight)/u)
  })

  it('binds Tabs values once to the shared Tabs behavior', () => {
    const tailwind = readFileSync('src/ui/tabs.ts', 'utf8')
    const stylex = readFileSync('src/stylex/tabs.ts', 'utf8')

    assert.match(tailwind, /@\/lib\/behaviors\/tabs/u)
    assert.match(stylex, /@\/lib\/behaviors\/tabs/u)
    assert.match(tailwind, /export const create = <\s*Value extends string/u)
    assert.match(stylex, /export const create = <\s*Value extends string/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/tabs['"]/u)
    assert.doesNotMatch(
      tailwind,
      /activationMode\?: TabsPrimitive\.ActivationMode/u,
    )
    assert.doesNotMatch(
      stylex,
      /activationMode\?: TabsPrimitive\.ActivationMode/u,
    )
  })

  it('keeps Toggle controlled on shared native button attributes', () => {
    const tailwind = readFileSync('src/ui/toggle.ts', 'utf8')
    const stylex = readFileSync('src/stylex/toggle.ts', 'utf8')

    assert.match(tailwind, /nativeButtonAttributes/u)
    assert.match(stylex, /nativeButtonAttributes/u)
    assert.match(tailwind, /h\.AriaPressed/u)
    assert.match(stylex, /h\.AriaPressed/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/toggle['"]/u)
    assert.doesNotMatch(tailwind, /export const Model/u)
    assert.doesNotMatch(stylex, /export const Model/u)
  })

  it('binds Toggle Group values once around shared roving-focus behavior', () => {
    const behavior = readFileSync('src/lib/toggle-group.ts', 'utf8')
    const tailwind = readFileSync('src/ui/toggle-group.ts', 'utf8')
    const stylex = readFileSync('src/stylex/toggle-group.ts', 'utf8')

    assert.match(behavior, /@\/lib\/behaviors\/roving-focus/u)
    assert.match(tailwind, /@\/lib\/toggle-group/u)
    assert.match(stylex, /@\/lib\/toggle-group/u)
    assert.match(tailwind, /export const create = <\s*Value extends string/u)
    assert.match(stylex, /export const create = <\s*Value extends string/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/toggle-group['"]/u)
    assert.match(tailwind, /selectedValues/u)
    assert.match(stylex, /selectedValues/u)
  })

  it('shares Slider range normalization across both skins', () => {
    const behavior = readFileSync('src/lib/behaviors/slider.ts', 'utf8')
    const tailwind = readFileSync('src/ui/slider.ts', 'utf8')
    const stylex = readFileSync('src/stylex/slider.ts', 'utf8')

    assert.match(behavior, /export const normalizeRange/u)
    assert.match(behavior, /export const normalizeRangeValues/u)
    assert.match(tailwind, /@\/lib\/behaviors\/slider/u)
    assert.match(stylex, /@\/lib\/behaviors\/slider/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/slider['"]/u)
    assert.match(
      tailwind,
      /\* as SliderBehavior from '@\/lib\/behaviors\/slider'/u,
    )
    assert.match(
      stylex,
      /\* as SliderBehavior from '@\/lib\/behaviors\/slider'/u,
    )
  })

  it('binds Command actions once and shares query policy', () => {
    const behavior = readFileSync('src/lib/command.ts', 'utf8')
    const tailwind = readFileSync('src/ui/command.ts', 'utf8')
    const stylex = readFileSync('src/stylex/command.ts', 'utf8')

    assert.match(behavior, /export const filterCommandItems/u)
    assert.match(tailwind, /@\/lib\/command/u)
    assert.match(stylex, /@\/lib\/command/u)
    assert.match(tailwind, /export const create = <Item extends string/u)
    assert.match(stylex, /export const create = <Item extends string/u)
    assert.doesNotMatch(
      tailwind,
      /const commandPrimitive = ComboboxPrimitive\.create<Item>\(\)/u,
    )
    assert.doesNotMatch(
      stylex,
      /const commandPrimitive = ComboboxPrimitive\.create<Item>\(\)/u,
    )
  })

  it('keeps Navigation Menu route-free and disclosures on Popover behavior', () => {
    const tailwind = readFileSync('src/ui/navigation-menu.ts', 'utf8')
    const stylex = readFileSync('src/stylex/navigation-menu.ts', 'utf8')

    assert.match(tailwind, /import \* as Popover/u)
    assert.match(stylex, /import \* as Popover/u)
    assert.match(
      tailwind,
      /NavigationMenuLayout = 'inline' \| 'scroll' \| 'responsive'/u,
    )
    assert.match(
      stylex,
      /NavigationMenuLayout = 'inline' \| 'scroll' \| 'responsive'/u,
    )
    assert.match(tailwind, /Popover\.RequestedOpen/u)
    assert.match(stylex, /Popover\.RequestedOpen/u)
    assert.doesNotMatch(tailwind, /export const Model/u)
    assert.doesNotMatch(stylex, /export const Model/u)
  })

  it('shares Menubar roving focus while delegating menu behavior', () => {
    const behavior = readFileSync('src/lib/menubar.ts', 'utf8')
    const tailwind = readFileSync('src/ui/menubar.ts', 'utf8')
    const stylex = readFileSync('src/stylex/menubar.ts', 'utf8')

    assert.match(behavior, /FocusMenubarTrigger/u)
    assert.match(tailwind, /@\/lib\/menubar/u)
    assert.match(stylex, /@\/lib\/menubar/u)
    assert.match(tailwind, /DropdownMenu\.dropdownMenu/u)
    assert.match(stylex, /DropdownMenu\.dropdownMenu/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/menubar['"]/u)
  })

  it('positions StyleX dropdown alignments on both axes', () => {
    const stylex = readFileSync('src/stylex/dropdown-menu.ts', 'utf8')

    assert.match(stylex, /alignHorizontalStart: \{ left: 0 \}/u)
    assert.match(stylex, /alignHorizontalEnd: \{ right: 0 \}/u)
    assert.match(stylex, /alignVerticalStart: \{ top: 0 \}/u)
    assert.match(stylex, /alignVerticalEnd: \{ bottom: 0 \}/u)
    assert.match(stylex, /side === 'top' \|\| side === 'bottom'/u)
  })

  it('shares Pagination range policy while keeping page state parent-owned', () => {
    const behavior = readFileSync('src/lib/pagination.ts', 'utf8')
    const tailwind = readFileSync('src/ui/pagination.ts', 'utf8')
    const stylex = readFileSync('src/stylex/pagination.ts', 'utf8')

    assert.match(behavior, /export const paginationItems/u)
    assert.match(tailwind, /@\/lib\/pagination/u)
    assert.match(stylex, /@\/lib\/pagination/u)
    assert.match(tailwind, /navigation\.kind === 'link'/u)
    assert.match(stylex, /navigation\.kind === 'link'/u)
    assert.doesNotMatch(tailwind, /export const Model/u)
    assert.doesNotMatch(stylex, /export const Model/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/pagination['"]/u)
  })

  it('shares Breadcrumb route-part and collapse policy without state', () => {
    const behavior = readFileSync('src/lib/breadcrumb.ts', 'utf8')
    const tailwind = readFileSync('src/ui/breadcrumb.ts', 'utf8')
    const stylex = readFileSync('src/stylex/breadcrumb.ts', 'utf8')

    assert.match(behavior, /export type BreadcrumbTrailItem/u)
    assert.match(behavior, /export const collapseBreadcrumbItems/u)
    assert.match(tailwind, /@\/lib\/breadcrumb/u)
    assert.match(stylex, /@\/lib\/breadcrumb/u)
    assert.doesNotMatch(tailwind, /export const Model/u)
    assert.doesNotMatch(stylex, /export const Model/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/breadcrumb['"]/u)
  })

  it('shares Alert severity and announcement semantics without state', () => {
    const behavior = readFileSync('src/lib/alert.ts', 'utf8')
    const tailwind = readFileSync('src/ui/alert.ts', 'utf8')
    const stylex = readFileSync('src/stylex/alert.ts', 'utf8')

    assert.match(behavior, /export const alertSemantics/u)
    assert.match(tailwind, /@\/lib\/alert/u)
    assert.match(stylex, /@\/lib\/alert/u)
    assert.match(tailwind, /announcement: AlertAnnouncement/u)
    assert.match(stylex, /announcement: AlertAnnouncement/u)
    assert.doesNotMatch(tailwind, /export const Model/u)
    assert.doesNotMatch(stylex, /export const Model/u)
  })

  it('keeps Alert Dialog decisions on canonical Dialog behavior', () => {
    const behavior = readFileSync('src/lib/alert-dialog.ts', 'utf8')
    const tailwind = readFileSync('src/ui/alert-dialog.ts', 'utf8')
    const stylex = readFileSync('src/stylex/alert-dialog.ts', 'utf8')

    assert.match(
      behavior,
      /import \* as Dialog from ['"][^'"]*behaviors\/dialog['"]/u,
    )
    assert.match(behavior, /ConfirmedAlertDialog/u)
    assert.match(behavior, /CancelledAlertDialog/u)
    assert.match(tailwind, /@\/lib\/alert-dialog/u)
    assert.match(stylex, /@\/lib\/alert-dialog/u)
    assert.match(tailwind, /DialogPrimitive\.view/u)
    assert.match(stylex, /DialogPrimitive\.view/u)
  })

  it('keeps Toast on one versioned notification behavior', () => {
    const behavior = readFileSync('src/lib/toast.ts', 'utf8')
    const tailwind = readFileSync('src/ui/toast.ts', 'utf8')
    const stylex = readFileSync('src/stylex/toast.ts', 'utf8')

    assert.match(behavior, /pendingDismissVersion/u)
    assert.match(behavior, /export const updateToast/u)
    assert.match(behavior, /ActivatedToast/u)
    assert.match(tailwind, /@\/lib\/toast/u)
    assert.match(stylex, /@\/lib\/toast/u)
    assert.doesNotMatch(tailwind, /Command\.define/u)
    assert.doesNotMatch(stylex, /Command\.define/u)
  })

  it('shares Tooltip ownership and versioned delay behavior across skins', () => {
    const behavior = readFileSync('src/lib/behaviors/tooltip.ts', 'utf8')
    const tailwind = readFileSync('src/ui/tooltip.ts', 'utf8')
    const stylex = readFileSync('src/stylex/tooltip.ts', 'utf8')

    assert.match(behavior, /WaitBeforeShowingTooltip/u)
    assert.match(behavior, /WaitBeforeClosingTooltip/u)
    assert.match(behavior, /export const Model = S\.Struct/u)
    assert.match(behavior, /Position\.bindAnchor/u)
    assert.match(behavior, /version/u)
    assert.match(tailwind, /@\/lib\/behaviors\/tooltip/u)
    assert.match(stylex, /@\/lib\/behaviors\/tooltip/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/tooltip['"]/u)
  })

  it('shares Hover Card ownership and versioned delay behavior across skins', () => {
    const behavior = readFileSync('src/lib/hover-card.ts', 'utf8')
    const tailwind = readFileSync('src/ui/hover-card.ts', 'utf8')
    const stylex = readFileSync('src/stylex/hover-card.ts', 'utf8')

    assert.match(behavior, /WaitBeforeShowingHoverCard/u)
    assert.match(behavior, /WaitBeforeClosingHoverCard/u)
    assert.match(tailwind, /@\/lib\/hover-card/u)
    assert.match(stylex, /@\/lib\/hover-card/u)
    assert.match(tailwind, /AnchorHoverCard/u)
    assert.match(stylex, /AnchorHoverCard/u)
    assert.doesNotMatch(stylex, /from ['"]@\/ui\/hover-card['"]/u)
  })

  it('keeps the public layout override deliberately narrow', () => {
    const contract = readFileSync('src/stylex/contracts.ts', 'utf8')
    const properties = [...contract.matchAll(/^  \| '([^']+)'$/gmu)].map(
      match => match[1],
    )

    assert.deepEqual(properties, [
      'aspectRatio',
      'alignSelf',
      'flexBasis',
      'flexGrow',
      'flexShrink',
      'gridArea',
      'gridColumn',
      'gridColumnEnd',
      'gridColumnStart',
      'gridRow',
      'gridRowEnd',
      'gridRowStart',
      'height',
      'justifySelf',
      'margin',
      'marginBlock',
      'marginBlockEnd',
      'marginBlockStart',
      'marginBottom',
      'marginInline',
      'marginInlineEnd',
      'marginInlineStart',
      'marginLeft',
      'marginRight',
      'marginTop',
      'maxHeight',
      'maxWidth',
      'minHeight',
      'minWidth',
      'order',
      'width',
    ])
  })
})

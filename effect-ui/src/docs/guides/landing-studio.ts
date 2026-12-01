import { UiSchema } from 'effect/ui'
import { Html } from 'effect/ui/html'
import { Schema } from 'effect'

import { Badge, Button, Icon, Switch } from '#components'
import {
  accentForTheme,
  DEFAULT_CONFIG,
  encodePreset,
  fontImports,
  presetCss,
} from '../../../../src/demo/create-preset'

const colors = [
  { value: 'neutral', label: 'Neutral', paint: '#52525b' },
  { value: 'emerald', label: 'Emerald', paint: '#059669' },
  { value: 'blue', label: 'Blue', paint: '#2563eb' },
  { value: 'violet', label: 'Violet', paint: '#7c3aed' },
  { value: 'orange', label: 'Orange', paint: '#ea580c' },
  { value: 'rose', label: 'Rose', paint: '#e11d48' },
] as const
const radii = [
  { value: 0, label: 'Square' },
  { value: 1, label: 'Soft' },
  { value: 1.4, label: 'Round' },
] as const
const fonts = [
  { value: 'inter', label: 'Inter' },
  { value: 'geist', label: 'Geist' },
  { value: 'geist-mono', label: 'Mono' },
] as const
const Message = UiSchema.TaggedEnum({
  SelectedColor: { color: Schema.Literals(colors.map(color => color.value)) },
  SelectedRadius: { radius: Schema.Number },
  SelectedFont: { font: Schema.String },
  ToggledNotifications: { checked: Schema.Boolean },
  ToggledMembership: {},
})
type Message = typeof Message.Type

const choices = <T extends string | number>(
  h: Html.H<Message>,
  label: string,
  items: readonly { readonly label: string; readonly value: T }[],
  current: T,
  choose: (value: T) => Message,
) =>
  h.div.class('grid gap-3').children(
    h.p.class('text-sm font-medium').children(label),
    h.div
      .class('flex flex-wrap gap-2')
      .attrs({ role: 'group', 'aria-label': label })
      .children(
        items.map(item =>
          h.button
            .key(String(item.value))
            .class('studio-choice')
            .attrs({
              type: 'button',
              'aria-pressed': item.value === current ? 'true' : 'false',
            })
            .on('click', choose(item.value))
            .children(item.label),
        ),
      ),
  )

export const LandingStudio = Html.component({
  name: 'CreaseThemeStudio',
  model: Schema.Struct({
    color: Schema.Literals(colors.map(color => color.value)),
    radius: Schema.Number,
    font: Schema.String,
    notifications: Schema.Boolean,
    joined: Schema.Boolean,
  }),
  message: Message,
}).make({
  init: () => ({
    color: 'emerald',
    radius: 1.4,
    font: 'inter',
    notifications: true,
    joined: false,
  }),
  update: {
    SelectedColor: ($, { color }) => $.evolve({ color }),
    SelectedRadius: ($, { radius }) => $.evolve({ radius }),
    SelectedFont: ($, { font }) => $.evolve({ font }),
    ToggledNotifications: ($, { checked }) =>
      $.evolve({ notifications: checked }),
    ToggledMembership: $ => $.evolve({ joined: joined => !joined }),
  },
  view: (h, model) => {
    const config = {
      ...DEFAULT_CONFIG,
      ...accentForTheme(model.color),
      chartColor: model.color,
      radius: model.radius,
      font: model.font,
    }
    const css = `${fontImports(config)}\n${presetCss(config).replaceAll('.create-board-theme', '.landing-studio-preview')}`
    const member = (initials: string, name: string, role?: string) =>
      h.div
        .key(initials)
        .class('flex items-center gap-3')
        .attr('role', role === undefined ? 'status' : undefined)
        .children(
          h.span
            .class(
              'grid size-9 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold',
            )
            .children(initials),
          h.div
            .class('flex-1')
            .children(
              h.p.class('text-sm font-medium').children(name),
              role === undefined
                ? undefined
                : h.p.class('text-xs text-muted-foreground').children(role),
            ),
          h.span
            .class('text-xs text-muted-foreground')
            .children(
              role === undefined
                ? Icon(h, { name: 'check', size: 'xs' })
                : 'Member',
            ),
        )

    return h.section
      .attr('id', 'theme-studio')
      .class('mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20')
      .children(
        h.div
          .class('mb-8 flex max-w-2xl flex-col gap-3 md:mb-10')
          .children(
            h.h2
              .class(
                'text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl',
              )
              .children('Make it yours.'),
            h.p
              .class(
                'max-w-xl leading-relaxed text-pretty text-muted-foreground',
              )
              .children(
                'A different color, a softer corner, a new typeface. Same components. A completely different feeling.',
              ),
          ),
        h.div
          .class('grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14')
          .children(
            h.div.class('flex flex-col gap-7').children(
              h.div.class('grid gap-2').children(
                h.p.class('text-sm font-medium').children('Accent color'),
                h.div
                  .class('flex flex-wrap items-center gap-1')
                  .attrs({
                    role: 'group',
                    'aria-label': 'Theme studio accent color',
                  })
                  .children(
                    colors.map(color =>
                      h.button
                        .key(color.value)
                        .class('studio-swatch')
                        .attrs({
                          type: 'button',
                          'aria-label': `Studio ${color.label}`,
                          'aria-pressed':
                            color.value === model.color ? 'true' : 'false',
                        })
                        .on(
                          'click',
                          Message.SelectedColor({ color: color.value }),
                        )
                        .children(
                          h.span
                            .style({ backgroundColor: color.paint })
                            .children(
                              color.value === model.color
                                ? Icon(h, { name: 'check', size: 'xs' })
                                : undefined,
                            ),
                        ),
                    ),
                  ),
              ),
              choices(h, 'Corner radius', radii, model.radius, radius =>
                Message.SelectedRadius({ radius }),
              ),
              choices(h, 'Typeface', fonts, model.font, font =>
                Message.SelectedFont({ font }),
              ),
              h.a
                .attr('href', '/create')
                .class(
                  'inline-flex items-center gap-2 self-start text-sm text-muted-foreground hover:text-foreground',
                )
                .children(
                  'Open the theme builder',
                  Icon(h, { name: 'arrow-up-right', size: 'xs' }),
                ),
            ),
            h.div.class('landing-studio min-w-0').children(
              new Html.Element('style').children(css) as never,
              h.div
                .class(
                  'landing-studio-preview grid min-h-[420px] place-items-center rounded-2xl bg-muted/40 p-5 sm:p-10',
                )
                .attr('data-studio-preview', '')
                .children(
                  h.div
                    .class(
                      'w-full max-w-md overflow-hidden rounded-[calc(var(--radius)+8px)] bg-card text-card-foreground shadow-[0_0_0_1px_var(--border),0_16px_40px_-20px_rgba(0,0,0,0.15)]',
                    )
                    .children(
                      h.div
                        .class('flex items-center gap-3 border-b p-6')
                        .children(
                          h.span
                            .class(
                              'grid size-10 shrink-0 place-items-center rounded-[var(--radius)] bg-primary text-primary-foreground',
                            )
                            .children(Icon(h, { name: 'blocks', size: 'sm' })),
                          h.div
                            .class('flex-1')
                            .children(
                              h.h3
                                .class('font-semibold')
                                .children('Studio workspace'),
                              h.p
                                .class('text-sm text-muted-foreground')
                                .children('A space for your best ideas.'),
                            ),
                          Badge<Message>(h, { variant: 'secondary' }).children(
                            'Pro',
                          ),
                        ),
                      h.div.class('grid gap-4 p-6').children(
                        member('AL', 'Alex Lee', 'Designer'),
                        member('JM', 'Jamie Morgan', 'Developer'),
                        model.joined
                          ? member('YOU', 'You joined the workspace')
                          : undefined,
                        h.div.class('border-t pt-4').children(
                          Switch(h, {
                            id: 'studio-notifications',
                            props: { checked: model.notifications },
                            label: 'Workspace notifications',
                            description: 'Keep up with your team.',
                            onToggle: ({ checked }) =>
                              Message.ToggledNotifications({ checked }),
                          }),
                        ),
                        Button(h, {
                          onPress: Message.ToggledMembership(),
                        }).children(
                          Icon(h, {
                            name: model.joined ? 'check' : 'plus',
                            size: 'xs',
                            dataIcon: 'inline-start',
                          }),
                          model.joined
                            ? 'Joined the workspace'
                            : 'Join this workspace',
                        ),
                      ),
                    ),
                ),
              h.p
                .class('mt-3 break-all font-mono text-xs text-muted-foreground')
                .children(
                  `--primary · --radius · --font-sans / ${encodePreset(config)}`,
                ),
            ),
          ),
      )
  },
})

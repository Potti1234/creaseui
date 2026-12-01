const aliases: Readonly<Record<string, string>> = {
  'circle-help': 'circle-question-mark',
  'file-bar-chart': 'file-chart-column',
  'pie-chart': 'chart-pie',
}

export const previewIconName = (name: string) =>
  Object.hasOwn(aliases, name) ? aliases[name]! : name

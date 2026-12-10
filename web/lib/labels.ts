// Interface text for the site's own components, in each language. Fumadocs' own UI (search, theme
// switcher, table of contents) is translated by its language presets in lib/layout.shared.tsx.
const EN = {
  madeBy: 'Made by',
  viewSource: 'View source on GitHub',
};

const ZH: typeof EN = {
  madeBy: '制作：',
  viewSource: '在 GitHub 上查看源代码',
};

export type Labels = typeof EN;

export function labels(lang?: string): Labels {
  return lang?.startsWith('zh') ? ZH : EN;
}

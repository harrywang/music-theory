import { isZh } from './i18n';

// Interface text for the site's own pages and components, in each language. Fumadocs' own UI (search, theme
// switcher, table of contents) is translated by its language presets in lib/layout.shared.tsx.
const EN = {
  videoLecture: 'Video lecture',
  transcript: 'Transcript of the video',
  show: 'Show',
  hide: 'Hide',
  play: 'Play',
  pause: 'Pause',
  stop: 'Stop',
  loop: 'Loop',
  metronome: 'Metronome',
  countIn: 'Count-in',
  speed: 'Speed',
  midi: 'Download as MIDI',
  loadingNotation: 'Loading notation…',
  full: 'Full screen',
  exitFull: 'Exit full screen',
  pianoLabels: 'Click a key to hear it.',
  pianoBlank: 'Name each key, then click it to hear it and check.',
  guitarNames: 'Click any position to hear it. Open strings are left of the nut.',
  guitarBlank: 'Name each position, then click it to hear the note and check.',
  string: 'string',
  open: 'open',
  fret: 'fret',
  madeBy: 'Made by',
  viewSource: 'View source on GitHub',
  siteName: 'Music Theory Library',
  allBooks: 'All Books',
  homeBadge: 'Open textbooks',
  homeIntro:
    'Open music theory textbooks, each in two editions: the book as published, and an interactive edition where the notation plays, the diagrams are redrawn and the keyboards sound. In English and Chinese.',
  openTextbook: 'Open textbook',
  readOriginal: 'Read the Original',
  openInteractive: 'Open the Interactive Edition',
  aboutBook: 'About this book',
  bookSource: 'The original',
};

const ZH: typeof EN = {
  videoLecture: '视频讲座',
  transcript: '视频文字稿',
  show: '展开',
  hide: '收起',
  play: '播放',
  pause: '暂停',
  stop: '停止',
  loop: '循环',
  metronome: '节拍器',
  countIn: '预备拍',
  speed: '速度',
  midi: '下载 MIDI',
  loadingNotation: '正在加载乐谱…',
  full: '全屏',
  exitFull: '退出全屏',
  pianoLabels: '点击琴键即可试听。',
  pianoBlank: '先说出每个键的音名，再点击琴键试听并核对。',
  guitarNames: '点击任意位置即可试听。琴枕左侧为空弦。',
  guitarBlank: '先说出每个位置的音名，再点击试听并核对。',
  string: '弦',
  open: '空弦',
  fret: '品',
  madeBy: '制作：',
  viewSource: '在 GitHub 上查看源代码',
  siteName: '乐理文库',
  allBooks: '全部书籍',
  homeBadge: '开放教材',
  homeIntro: '开放的乐理教材，每本都有两个版本：按原书呈现的原版，以及乐谱可播放、图表重绘、琴键可试听的互动版。提供英文与中文。',
  openTextbook: '开放教材',
  readOriginal: '阅读原版',
  openInteractive: '打开互动版',
  aboutBook: '关于本书',
  bookSource: '英文原书',
};

export type Labels = typeof EN;

export function labels(lang?: string): Labels {
  return isZh(lang) ? ZH : EN;
}

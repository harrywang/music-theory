// Interface text for the site's own components, in each language. Fumadocs' own UI (search, theme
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
};

export type Labels = typeof EN;

export function labels(lang?: string): Labels {
  return lang?.startsWith('zh') ? ZH : EN;
}

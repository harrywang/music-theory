// Fundamentals of Music Theory: what the site needs to know about this book.
// The shape of this file is described in the root README ("Adding a book").

export default {
  order: 1,
  title: { en: 'Fundamentals of Music Theory', zh: '乐理基础' },
  short: { en: 'Fundamentals of Music Theory', zh: '乐理基础' },
  authors: {
    en: 'Michael Edwards, John Kitchen, Nikki Moran, Zack Moir and Richard Worth · The University of Edinburgh, 2021',
    zh: 'Michael Edwards、John Kitchen、Nikki Moran、Zack Moir、Richard Worth · 爱丁堡大学，2021 年',
  },
  intro: {
    en: "The University of Edinburgh's open textbook on the building blocks of stave notation: notes and clefs, scales and keys, intervals, rhythm and metre, chords, cadences and modulation. Each section links its video lecture and includes the full transcript.",
    zh: '爱丁堡大学的开放教材，讲解五线谱记谱法的基本要素：音名与谱号、音阶与调、音程、节奏与节拍、和弦、终止式与转调。每一节都附有视频讲座链接和完整的文字稿。',
  },
  license: {
    name: 'CC BY-SA 4.0',
    url: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  source: { url: 'https://doi.org/10.2218/ED.9781912669226' },
  // The chapter the edition cards open.
  start: 'introduction',

  editions: {
    original: {
      description: { en: 'The book as published, with its original figures.', zh: '按原书呈现，保留书中的原始插图。' },
      features: {
        en: ['Every chapter, video lecture link and transcript', 'The book’s own notation figures, at their printed size'],
        zh: ['全部章节、视频讲座链接与文字稿', '书中原有的乐谱插图，保持印刷尺寸'],
      },
    },
    interactive: {
      description: {
        en: 'The same book with playable notation (MIDI) and clickable keyboards.',
        zh: '同一本书，乐谱可播放（MIDI），琴键与指板可点击试听。',
      },
      features: {
        en: [
          '82 notation figures redrawn as scores you can play',
          'Diagrams redrawn, including the circle of fifths',
          'Keyboards and a guitar fretboard you can click to hear',
        ],
        zh: ['82 幅乐谱插图重绘为可播放的乐谱', '图表重绘，包括五度圈', '琴键与吉他指板可点击试听每个音'],
      },
    },
  },

  // Each chapter file: its URL slug, title and one-line description. A missing title comes from the file's H1.
  chapters: {
    '00-front-matter': {
      slug: 'introduction',
      title: { en: 'Front Matter', zh: '前言' },
      description: {
        en: 'Title page, licence, preface, contributors, and how this textbook is structured.',
        zh: '书名页、许可协议、序言、贡献者，以及本教材的结构。',
      },
    },
    '01-critical-context': {
      slug: 'critical-context',
      title: { en: '0 · Music Theory in Critical and Global Context', zh: '0 · 批判与全球视野中的乐理' },
      description: {
        en: 'What this book covers, what sort of theory this is, and where its ideas come from.',
        zh: '本书涵盖哪些内容、这是一种怎样的理论，以及这些观念从何而来。',
      },
    },
    '02-notes-scales-notation': {
      slug: 'notes-scales-notation',
      title: { en: '1 · Musical Notes, Scales and the Rudiments of Notation', zh: '1 · 音名、音阶与记谱基础' },
      description: {
        en: 'Naming notes, clefs and ledger lines, octaves, the major scale, rhythm, modes, triads and primary chords.',
        zh: '音名、谱号与加线、八度、大调音阶、节奏、调式、三和弦与正三和弦。',
      },
    },
    '03-tonal-music-language': {
      slug: 'tonal-music-language',
      title: { en: '2 · Tonal Music Language', zh: '2 · 调性音乐语言' },
      description: {
        en: 'Sharps and flats, keys and key signatures, the circle of fifths, minor scales and intervals.',
        zh: '升号与降号、调与调号、五度圈、小调音阶与音程。',
      },
    },
    '04-time-and-rhythm': {
      slug: 'time-and-rhythm',
      title: { en: '3 · Musical Time and Rhythm', zh: '3 · 音乐中的时间与节奏' },
      description: {
        en: 'Rhythmic duration, tuplets, ties and dots, metre, anacrusis, phrases and form.',
        zh: '时值、连音、连音线与附点、节拍、弱起、乐句与曲式。',
      },
    },
    '05-more-on-chords': {
      slug: 'more-on-chords',
      title: { en: '4 · More on Chords', zh: '4 · 和弦进阶' },
      description: {
        en: 'Triad types and inversions, cadences, building triads, harmonising melodies and seventh chords.',
        zh: '三和弦的类型与转位、终止式、构建三和弦、为旋律配和声与七和弦。',
      },
    },
    '06-reference-guide': {
      slug: 'reference-guide',
      title: { en: '5 · Code-Breaking Reference Guide', zh: '5 · 乐理“解码”参考指南' },
      description: {
        en: 'Scale degrees, Roman numerals, inversions, lead-sheet chord symbols and figured bass.',
        zh: '音级、罗马数字、转位、流行和弦符号与数字低音。',
      },
    },
    '07-chord-functions': {
      slug: 'chord-functions',
      title: { en: '6 · Chord Functions in Practice', zh: '6 · 和弦功能的实践' },
      description: {
        en: 'Chord inversions, cadences, chord names, common progressions and modulation.',
        zh: '和弦转位、终止式、和弦名称、常用和弦进行与转调。',
      },
    },
  },

  // A translated H1 "# 主题 1：…" gives the Chinese title "1 · …", so the sidebar matches the chapter.
  zhTitle(h1) {
    const m = /^主题\s*(\d+)[：:]\s*(.+)$/.exec(h1 ?? '');
    return m ? `${m[1]} · ${m[2].trim()}` : undefined;
  },

  // The book's About page (/docs/<book>), in Markdown. {{original}} and {{interactive}} are the editions' URLs.
  about: {
    en: `This is **Fundamentals of Music Theory** by Michael Edwards, John Kitchen, Nikki Moran,
Zack Moir and Richard Worth (The University of Edinburgh, 2021), converted from the book's Word file,
in two editions:

- **[Original]({{original}})**: the book as published, with its original figures.
- **[Interactive Edition]({{interactive}})**: the same text, with the notation figures redrawn
  as playable scores (play, loop, tempo, metronome, MIDI download) and the keyboard figures drawn as keyboards
  you can click to hear. Figures quoting copyrighted songs keep the book's image.

## Licence

The book is published under a Creative Commons Attribution-ShareAlike 4.0 International licence
([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)) unless otherwise indicated.
© Michael Edwards, John Kitchen, Nikki Moran, Zack Moir, Richard Worth, University of Edinburgh.
DOI: [10.2218/ED.9781912669226](https://doi.org/10.2218/ED.9781912669226).
Both editions on this site, including the redrawn figures, are shared under the same licence.

## How to read it

- **Video lectures** are linked at the start of each section. They are hosted by the University of Edinburgh.
- **Transcripts** of each video are at the end of its section. Open the *Transcript* box to read it.
`,
    zh: `本书是爱丁堡大学开放教材 **Fundamentals of Music Theory**（《乐理基础》，作者 Michael Edwards、John Kitchen、
Nikki Moran、Zack Moir、Richard Worth，2021 年）的简体中文译本，共两个版本：

- **[原版]({{original}})**：按原书呈现，保留书中的原始插图。
- **[互动版]({{interactive}})**：同样的文字，书中的五线谱插图重绘为可播放的乐谱（播放、循环、速度、
  节拍器、下载 MIDI），琴键与吉他指板插图重绘为可点击试听的乐器。引用受版权保护歌曲的插图保留原书图片。

## 许可协议

原书以知识共享署名—相同方式共享 4.0 国际许可协议
（[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans)）发布（另有说明者除外）。
© Michael Edwards, John Kitchen, Nikki Moran, Zack Moir, Richard Worth, University of Edinburgh。
DOI：[10.2218/ED.9781912669226](https://doi.org/10.2218/ED.9781912669226)。
本站的中文译本及重绘插图依相同许可协议共享。译文为非官方翻译，如有出入，以英文原书为准。

## 阅读说明

- **视频讲座**链接位于每一节的开头，由爱丁堡大学托管（英文）。
- 每段视频的**文字稿**位于该节末尾，点开“视频文字稿”即可阅读。
- 音名（C、D、E♭…）、和弦符号与罗马数字级数保持原样。
`,
  },
};

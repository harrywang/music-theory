// A Practical Approach to Understanding Music Theory: what the site needs to know about this book.
// The shape of this file is described in the root README ("Adding a book").

export default {
  order: 2,
  title: { en: 'A Practical Approach to Understanding Music Theory', zh: '实用乐理入门' },
  short: { en: 'Practical Music Theory', zh: '实用乐理入门' },
  authors: {
    en: 'Charles Brooks, DMA · Digital Press at Collier Library, University of North Alabama, 2022',
    zh: 'Charles Brooks（音乐艺术博士）· 北阿拉巴马大学 Collier 图书馆数字出版社，2022 年',
  },
  intro: {
    en: 'An open textbook that teaches music theory the way you learn a language: first how music is written and read, then intervals, form, scales and modes, harmony and rhythm, and finally how to practice and perform. Written for musicians who play by ear, music business students and audio engineers.',
    zh: '一本像学语言一样教乐理的开放教材：先学音乐怎样记写和阅读，再学音程、曲式、音阶与调式、和声与节奏，最后讲如何练习与演奏。写给靠耳朵演奏的乐手、音乐商业专业的学生和录音师。',
  },
  license: {
    name: 'CC BY-NC 4.0',
    url: 'https://creativecommons.org/licenses/by-nc/4.0/',
  },
  source: { url: 'https://una.pressbooks.pub/music-theory/' },
  start: 'introduction',

  editions: {
    original: {
      description: { en: 'The book as published, with its original figures.', zh: '按原书呈现，保留书中的原始插图。' },
      features: {
        en: ['Every section, in the book’s order', 'The book’s own figures, at their printed size'],
        zh: ['全部章节，按原书顺序', '书中原有的插图，保持印刷尺寸'],
      },
    },
    interactive: {
      description: {
        en: 'The same book with playable notation (MIDI), redrawn diagrams and a clickable keyboard.',
        zh: '同一本书，乐谱可播放（MIDI），图表重绘，琴键可点击试听。',
      },
      features: {
        en: [
          'Notation figures redrawn as scores you can play',
          'Diagrams redrawn, from the circle of fifths to sonata form',
          'A keyboard you can click to hear each note',
        ],
        zh: ['乐谱插图重绘为可播放的乐谱', '图表全部重绘，从五度圈到奏鸣曲式', '琴键可点击试听每个音'],
      },
    },
  },

  // Each chapter file: its URL slug and one-line description. Titles come from the file's H1.
  chapters: {
    '00-front-matter': {
      slug: 'front-matter',
      description: { en: 'Title page, license, dedication and acknowledgements.', zh: '书名页、许可协议、献词与致谢。' },
    },
    '01-introduction': {
      slug: 'introduction',
      description: {
        en: 'Who this book is for, and how it teaches music theory as a language.',
        zh: '本书写给谁，以及为什么要像学语言一样学乐理。',
      },
    },
    '02-basics': {
      slug: 'basics',
      description: {
        en: 'The staff, clefs, range, the grand staff, the music alphabet and the math of music.',
        zh: '五线谱、谱号、音域、大谱表、音名字母与音乐中的数学。',
      },
    },
    '03-reading-music': {
      slug: 'reading-music',
      description: {
        en: 'Half and whole steps, accidentals, intervals and their inversions, texture, dynamics and articulation.',
        zh: '半音与全音、变音记号、音程及其转位、织体、力度与奏法。',
      },
    },
    '04-form-and-structure': {
      slug: 'form-and-structure',
      description: {
        en: 'Binary and ternary form, song structure, sonata allegro form and jazz formats.',
        zh: '二部曲式与三部曲式、歌曲结构、奏鸣曲式与爵士乐的曲式。',
      },
    },
    '05-scales': {
      slug: 'scales',
      description: {
        en: 'Building the major scale and the natural, harmonic and melodic minor scales.',
        zh: '构建大调音阶，以及自然小调、和声小调与旋律小调音阶。',
      },
    },
    '06-flavor-of-music': {
      slug: 'flavor-of-music',
      description: {
        en: 'Major, minor and the emotional colour of scales, leading into the modes.',
        zh: '大调、小调与音阶的情感色彩，并由此引出调式。',
      },
    },
    '07-modes': {
      slug: 'modes',
      description: { en: 'The seven modes and how musicians use scales.', zh: '七种调式，以及音乐家如何运用音阶。' },
    },
    '08-circle-of-fifths': {
      slug: 'circle-of-fifths',
      description: {
        en: 'Key signatures, enharmonic tones, the overtone series, chord construction and diatonic harmony.',
        zh: '调号、等音、泛音列、和弦构成与自然音和声。',
      },
    },
    '09-rhythm-notation': {
      slug: 'rhythm-notation',
      description: {
        en: 'Note values, counting rhythm, the whole-note breakdown, meter, time signatures and mixed meter.',
        zh: '音符时值、数节奏、全音符的细分、节拍、拍号与混合节拍。',
      },
    },
    '10-practice-application-performance': {
      slug: 'practice-application-performance',
      description: { en: 'How to practice, apply and perform what the book teaches.', zh: '如何练习、运用并演奏书中所学。' },
    },
  },

  // The book's five parts, shown as separators in the sidebar before their first section.
  parts: {
    '02-basics': { en: 'Section One', zh: '第一部分' },
    '05-scales': { en: 'Section Two: Melody', zh: '第二部分：旋律' },
    '08-circle-of-fifths': { en: 'Section Three: Harmony', zh: '第三部分：和声' },
    '09-rhythm-notation': { en: 'Section Four: Rhythm', zh: '第四部分：节奏' },
    '10-practice-application-performance': { en: 'Section Five: Putting It All Together', zh: '第五部分：融会贯通' },
  },

  about: {
    en: `This is **A Practical Approach to Understanding Music Theory** by Charles Brooks (Digital Press at
Collier Library, University of North Alabama, 2022), converted from the book's EPUB, in two editions:

- **[Original]({{original}})**: the book as published, with its original figures.
- **[Interactive Edition]({{interactive}})**: the same text, with the notation figures redrawn
  as playable scores (play, loop, tempo, metronome, MIDI download), the diagrams (the circle of fifths, sonata
  form, the whole-note breakdown) redrawn with Mermaid, and the keyboard drawn as one you can click to hear.

## License

The book is licensed under a Creative Commons Attribution-NonCommercial 4.0 International License
([CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)), except where otherwise noted.
© 2022 Charles B. Brooks. The original is online at [una.pressbooks.pub/music-theory](https://una.pressbooks.pub/music-theory/).
Both editions on this site, including the redrawn figures, are shared under the same license, for non-commercial use.
`,
    zh: `本书是 Charles Brooks 所著开放教材 **A Practical Approach to Understanding Music Theory**（《实用乐理入门》，
北阿拉巴马大学 Collier 图书馆数字出版社，2022 年）的简体中文译本，共两个版本：

- **[原版]({{original}})**：按原书呈现，保留书中的原始插图。
- **[互动版]({{interactive}})**：同样的文字，书中的五线谱插图重绘为可播放的乐谱（播放、循环、速度、
  节拍器、下载 MIDI），图表（五度圈、奏鸣曲式、全音符分解等）用 Mermaid 重绘，琴键插图重绘为可点击试听的键盘。

## 许可协议

原书以知识共享署名—非商业性使用 4.0 国际许可协议
（[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)）发布（另有说明者除外）。
© 2022 Charles B. Brooks。英文原版在线阅读：[una.pressbooks.pub/music-theory](https://una.pressbooks.pub/music-theory/)。
本站的中文译本及重绘插图依相同许可协议共享，仅限非商业用途。译文为非官方翻译，如有出入，以英文原书为准。
`,
  },
};

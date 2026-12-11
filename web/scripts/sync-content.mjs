// Build the two editions for Fumadocs:
//   Original    ../chapters/*.md (converted from the book's EPUB by tools/convert.py)  -> content/docs/original
//   Interactive ../chapters-v2/*.md (the same text with figure blocks)                  -> content/docs/interactive
// ../chapters-zh/ translates chapters-v2/ and serves both editions in Chinese (*.zh.mdx); the Original drops the
// figure blocks so the book's figures show. Also copies the figures to public/images/<edition>, and alphaTab's
// script, music font and soundfont to public/alphatab.
// Run: node scripts/sync-content.mjs  (also runs automatically before dev/build)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import GithubSlugger from 'github-slugger';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const enDir = join(root, 'chapters');
const v2Dir = join(root, 'chapters-v2');
const zhDir = join(root, 'chapters-zh');
const docsDir = join(here, '..', 'content', 'docs');
const imgOut = join(here, '..', 'public', 'images');

// Each chapter file: its URL slug, and a one-line description in each language. Titles come from the file's H1.
export const META = {
  '00-front-matter': {
    slug: 'front-matter',
    en: 'Title page, license, dedication and acknowledgements.',
    zh: '书名页、许可协议、献词与致谢。',
  },
  '01-introduction': {
    slug: 'introduction',
    en: 'Who this book is for, and how it teaches music theory as a language.',
    zh: '本书写给谁，以及为什么要像学语言一样学乐理。',
  },
  '02-basics': {
    slug: 'basics',
    en: 'The staff, clefs, range, the grand staff, the music alphabet and the math of music.',
    zh: '五线谱、谱号、音域、大谱表、音名字母与音乐中的数学。',
  },
  '03-reading-music': {
    slug: 'reading-music',
    en: 'Half and whole steps, accidentals, intervals and their inversions, texture, dynamics and articulation.',
    zh: '半音与全音、变音记号、音程及其转位、织体、力度与奏法。',
  },
  '04-form-and-structure': {
    slug: 'form-and-structure',
    en: 'Binary and ternary form, song structure, sonata allegro form and jazz formats.',
    zh: '二部曲式与三部曲式、歌曲结构、奏鸣曲式与爵士乐的曲式。',
  },
  '05-scales': {
    slug: 'scales',
    en: 'Building the major scale and the natural, harmonic and melodic minor scales.',
    zh: '构建大调音阶，以及自然小调、和声小调与旋律小调音阶。',
  },
  '06-flavor-of-music': {
    slug: 'flavor-of-music',
    en: 'Major, minor and the emotional colour of scales, leading into the modes.',
    zh: '大调、小调与音阶的情感色彩，并由此引出调式。',
  },
  '07-modes': {
    slug: 'modes',
    en: 'The seven modes and how musicians use scales.',
    zh: '七种调式，以及音乐家如何运用音阶。',
  },
  '08-circle-of-fifths': {
    slug: 'circle-of-fifths',
    en: 'Key signatures, enharmonic tones, the overtone series, chord construction and diatonic harmony.',
    zh: '调号、等音、泛音列、和弦构成与自然音和声。',
  },
  '09-rhythm-notation': {
    slug: 'rhythm-notation',
    en: 'Note values, counting rhythm, the whole-note breakdown, meter, time signatures and mixed meter.',
    zh: '音符时值、数节奏、全音符的细分、节拍、拍号与混合节拍。',
  },
  '10-practice-application-performance': {
    slug: 'practice-application-performance',
    en: 'How to practice, apply and perform what the book teaches.',
    zh: '如何练习、运用并演奏书中所学。',
  },
};

// The book's five parts, shown as separators in the sidebar before their first section.
const PARTS = {
  '02-basics': ['Section One', '第一部分'],
  '05-scales': ['Section Two: Melody', '第二部分：旋律'],
  '08-circle-of-fifths': ['Section Three: Harmony', '第三部分：和声'],
  '09-rhythm-notation': ['Section Four: Rhythm', '第四部分：节奏'],
  '10-practice-application-performance': ['Section Five: Putting It All Together', '第五部分：融会贯通'],
};

// Headings of a chapter, as Fumadocs ids (github-slugger).
function headingIds(md) {
  const slugger = new GithubSlugger();
  return md
    .split('\n')
    .filter((l) => /^#{2,6} /.test(l))
    .map((l) => slugger.slug(l.replace(/^#+ /, '').replace(/[*_`]/g, '').trim()));
}

const js = (s) => JSON.stringify(s.trim());

const BOOKS = [
  {
    dir: enDir,
    slug: 'original',
    title: ['Original', '原版'],
    description: ['The book as published, with its original figures.', '按原书呈现，保留书中的原始插图。'],
  },
  {
    dir: v2Dir,
    slug: 'interactive',
    title: ['Interactive Edition', '互动版'],
    description: [
      'The same book with playable notation (MIDI), redrawn diagrams and a clickable keyboard.',
      '同一本书，乐谱可播放（MIDI），图表重绘，琴键可点击试听。',
    ],
  },
];

// The Original edition shows the book's figures: drop the figure blocks after figure lines.
const withoutFigureBlocks = (md) =>
  md.replace(/(\]\(images\/[^)]+\)[^\n]*\n)\s*\n```(?:alphatex|piano|guitar|mermaid)\n[\s\S]*?\n```\n/g, '$1');

// A figure followed by a figure block -> the redrawn, interactive version in its place. A caption printed with the
// figure ("![..](..)*caption*") stays below it.
function interactive(md) {
  const img = String.raw`!\[([^\]]*)\]\(([^)]+)\)[ \t]*(\*[^\n]*\*)?[ \t]*\n\s*`;
  const after = (caption) => (caption ? `\n\n${caption}` : '');
  md = md.replace(
    new RegExp(`^${img}^\`\`\`alphatex\n([\\s\\S]*?)^\`\`\`$`, 'gm'),
    (_, alt, src, caption, tex) => `<ScorePlayer tex={${JSON.stringify(tex.trim())}} />${after(caption)}`,
  );
  md = md.replace(
    new RegExp(`^${img}^\`\`\`piano\n\\s*(\\S+)\\s+(\\S+)(?:\\s+(\\S+))?\\s*\n^\`\`\`$`, 'gm'),
    (_, alt, src, caption, from, to, mode = 'book') => `<Piano from="${from}" to="${to}" mode="${mode}" />${after(caption)}`,
  );
  md = md.replace(
    new RegExp(`^${img}^\`\`\`mermaid\n([\\s\\S]*?)^\`\`\`$`, 'gm'),
    (_, alt, src, caption, chart) => `<MermaidFigure chart={${JSON.stringify(chart.trim())}} />${after(caption)}`,
  );
  md = md.replace(
    new RegExp(`^${img}^\`\`\`guitar\n\\s*(\\d+)?\\s*(names|blank)?\\s*\n^\`\`\`$`, 'gm'),
    (_, alt, src, caption, frets = '12', mode = 'names') => `<Guitar frets={${Number(frets)}} mode="${mode}" />${after(caption)}`,
  );
  return md;
}

// Escape characters that MDX would treat as JSX/expressions.
function escapeProse(line) {
  return line
    .replace(/<br\s*\/?>/g, '\u0000BR\u0000')
    .replace(/[{}]/g, (c) => `\\${c}`)
    .replace(/</g, '&lt;')
    .replace(/\u0000BR\u0000/g, '<br />');
}

function convert(md, book, lang, anchors = {}) {
  const prefix = lang === 'zh' ? '/zh' : '';
  // Links between chapter files (03-reading-music.md#accidentals) -> site URLs; in Chinese, map the anchor.
  md = md.replace(/\]\((\d\d-[a-z0-9-]+)\.md(#[^)]*)?\)/g, (all, file, hash = '') => {
    const meta = META[file];
    if (!meta) return all;
    const id = hash.slice(1);
    const mapped = lang === 'zh' && id ? `#${anchors[file]?.[id] ?? id}` : hash;
    return `](${prefix}/docs/${book.slug}/${meta.slug}${mapped})`;
  });
  md = md.replace(/\]\(images\//g, `](/images/${book.slug}/`);
  md = interactive(md);
  md = md.replace(/^# .*\n/m, ''); // Fumadocs renders the frontmatter title
  // Leave fenced code and the figure components as they are; escape the prose.
  const fences = [];
  md = md.replace(/^```[\s\S]*?^```/gm, (block) => {
    fences.push(block);
    return `\u0001FENCE${fences.length - 1}\u0001`;
  });
  md = md
    .split('\n')
    .map((l) => (l.includes('\u0001FENCE') || /^<(ScorePlayer|Piano|Guitar|MermaidFigure) /.test(l) ? l : escapeProse(l)))
    .join('\n');
  md = md.replace(/\u0001FENCE(\d+)\u0001/g, (_, i) => fences[Number(i)]);
  return md.replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

const h1 = (md) => /^# (.+)$/m.exec(md)?.[1].trim();
const frontmatter = (title, description) => `---\ntitle: ${js(title)}\ndescription: ${js(description)}\n---\n\n`;

// alphaTab runtime files (script for its worker/worklet, music font, soundfont), served as they are.
const atSrc = join(here, '..', 'node_modules', '@coderline', 'alphatab', 'dist');
const atOut = join(here, '..', 'public', 'alphatab');
rmSync(atOut, { recursive: true, force: true });
mkdirSync(atOut, { recursive: true });
cpSync(join(atSrc, 'alphaTab.min.js'), join(atOut, 'alphaTab.min.js'));
cpSync(join(atSrc, 'font'), join(atOut, 'font'), { recursive: true });
cpSync(join(atSrc, 'soundfont', 'sonivox.sf2'), join(atOut, 'sonivox.sf2'));

rmSync(docsDir, { recursive: true, force: true });
mkdirSync(docsDir, { recursive: true });
rmSync(imgOut, { recursive: true, force: true });
// Figure widths from the EPUB, read by components/mdx/figure.tsx (same names in both editions).
cpSync(join(enDir, 'images', 'sizes.json'), join(here, '..', 'content', 'image-sizes.json'));

const files = readdirSync(enDir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();

// English heading id -> Chinese heading id, per chapter, by position (check-zh.mjs keeps them aligned).
const anchors = {};
for (const file of files) {
  const zhFile = join(zhDir, file);
  if (!existsSync(zhFile)) continue;
  const en = headingIds(readFileSync(join(v2Dir, file), 'utf8'));
  const zh = headingIds(readFileSync(zhFile, 'utf8'));
  anchors[file.replace(/\.md$/, '')] = Object.fromEntries(en.map((id, i) => [id, zh[i] ?? id]));
}

for (const book of BOOKS) {
  const outDir = join(docsDir, book.slug);
  mkdirSync(outDir, { recursive: true });
  cpSync(join(enDir, 'images'), join(imgOut, book.slug), { recursive: true, filter: (f) => !f.endsWith('.json') });

  const pagesEn = [];
  const pagesZh = [];
  let zhCount = 0;
  for (const file of files) {
    const key = file.replace(/\.md$/, '');
    const meta = META[key];
    if (!meta) throw new Error(`No metadata for ${file}`);
    if (PARTS[key]) {
      pagesEn.push(`---${PARTS[key][0]}---`);
      pagesZh.push(`---${PARTS[key][1]}---`);
    }
    pagesEn.push(meta.slug);
    pagesZh.push(meta.slug);

    const en = readFileSync(join(book.dir, file), 'utf8');
    writeFileSync(join(outDir, `${meta.slug}.mdx`), frontmatter(h1(en), meta.en) + convert(en, book, 'en'));

    // Chinese, if translated (otherwise the site falls back to English).
    const zhFile = join(zhDir, file);
    if (existsSync(zhFile)) {
      let zh = readFileSync(zhFile, 'utf8');
      if (book.slug === 'original') zh = withoutFigureBlocks(zh);
      writeFileSync(join(outDir, `${meta.slug}.zh.mdx`), frontmatter(h1(zh), meta.zh) + convert(zh, book, 'zh', anchors));
      zhCount++;
    }
  }
  const meta = (i, pages) => JSON.stringify({ title: book.title[i], description: book.description[i], root: true, pages }, null, 2) + '\n';
  writeFileSync(join(outDir, 'meta.json'), meta(0, pagesEn));
  writeFileSync(join(outDir, 'meta.zh.json'), meta(1, pagesZh));
  console.log(`synced ${files.length} chapters of ${book.slug} (${zhCount} in Chinese) -> content/docs/${book.slug}`);
}

writeFileSync(
  join(docsDir, 'index.mdx'),
  `---
title: About this site
description: Two editions of A Practical Approach to Understanding Music Theory, built from the same text.
---

This site carries **A Practical Approach to Understanding Music Theory** by Charles Brooks (Digital Press at
Collier Library, University of North Alabama, 2022), converted from the book's EPUB, in two editions:

- **[Original](/docs/original/introduction)**: the book as published, with its original figures.
- **[Interactive Edition](/docs/interactive/introduction)**: the same text, with the notation figures redrawn
  as playable scores (play, loop, tempo, metronome, MIDI download), the diagrams (the circle of fifths, sonata
  form, the whole-note breakdown) redrawn with Mermaid, and the keyboard drawn as one you can click to hear.

## License

The book is licensed under a Creative Commons Attribution-NonCommercial 4.0 International License
([CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)), except where otherwise noted.
© 2022 Charles B. Brooks. The original is online at [una.pressbooks.pub/music-theory](https://una.pressbooks.pub/music-theory/).
Both editions on this site, including the redrawn figures, are shared under the same license, for non-commercial use.
`,
);

writeFileSync(
  join(docsDir, 'index.zh.mdx'),
  `---
title: 关于本站
description: 《实用乐理入门》的两个版本，基于同一份文本。
---

本站收录 Charles Brooks 所著开放教材 **A Practical Approach to Understanding Music Theory**（《实用乐理入门》，
北阿拉巴马大学 Collier 图书馆数字出版社，2022 年）的简体中文译本，共两个版本：

- **[原版](/zh/docs/original/introduction)**：按原书呈现，保留书中的原始插图。
- **[互动版](/zh/docs/interactive/introduction)**：同样的文字，书中的五线谱插图重绘为可播放的乐谱（播放、循环、速度、
  节拍器、下载 MIDI），图表（五度圈、奏鸣曲式、全音符分解等）用 Mermaid 重绘，琴键插图重绘为可点击试听的键盘。

## 许可协议

原书以知识共享署名—非商业性使用 4.0 国际许可协议
（[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans)）发布（另有说明者除外）。
© 2022 Charles B. Brooks。英文原版在线阅读：[una.pressbooks.pub/music-theory](https://una.pressbooks.pub/music-theory/)。
本站的中文译本及重绘插图依相同许可协议共享，仅限非商业用途。译文为非官方翻译，如有出入，以英文原书为准。
`,
);

writeFileSync(
  join(docsDir, 'meta.json'),
  JSON.stringify({ title: 'Practical Music Theory', pages: ['index', ...BOOKS.map((b) => b.slug)] }, null, 2) + '\n',
);
writeFileSync(
  join(docsDir, 'meta.zh.json'),
  JSON.stringify({ title: '实用乐理入门', pages: ['index', ...BOOKS.map((b) => b.slug)] }, null, 2) + '\n',
);

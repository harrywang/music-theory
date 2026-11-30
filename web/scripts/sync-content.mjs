// Convert ../chapters/*.md (converted from the Word file by tools/convert.py) into content/docs/*.mdx
// for Fumadocs, and copy ../chapters/images into public/images.
// Run: node scripts/sync-content.mjs  (also runs automatically before dev/build)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import GithubSlugger from '../node_modules/.pnpm/github-slugger@2.0.0/node_modules/github-slugger/index.js';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const docsDir = join(here, '..', 'content', 'docs');
const imgRoot = join(here, '..', 'public', 'images');

// Two books from the same source: the original conversion (chapters/) and the interactive
// edition (chapters-v2/), where notation figures are playable and keyboards are drawn.
const BOOKS = [
  {
    dir: 'chapters',
    slug: 'original',
    title: 'Fundamentals of Music Theory',
    description: 'The book as published, with its original figures.',
  },
  {
    dir: 'chapters-v2',
    slug: 'interactive',
    title: 'Interactive Edition',
    description: 'The same book with playable notation (MIDI) and clickable keyboards.',
  },
];

export const META = {
  '00-front-matter': {
    slug: 'introduction',
    title: 'Front Matter',
    description: 'Title page, licence, preface, contributors, and how this textbook is structured.',
  },
  '01-critical-context': {
    slug: 'critical-context',
    title: '0 · Music Theory in Critical and Global Context',
    description: 'What this book covers, what sort of theory this is, and where its ideas come from.',
  },
  '02-notes-scales-notation': {
    slug: 'notes-scales-notation',
    title: '1 · Musical Notes, Scales and the Rudiments of Notation',
    description: 'Naming notes, clefs and ledger lines, octaves, the major scale, rhythm, modes, triads and primary chords.',
  },
  '03-tonal-music-language': {
    slug: 'tonal-music-language',
    title: '2 · Tonal Music Language',
    description: 'Sharps and flats, keys and key signatures, the circle of fifths, minor scales and intervals.',
  },
  '04-time-and-rhythm': {
    slug: 'time-and-rhythm',
    title: '3 · Musical Time and Rhythm',
    description: 'Rhythmic duration, tuplets, ties and dots, metre, anacrusis, phrases and form.',
  },
  '05-more-on-chords': {
    slug: 'more-on-chords',
    title: '4 · More on Chords',
    description: 'Triad types and inversions, cadences, building triads, harmonising melodies and seventh chords.',
  },
  '06-reference-guide': {
    slug: 'reference-guide',
    title: '5 · Code-Breaking Reference Guide',
    description: 'Scale degrees, Roman numerals, inversions, lead-sheet chord symbols and figured bass.',
  },
  '07-chord-functions': {
    slug: 'chord-functions',
    title: '6 · Chord Functions in Practice',
    description: 'Chord inversions, cadences, chord names, common progressions and modulation.',
  },
};

// Chinese titles and descriptions (chapters-zh/ holds the translation of chapters-v2/).
const ZH = {
  '00-front-matter': ['前言', '书名页、许可协议、序言、贡献者，以及本教材的结构。'],
  '01-critical-context': ['0 · 批判与全球视野中的乐理', '本书涵盖哪些内容、这是一种怎样的理论，以及这些观念从何而来。'],
  '02-notes-scales-notation': ['1 · 音名、音阶与记谱基础', '音名、谱号与加线、八度、大调音阶、节奏、调式、三和弦与正三和弦。'],
  '03-tonal-music-language': ['2 · 调性音乐语言', '升号与降号、调与调号、五度圈、小调音阶与音程。'],
  '04-time-and-rhythm': ['3 · 音乐中的时间与节奏', '时值、连音、连音线与附点、节拍、弱起、乐句与曲式。'],
  '05-more-on-chords': ['4 · 和弦进阶', '三和弦的类型与转位、终止式、构建三和弦、为旋律配和声与七和弦。'],
  '06-reference-guide': ['5 · 乐理“解码”参考指南', '音级、罗马数字、转位、流行和弦符号与数字低音。'],
  '07-chord-functions': ['6 · 和弦功能的实践', '和弦转位、终止式、和弦名称、常用和弦进行与转调。'],
};
const ZH_BOOKS = {
  original: ['原版', '按原书呈现，保留书中的原始插图。'],
  interactive: ['互动版', '同一本书，乐谱可播放（MIDI），琴键与指板可点击试听。'],
};
const zhDir = join(root, 'chapters-zh');

// Headings of a chapter (outside fenced blocks), as Fumadocs ids (github-slugger).
function headingIds(md) {
  const slugger = new GithubSlugger();
  return md
    .replace(/^```[\s\S]*?^```$/gm, '')
    .split('\n')
    .filter((l) => /^#{2,6} /.test(l))
    .map((l) =>
      slugger.slug(
        l
          .replace(/^#+ /, '')
          .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
          .replace(/[*_`]/g, '')
          .trim(),
      ),
    );
}

// English heading id -> Chinese heading id, per chapter, by position (check-zh.mjs keeps them aligned).
function anchorMaps() {
  const maps = {};
  for (const file of readdirSync(zhDir).filter((f) => /^\d\d-.*\.md$/.test(f))) {
    const key = file.replace(/\.md$/, '');
    const en = headingIds(readFileSync(join(root, 'chapters-v2', file), 'utf8'));
    const zh = headingIds(readFileSync(join(zhDir, file), 'utf8'));
    maps[key] = Object.fromEntries(en.map((id, i) => [id, zh[i] ?? id]));
  }
  return maps;
}

// The Original edition shows the book's figures: drop the interactive blocks after figure lines.
const withoutFigureBlocks = (md) =>
  md.replace(/(\]\(images\/[^)]+\)[^\n]*\n)\s*\n```(?:alphatex|piano|guitar|mermaid)\n[\s\S]*?\n```\n/g, '$1');

const js = (s) => JSON.stringify(s.trim());

// Escape characters that MDX would treat as JSX/expressions, outside inline code.
function escapeProse(line) {
  return line
    .split(/(`[^`]*`)/)
    .map((part, i) => {
      if (i % 2 === 1) return part;
      return part
        .replace(/<br\s*\/?>/g, '\u0000BR\u0000')
        .replace(/<(\/?)(sup|sub)>/g, '\u0000$1$2\u0000')
        .replace(/[{}]/g, (c) => `\\${c}`)
        .replace(/</g, '&lt;')
        .replace(/\u0000BR\u0000/g, '<br />')
        .replace(/\u0000(\/?)(sup|sub)\u0000/g, '<$1$2>');
    })
    .join('');
}

// A figure followed by a ```alphatex block -> a notation player that replaces the figure.
// A figure followed by a ```piano block ("from to [mode]") -> a drawn, clickable keyboard.
function interactive(md) {
  // A figure line may end with an italic caption ("![..](..)*caption*"): it is kept, below the redrawn figure.
  const img = String.raw`!\[([^\]]*)\]\(([^)]+)\)[ \t]*(\*[^\n]*\*)?[ \t]*\n\s*`;
  md = md.replace(
    new RegExp(`^${img}^\`\`\`alphatex\n([\\s\\S]*?)^\`\`\`$`, 'gm'),
    (_, alt, src, caption, tex) =>
      `<ScorePlayer tex={${JSON.stringify(tex.trim())}} />${caption ? `\n\n${caption}` : ''}`,
  );
  md = md.replace(
    new RegExp(`^${img}^\`\`\`piano\n\\s*(\\S+)\\s+(\\S+)(?:\\s+(\\S+))?\\s*\n^\`\`\`$`, 'gm'),
    (_, alt, src, caption, from, to, mode = 'book') =>
      `<Piano from="${from}" to="${to}" mode="${mode}" />${caption ? `\n\n${caption}` : ''}`,
  );
  // ```mermaid block -> the diagram redrawn with Mermaid.
  md = md.replace(
    new RegExp(`^${img}^\`\`\`mermaid\n([\\s\\S]*?)^\`\`\`$`, 'gm'),
    (_, alt, src, caption, chart) =>
      `<MermaidFigure chart={${JSON.stringify(chart.trim())}} />${caption ? `\n\n${caption}` : ''}`,
  );
  // ```guitar block: "[frets] [mode]" -> a drawn, clickable guitar fretboard (standard tuning).
  md = md.replace(
    new RegExp(`^${img}^\`\`\`guitar\n\\s*(\\d+)?\\s*(names|blank)?\\s*\n^\`\`\`$`, 'gm'),
    (_, alt, src, caption, frets = '12', mode = 'names') =>
      `<Guitar frets={${Number(frets)}} mode="${mode}" />${caption ? `\n\n${caption}` : ''}`,
  );
  return md;
}

function convert(md, book, lang = 'en', key = '', anchors = {}) {
  const prefix = lang === 'zh' ? '/zh' : '';
  // In Chinese, heading ids are the Chinese headings: map English anchors to them.
  const anchor = (file, hash) => {
    if (!hash || lang !== 'zh') return hash;
    const id = hash.slice(1);
    return `#${anchors[file]?.[id] ?? id}`;
  };
  // Links between chapter files (02-notes-scales-notation.md#11-musical-notes) -> site URLs.
  md = md.replace(/\]\((\d\d-[a-z0-9-]+)\.md(#[^)]*)?\)/g, (all, file, hash = '') => {
    const meta = META[file];
    return meta ? `](${prefix}/docs/${book.slug}/${meta.slug}${anchor(file, hash)})` : all;
  });
  // Links within the chapter (#anchor).
  if (lang === 'zh') md = md.replace(/\]\((#[^)]+)\)/g, (_, hash) => `](${anchor(key, hash)})`);
  // Images live in public/images/<book>.
  md = md.replace(/\]\(images\//g, `](/images/${book.slug}/`);
  md = interactive(md);

  // Protect fenced code.
  const fences = [];
  md = md.replace(/^```[\s\S]*?^```/gm, (block) => {
    fences.push(block);
    return `\u0001FENCE${fences.length - 1}\u0001`;
  });
  // HTML comments (pandoc list separators) are not shown.
  md = md.replace(/^<!--[\s\S]*?-->\s*$/gm, '');

  // Drop the chapter H1: Fumadocs renders the frontmatter title.
  md = md.replace(/^# .*\n/m, '');

  const lines = md.split('\n').map((line) => {
    if (line.includes('\u0001FENCE') || /^<(ScorePlayer|Piano|Guitar|MermaidFigure) /.test(line)) return line;
    // "Video: [title](url)" -> a link card to the lecture.
    const v = /^(?:Video|视频)[:：]\s*\[([^\]]+)\]\(([^)]+)\)\s*$/.exec(line);
    if (v) return `<VideoLink title={${js(v[1])}} href={${js(v[2])}} />`;
    return escapeProse(line);
  });

  // "### Transcript of the Video" sections (up to the next heading) -> collapsible blocks,
  // so they don't flood the page or the table of contents.
  const out = [];
  let open = false;
  for (const line of lines) {
    const h = /^(#{1,6}) (.*)$/.exec(line);
    if (h && open) {
      out.push('', '</Transcript>', '');
      open = false;
    }
    if (h && /^(Transcript of the Video|视频文字稿)$/i.test(h[2].trim())) {
      out.push('<Transcript>', '');
      open = true;
      continue;
    }
    out.push(line);
  }
  if (open) out.push('', '</Transcript>');
  md = out.join('\n');

  md = md.replace(/\u0001FENCE(\d+)\u0001/g, (_, i) => fences[Number(i)]);
  md = md.replace(/\n{3,}/g, '\n\n');
  return md.trim() + '\n';
}

// alphaTab runtime files (script for its worker/worklet, music font, soundfont), served as-is.
const atSrc = join(here, '..', 'node_modules', '@coderline', 'alphatab', 'dist');
const atOut = join(here, '..', 'public', 'alphatab');
rmSync(atOut, { recursive: true, force: true });
mkdirSync(atOut, { recursive: true });
cpSync(join(atSrc, 'alphaTab.min.js'), join(atOut, 'alphaTab.min.js'));
cpSync(join(atSrc, 'font'), join(atOut, 'font'), { recursive: true });
cpSync(join(atSrc, 'soundfont', 'sonivox.sf2'), join(atOut, 'sonivox.sf2'));

rmSync(docsDir, { recursive: true, force: true });
mkdirSync(docsDir, { recursive: true });
rmSync(imgRoot, { recursive: true, force: true });

const frontmatter = (title, description) =>
  `---\ntitle: ${js(title)}\ndescription: ${js(description)}\n---\n\n`;

// Figure widths from the Word file, read by components/mdx/figure.tsx (same names in both books).
cpSync(join(root, 'chapters', 'images', 'sizes.json'), join(here, '..', 'content', 'image-sizes.json'));

const anchors = existsSync(zhDir) ? anchorMaps() : {};

for (const book of BOOKS) {
  const srcDir = join(root, book.dir);
  const outDir = join(docsDir, book.slug);
  mkdirSync(outDir, { recursive: true });
  cpSync(join(srcDir, 'images'), join(imgRoot, book.slug), { recursive: true, filter: (f) => !f.endsWith('.json') });

  const pages = [];
  let zhCount = 0;
  for (const file of readdirSync(srcDir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort()) {
    const key = file.replace(/\.md$/, '');
    const meta = META[key];
    if (!meta) throw new Error(`No metadata for ${book.dir}/${file}`);
    const body = convert(readFileSync(join(srcDir, file), 'utf8'), book);
    writeFileSync(join(outDir, `${meta.slug}.mdx`), frontmatter(meta.title, meta.description) + body);
    pages.push(meta.slug);

    // Chinese, if translated (otherwise the site falls back to English).
    const zhFile = join(zhDir, file);
    if (existsSync(zhFile)) {
      let zh = readFileSync(zhFile, 'utf8');
      if (book.slug === 'original') zh = withoutFigureBlocks(zh);
      const zhBody = convert(zh, book, 'zh', key, anchors);
      // Title from the translated H1 ("# 主题 1：…" -> "1 · …"), so the sidebar matches the chapter.
      const h1 = /^# 主题\s*(\d+)[：:]\s*(.+)$/m.exec(zh);
      const zhTitle = h1 ? `${h1[1]} · ${h1[2].trim()}` : ZH[key][0];
      writeFileSync(join(outDir, `${meta.slug}.zh.mdx`), frontmatter(zhTitle, ZH[key][1]) + zhBody);
      zhCount++;
    }
  }
  writeFileSync(
    join(outDir, 'meta.json'),
    JSON.stringify({ title: book.title, description: book.description, root: true, pages }, null, 2) + '\n',
  );
  writeFileSync(
    join(outDir, 'meta.zh.json'),
    JSON.stringify({ title: ZH_BOOKS[book.slug][0], description: ZH_BOOKS[book.slug][1], root: true, pages }, null, 2) + '\n',
  );
  console.log(`synced ${pages.length} chapters of ${book.dir} (${zhCount} in Chinese) -> content/docs/${book.slug}`);
}

writeFileSync(
  join(docsDir, 'index.mdx'),
  `---
title: About this site
description: Two editions of Fundamentals of Music Theory, built from the same converted text.
---

This site carries **Fundamentals of Music Theory** by Michael Edwards, John Kitchen, Nikki Moran,
Zack Moir and Richard Worth (The University of Edinburgh, 2021), converted from the book's Word file,
in two editions:

- **[Original](/docs/original/introduction)**: the book as published, with its original figures.
- **[Interactive Edition](/docs/interactive/introduction)**: the same text, with the notation figures redrawn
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
);

writeFileSync(
  join(docsDir, 'index.zh.mdx'),
  `---
title: 关于本站
description: 《乐理基础》的两个版本，基于同一份转换文本。
---

本站收录爱丁堡大学开放教材 **Fundamentals of Music Theory**（《乐理基础》，作者 Michael Edwards、John Kitchen、
Nikki Moran、Zack Moir、Richard Worth，2021 年）的简体中文译本，共两个版本：

- **[原版](/zh/docs/original/introduction)**：按原书呈现，保留书中的原始插图。
- **[互动版](/zh/docs/interactive/introduction)**：同样的文字，书中的五线谱插图重绘为可播放的乐谱（播放、循环、速度、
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
);

writeFileSync(
  join(docsDir, 'meta.zh.json'),
  JSON.stringify({ title: '乐理基础', pages: ['index', ...BOOKS.map((b) => b.slug)] }, null, 2) + '\n',
);

writeFileSync(
  join(docsDir, 'meta.json'),
  JSON.stringify({ title: 'Fundamentals of Music Theory', pages: ['index', ...BOOKS.map((b) => b.slug)] }, null, 2) + '\n',
);

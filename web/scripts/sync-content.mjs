// Convert ../chapters/*.md (converted from the book's EPUB by tools/convert.py) and their Chinese translation in
// ../chapters-zh/ into content/docs/*.mdx and *.zh.mdx for Fumadocs, and copy ../chapters/images into public/images.
// Run: node scripts/sync-content.mjs  (also runs automatically before dev/build)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import GithubSlugger from 'github-slugger';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const enDir = join(root, 'chapters');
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

// Escape characters that MDX would treat as JSX/expressions.
function escapeProse(line) {
  return line
    .replace(/<br\s*\/?>/g, '\u0000BR\u0000')
    .replace(/[{}]/g, (c) => `\\${c}`)
    .replace(/</g, '&lt;')
    .replace(/\u0000BR\u0000/g, '<br />');
}

function convert(md, lang, anchors = {}) {
  const prefix = lang === 'zh' ? '/zh' : '';
  // Links between chapter files (03-reading-music.md#accidentals) -> site URLs; in Chinese, map the anchor.
  md = md.replace(/\]\((\d\d-[a-z0-9-]+)\.md(#[^)]*)?\)/g, (all, file, hash = '') => {
    const meta = META[file];
    if (!meta) return all;
    const id = hash.slice(1);
    const mapped = lang === 'zh' && id ? `#${anchors[file]?.[id] ?? id}` : hash;
    return `](${prefix}/docs/${meta.slug}${mapped})`;
  });
  md = md.replace(/\]\(images\//g, '](/images/');
  md = md.replace(/^# .*\n/m, ''); // Fumadocs renders the frontmatter title
  md = md.split('\n').map(escapeProse).join('\n');
  return md.replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

const h1 = (md) => /^# (.+)$/m.exec(md)?.[1].trim();
const frontmatter = (title, description) => `---\ntitle: ${js(title)}\ndescription: ${js(description)}\n---\n\n`;

rmSync(docsDir, { recursive: true, force: true });
mkdirSync(docsDir, { recursive: true });
rmSync(imgOut, { recursive: true, force: true });
cpSync(join(enDir, 'images'), imgOut, { recursive: true, filter: (f) => !f.endsWith('.json') });
// Figure widths from the EPUB, read by components/mdx/figure.tsx.
cpSync(join(enDir, 'images', 'sizes.json'), join(here, '..', 'content', 'image-sizes.json'));

const files = readdirSync(enDir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();

// English heading id -> Chinese heading id, per chapter, by position (check-zh.mjs keeps them aligned).
const anchors = {};
for (const file of files) {
  const zhFile = join(zhDir, file);
  if (!existsSync(zhFile)) continue;
  const en = headingIds(readFileSync(join(enDir, file), 'utf8'));
  const zh = headingIds(readFileSync(zhFile, 'utf8'));
  anchors[file.replace(/\.md$/, '')] = Object.fromEntries(en.map((id, i) => [id, zh[i] ?? id]));
}

const pagesEn = [];
const pagesZh = [];
let zhCount = 0;
for (const file of files) {
  const key = file.replace(/\.md$/, '');
  const meta = META[key];
  if (!meta) throw new Error(`No metadata for chapters/${file}`);
  if (PARTS[key]) {
    pagesEn.push(`---${PARTS[key][0]}---`);
    pagesZh.push(`---${PARTS[key][1]}---`);
  }
  pagesEn.push(meta.slug);
  pagesZh.push(meta.slug);

  const en = readFileSync(join(enDir, file), 'utf8');
  writeFileSync(join(docsDir, `${meta.slug}.mdx`), frontmatter(h1(en), meta.en) + convert(en, 'en'));

  // Chinese, if translated (otherwise the site falls back to English).
  const zhFile = join(zhDir, file);
  if (existsSync(zhFile)) {
    const zh = readFileSync(zhFile, 'utf8');
    writeFileSync(join(docsDir, `${meta.slug}.zh.mdx`), frontmatter(h1(zh), meta.zh) + convert(zh, 'zh', anchors));
    zhCount++;
  }
}

writeFileSync(
  join(docsDir, 'meta.json'),
  JSON.stringify({ title: 'A Practical Approach to Understanding Music Theory', root: true, pages: pagesEn }, null, 2) + '\n',
);
writeFileSync(
  join(docsDir, 'meta.zh.json'),
  JSON.stringify({ title: '实用乐理入门', root: true, pages: pagesZh }, null, 2) + '\n',
);
console.log(`synced ${files.length} chapters (${zhCount} in Chinese) -> content/docs`);

// Build every book in ../books for Fumadocs. Each book is a folder with a book.mjs (see the root README) and:
//   chapters/     the converted book                          -> content/docs/<book>/original
//   chapters-v2/  the same text with figure blocks (optional)  -> content/docs/<book>/interactive
//   chapters-zh/  the Chinese translation of chapters-v2/ (optional; serves both editions as *.zh.mdx, and the
//                 Original drops its figure blocks so the book's figures show)
// Also writes content/books.json (what the app's pages know about each book), copies the figures to
// public/images/<book>/<edition>, and alphaTab's script, music font and soundfont to public/alphatab.
// Run: node scripts/sync-content.mjs  (also runs automatically before dev/build)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import GithubSlugger from 'github-slugger';
import { loadBooks, chapterFiles } from './books.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const contentDir = join(here, '..', 'content');
const docsDir = join(contentDir, 'docs');
const imgOut = join(here, '..', 'public', 'images');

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

// The Original edition shows the book's figures: drop the figure blocks after figure lines.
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

function convert(md, { book, edition, lang, key, anchors, widths }) {
  const prefix = lang === 'zh' ? '/zh' : '';
  // In Chinese, heading ids are the Chinese headings: map English anchors to them.
  const anchor = (file, hash) => {
    if (!hash || lang !== 'zh') return hash;
    const id = hash.slice(1);
    return `#${anchors[file]?.[id] ?? id}`;
  };
  // Links between chapter files (02-basics.md#the-staff) -> site URLs.
  md = md.replace(/\]\((\d\d-[a-z0-9-]+)\.md(#[^)]*)?\)/g, (all, file, hash = '') => {
    const chapter = book.chapters[file];
    return chapter ? `](${prefix}/docs/${book.slug}/${edition.slug}/${chapter.slug}${anchor(file, hash)})` : all;
  });
  // Links within the chapter (#anchor).
  if (lang === 'zh') md = md.replace(/\]\((#[^)]+)\)/g, (_, hash) => `](${anchor(key, hash)})`);
  // Images live in public/images/<book>/<edition>. The figure's printed width (from the source file) rides along as
  // the image title, which components/mdx/figure.tsx reads, so a small symbol stays small.
  md = md.replace(/\]\(images\/([^)\s]+)\)/g, (_, name) => {
    const w = widths[name];
    return `](/images/${book.slug}/${edition.slug}/${name}${w ? ` "width=${w}"` : ''})`;
  });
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
  return md.replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

const h1 = (md) => /^# (.+)$/m.exec(md)?.[1].trim();
const frontmatter = (title, description) => `---\ntitle: ${js(title)}\ndescription: ${js(description)}\n---\n\n`;
const json = (data) => JSON.stringify(data, null, 2) + '\n';
const LANGS = ['en', 'zh'];

function syncBook(book) {
  const outBook = join(docsDir, book.slug);
  const sourceDir = join(book.dir, 'chapters');
  const sizesFile = join(sourceDir, 'images', 'sizes.json');
  const widths = existsSync(sizesFile) ? JSON.parse(readFileSync(sizesFile, 'utf8')) : {};
  // chapters-zh/ translates the interactive text where there is one.
  const zhSource = book.editions.at(-1).dir;

  // English heading id -> Chinese heading id, per chapter, by position (check-zh.mjs keeps them aligned).
  const anchors = {};
  for (const file of chapterFiles(sourceDir)) {
    const zhFile = book.zhDir && join(book.zhDir, file);
    if (!zhFile || !existsSync(zhFile)) continue;
    const en = headingIds(readFileSync(join(zhSource, file), 'utf8'));
    const zh = headingIds(readFileSync(zhFile, 'utf8'));
    anchors[file.replace(/\.md$/, '')] = Object.fromEntries(en.map((id, i) => [id, zh[i] ?? id]));
  }

  for (const edition of book.editions) {
    const outDir = join(outBook, edition.slug);
    mkdirSync(outDir, { recursive: true });
    const images = existsSync(join(edition.dir, 'images')) ? join(edition.dir, 'images') : join(sourceDir, 'images');
    cpSync(images, join(imgOut, book.slug, edition.slug), { recursive: true, filter: (f) => !f.endsWith('.json') });

    const pages = { en: [], zh: [] };
    let zhCount = 0;
    for (const file of chapterFiles(edition.dir)) {
      const key = file.replace(/\.md$/, '');
      const chapter = book.chapters[key];
      if (!chapter) throw new Error(`books/${book.slug}/book.mjs has no entry in chapters for ${key}`);
      const part = book.parts?.[key];
      if (part) for (const lang of LANGS) pages[lang].push(`---${part[lang] ?? part.en}---`);
      for (const lang of LANGS) pages[lang].push(chapter.slug);

      const opts = { book, edition, key, anchors, widths };
      const en = readFileSync(join(edition.dir, file), 'utf8');
      const title = chapter.title?.en ?? h1(en);
      writeFileSync(join(outDir, `${chapter.slug}.mdx`), frontmatter(title, chapter.description.en) + convert(en, { ...opts, lang: 'en' }));

      // Chinese, if translated (otherwise the site falls back to English).
      const zhFile = book.zhDir && join(book.zhDir, file);
      if (zhFile && existsSync(zhFile)) {
        let zh = readFileSync(zhFile, 'utf8');
        if (edition.slug === 'original') zh = withoutFigureBlocks(zh);
        const zhTitle = book.zhTitle?.(h1(zh)) ?? chapter.title?.zh ?? h1(zh);
        const zhDescription = chapter.description.zh ?? chapter.description.en;
        writeFileSync(join(outDir, `${chapter.slug}.zh.mdx`), frontmatter(zhTitle, zhDescription) + convert(zh, { ...opts, lang: 'zh' }));
        zhCount++;
      }
    }
    const description = edition.description ?? {};
    const meta = (lang) =>
      json({ title: edition.title[lang], description: description[lang] ?? description.en, root: true, pages: pages[lang] });
    writeFileSync(join(outDir, 'meta.json'), meta('en'));
    writeFileSync(join(outDir, 'meta.zh.json'), meta('zh'));
    const count = pages.en.filter((p) => !p.startsWith('---')).length;
    console.log(`synced ${count} chapters of ${book.slug}/${edition.slug} (${zhCount} in Chinese)`);
  }

  // The book's About page (its own URL, /docs/<book>) and the book's place in the sidebar.
  const editionUrl = (lang, slug) => `${lang === 'zh' ? '/zh' : ''}/docs/${book.slug}/${slug}/${book.start}`;
  const about = (lang) =>
    (book.about?.[lang] ?? book.about?.en ?? '').replace(/\{\{(\w+)\}\}/g, (all, slug) =>
      book.editions.some((e) => e.slug === slug) ? editionUrl(lang, slug) : all,
    );
  const aboutTitle = { en: 'About This Book', zh: '关于本书' };
  for (const lang of LANGS) {
    const suffix = lang === 'en' ? '' : `.${lang}`;
    writeFileSync(join(outBook, `index${suffix}.mdx`), frontmatter(aboutTitle[lang], book.title[lang] ?? book.title.en) + about(lang));
    writeFileSync(
      join(outBook, `meta${suffix}.json`),
      json({ title: book.short[lang] ?? book.short.en, pages: ['index', ...book.editions.map((e) => e.slug)] }),
    );
  }
}

const books = await loadBooks();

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
rmSync(join(contentDir, 'image-sizes.json'), { force: true });
for (const book of books) syncBook(book);

writeFileSync(join(docsDir, 'meta.json'), json({ pages: books.map((b) => b.slug) }));

// What the app's own pages (home page, book layouts) need to know about each book.
writeFileSync(
  join(contentDir, 'books.json'),
  json(
    books.map((b) => ({
      slug: b.slug,
      title: b.title,
      short: b.short,
      authors: b.authors,
      intro: b.intro,
      license: b.license,
      source: b.source,
      start: b.start,
      editions: b.editions.map(({ slug, title, description, features }) => ({ slug, title, description, features })),
    })),
  ),
);

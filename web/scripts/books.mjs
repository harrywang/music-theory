// The books in ../books, and what the sync and check scripts share about them. A book is a folder with a book.mjs
// (see the root README).
import { readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const booksDir = join(here, '..', '..', 'books');

// Book folder names that would clash with the site's own paths, or with the old Fundamentals URLs that redirect.
const RESERVED = new Set(['docs', 'api', 'zh', 'en', 'images', 'alphatab', 'original', 'interactive']);

// The editions a book can have, by the folder that holds each, with what a book.mjs may leave out.
const EDITIONS = [
  {
    slug: 'original',
    folder: 'chapters',
    title: { en: 'Original', zh: '原版' },
    description: { en: 'The book as published, with its original figures.', zh: '按原书呈现，保留书中的原始插图。' },
  },
  { slug: 'interactive', folder: 'chapters-v2', title: { en: 'Interactive Edition', zh: '互动版' } },
];

// Figure blocks: a fenced block of one of these types, right after a figure line, is the figure redrawn.
export const BLOCK_TYPES = ['alphatex', 'piano', 'guitar', 'mermaid'];
export const BLOCK_FENCE = new RegExp(`^\`\`\`(${BLOCK_TYPES.join('|')})\\s*$`);
// A figure line: "![alt](images/file)", maybe with an italic caption after it.
export const FIGURE_LINE = /^!\[[^\]]*\]\(images\/([^)]+)\)(?:\s*\*[^\n]*\*)?\s*$/;
// Markdown without its fenced blocks.
export const stripFences = (md) => md.replace(/^```[\s\S]*?^```$/gm, '');

export const chapterFiles = (dir) => readdirSync(dir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();

/**
 * Every book, in its `order`: its book.mjs, plus
 * - `slug`, `dir`, and `images` (its figures, in chapters/images, shared by both editions);
 * - `editions`: those whose folder exists, each with its `dir` and the book's text for it;
 * - `original` and `interactive` (null without chapters-v2/): those editions by name;
 * - `zhDir` (null without a translation) and `zhSource`: the folder chapters-zh/ translates.
 */
export async function loadBooks() {
  const books = [];
  for (const slug of readdirSync(booksDir).sort()) {
    const dir = join(booksDir, slug);
    if (!existsSync(join(dir, 'book.mjs'))) continue;
    if (RESERVED.has(slug) || !/^[a-z0-9-]+$/.test(slug)) throw new Error(`books/${slug}: choose another folder name`);
    const config = (await import(pathToFileURL(join(dir, 'book.mjs')).href)).default;
    const editions = EDITIONS.filter((e) => existsSync(join(dir, e.folder))).map((e) => ({
      ...e,
      ...config.editions?.[e.slug],
      dir: join(dir, e.folder),
    }));
    const original = editions.find((e) => e.slug === 'original');
    if (!original) throw new Error(`books/${slug}: no chapters/ folder`);
    const interactive = editions.find((e) => e.slug === 'interactive') ?? null;
    const zhDir = join(dir, 'chapters-zh');
    books.push({
      ...config,
      slug,
      dir,
      images: join(original.dir, 'images'),
      editions,
      original,
      interactive,
      zhDir: existsSync(zhDir) ? zhDir : null,
      zhSource: (interactive ?? original).dir,
    });
  }
  return books.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.slug.localeCompare(b.slug));
}

/**
 * The chapters a check script works on, as { book, dir, file, name }: each book's chapters in `dir(book)` (skipping a
 * book for which it returns nothing), limited to names ("practical/08-circle-of-fifths.md") containing `filter`.
 */
export async function chapterTargets(filter, dir) {
  const targets = [];
  for (const book of await loadBooks()) {
    const d = dir(book);
    if (!d) continue;
    for (const file of chapterFiles(d)) {
      const name = `${book.slug}/${file}`;
      if (name.includes(filter)) targets.push({ book, dir: d, file, name });
    }
  }
  return targets;
}

// The books in ../books, for the sync and check scripts. A book is a folder with a book.mjs (see the root README).
import { readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const booksDir = join(here, '..', '..', 'books');

// Book folder names that would clash with the site's own paths, or with the old Fundamentals URLs that redirect.
const RESERVED = new Set(['docs', 'api', 'zh', 'en', 'images', 'alphatab', 'original', 'interactive']);

// The editions a book can have, by the folder that holds each.
const EDITIONS = [
  { slug: 'original', folder: 'chapters', title: { en: 'Original', zh: '原版' } },
  { slug: 'interactive', folder: 'chapters-v2', title: { en: 'Interactive Edition', zh: '互动版' } },
];

export const chapterFiles = (dir) => readdirSync(dir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();

/**
 * Every book, in its `order`: its book.mjs, plus `slug`, `dir`, `zhDir` (null without a translation) and `editions`
 * (those whose folder exists, each with its `dir` and the book's text for it).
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
      dir: join(dir, e.folder),
      ...config.editions?.[e.slug],
    }));
    if (!editions.length || editions[0].slug !== 'original') throw new Error(`books/${slug}: no chapters/ folder`);
    const zhDir = join(dir, 'chapters-zh');
    books.push({ ...config, slug, dir, editions, zhDir: existsSync(zhDir) ? zhDir : null });
  }
  return books.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.slug.localeCompare(b.slug));
}

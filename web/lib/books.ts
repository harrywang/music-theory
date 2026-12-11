// The books on this site, as scripts/sync-content.mjs found them in ../books (generated: content/books.json).
import data from '@/content/books.json';
import { localePath } from './i18n';

type Text = { en: string; zh?: string };

export type Edition = {
  slug: 'original' | 'interactive';
  title: Text;
  description?: Text;
  features?: { en: string[]; zh?: string[] };
};

export type Book = {
  slug: string;
  title: Text;
  short: Text;
  authors: Text;
  intro: Text;
  license: { name: string; url: string };
  source?: { url: string };
  start: string;
  editions: Edition[];
};

export const books = data as Book[];

export const getBook = (slug: string) => books.find((b) => b.slug === slug);

/** A text in the reader's language, or the English one. */
export function t<T>(text: { en: T; zh?: T } | undefined, lang: string): T | undefined {
  return text && (lang === 'zh' ? (text.zh ?? text.en) : text.en);
}

/** The first page of an edition, in the reader's language. */
export const editionHref = (lang: string, book: Book, edition: Edition['slug']) =>
  localePath(lang, `/docs/${book.slug}/${edition}/${book.start}`);

export const bookHref = (lang: string, book: Book) => localePath(lang, `/docs/${book.slug}`);

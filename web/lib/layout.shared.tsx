import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { uiTranslations } from 'fumadocs-ui/i18n';
import { zhCN } from '@fumadocs/language/zh-cn';
import { i18n, localePath } from './i18n';
import { labels } from './labels';
import { type Book, bookHref, t } from './books';

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset('zh', zhCN())
  .add({
    en: { displayName: 'English' },
    zh: { displayName: '简体中文' },
  });

/**
 * The nav: the site's name on the home page. In a book: the book's short name (to its About page), a link back to
 * every book, and the book's licence.
 */
export function baseOptions(lang: string, book?: Book): BaseLayoutProps {
  const l = labels(lang);
  return {
    i18n: i18n.languages.length > 1, // language switcher
    nav: {
      title: book ? t(book.short, lang) : l.siteName,
      url: book ? bookHref(lang, book) : localePath(lang, '/'),
    },
    links: book
      ? [
          { text: l.allBooks, url: localePath(lang, '/') },
          { text: book.license.name, url: book.license.url, external: true },
        ]
      : [],
  };
}

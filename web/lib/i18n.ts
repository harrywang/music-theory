import { defineI18n } from 'fumadocs-core/i18n';

export const i18n = defineI18n({
  defaultLanguage: 'en',
  // English at /docs/..., Simplified Chinese (from chapters-zh/) at /zh/docs/...
  languages: ['en', 'zh'],
  hideLocale: 'default-locale',
  // A chapter not translated yet falls back to English.
  fallbackLanguage: 'en',
});

export type Lang = (typeof i18n.languages)[number];

/** Prefix a path with the locale, matching `hideLocale: 'default-locale'`. */
export function localePath(lang: string, path: string) {
  return lang === i18n.defaultLanguage ? path : `/${lang}${path}`;
}

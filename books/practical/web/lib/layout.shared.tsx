import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { uiTranslations } from 'fumadocs-ui/i18n';
import { zhCN } from '@fumadocs/language/zh-cn';
import { i18n } from './i18n';
import { appName } from './shared';

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset('zh', zhCN())
  .add({
    en: { displayName: 'English' },
    zh: { displayName: '简体中文' },
  });

export const siteName: Record<string, string> = {
  en: appName,
  zh: '实用乐理入门',
};

export function baseOptions(lang: string): BaseLayoutProps {
  return {
    i18n: i18n.languages.length > 1, // language switcher
    nav: {
      title: siteName[lang] ?? appName,
      url: lang === i18n.defaultLanguage ? '/' : `/${lang}`,
    },
    links: [
      {
        text: 'CC BY-NC 4.0',
        url: 'https://creativecommons.org/licenses/by-nc/4.0/',
        external: true,
      },
    ],
  };
}

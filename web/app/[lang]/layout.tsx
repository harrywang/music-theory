import { RootProvider } from 'fumadocs-ui/provider/next';
import { i18nProvider } from 'fumadocs-ui/i18n';
import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import { cn } from '@/lib/utils';
import { i18n } from '@/lib/i18n';
import { translations } from '@/lib/layout.shared';
import { labels } from '@/lib/labels';
import '../global.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

const descriptions: Record<string, string> = {
  en: 'Open music theory textbooks in two editions, the book as published and an interactive one with playable notation: Fundamentals of Music Theory (University of Edinburgh) and A Practical Approach to Understanding Music Theory (Charles Brooks). In English and Chinese.',
  zh: '开放的乐理教材，每本都有原版与乐谱可播放的互动版：《乐理基础》（爱丁堡大学）与《实用乐理入门》（Charles Brooks），提供英文与中文。',
};

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  const name = labels(lang).siteName;
  return {
    title: { default: name, template: `%s · ${name}` },
    description: descriptions[lang] ?? descriptions.en,
  };
}

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export default async function Layout({ params, children }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  return (
    <html
      lang={lang === 'zh' ? 'zh-CN' : lang}
      className={cn('font-sans', geist.variable, mono.variable)}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        <RootProvider i18n={i18nProvider(translations, lang)}>{children}</RootProvider>
      </body>
    </html>
  );
}

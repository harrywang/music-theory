import { RootProvider } from 'fumadocs-ui/provider/next';
import { basePath } from '@/lib/shared';
import { i18nProvider } from 'fumadocs-ui/i18n';
import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import { cn } from '@/lib/utils';
import { i18n } from '@/lib/i18n';
import { siteName, translations } from '@/lib/layout.shared';
import '../global.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

const descriptions: Record<string, string> = {
  en: 'Fundamentals of Music Theory, the University of Edinburgh open textbook: notes, scales, keys, intervals, rhythm, chords and cadences, with video lectures and transcripts.',
  zh: '《乐理基础》（Fundamentals of Music Theory）：爱丁堡大学开放教材的中文版，涵盖音名、音阶、调、音程、节奏、和弦与终止式，附视频讲座与文字稿。',
};

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  const name = siteName[lang] ?? siteName.en;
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
        <RootProvider i18n={i18nProvider(translations, lang)} search={{ options: { api: `${basePath}/api/search` } }}>{children}</RootProvider>
      </body>
    </html>
  );
}

import { RootProvider } from 'fumadocs-ui/provider/next';
import { i18nProvider } from 'fumadocs-ui/i18n';
import type { Metadata } from 'next';
import { Geist, JetBrains_Mono } from 'next/font/google';
import { cn } from '@/lib/utils';
import { i18n } from '@/lib/i18n';
import { siteName, translations } from '@/lib/layout.shared';
import { bookTitle } from '@/lib/shared';
import '../global.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

const descriptions: Record<string, string> = {
  en: 'A Practical Approach to Understanding Music Theory by Charles Brooks, an open textbook: reading music, intervals, form, scales and modes, the circle of fifths, chords, rhythm and practice.',
  zh: '《实用乐理入门》（A Practical Approach to Understanding Music Theory）：Charles Brooks 所著开放教材的中文版，涵盖识谱、音程、曲式、音阶与调式、五度圈、和弦、节奏与练习。',
};

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  const name = siteName[lang] ?? siteName.en;
  return {
    title: { default: lang === 'zh' ? name : bookTitle, template: `%s · ${name}` },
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

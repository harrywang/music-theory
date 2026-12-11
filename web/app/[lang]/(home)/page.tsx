import Link from 'next/link';
import type { ComponentType } from 'react';
import { ArrowRight, BookOpen, Check, Music2, PlayCircle } from 'lucide-react';
import { localePath } from '@/lib/i18n';
import { buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { SiteFooter } from '@/components/site-footer';

type Edition = {
  href: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
  title: string;
  blurb: string;
  features: string[];
  cta: string;
  primary?: boolean;
};

type Copy = {
  badge: string;
  title: string;
  intro: string;
  authors: string;
  choose: string;
  editions: [Edition, Edition];
};

const COPY: Record<string, Copy> = {
  en: {
    badge: 'Open textbook · CC BY-SA 4.0',
    title: 'Fundamentals of Music Theory',
    intro:
      "The University of Edinburgh's open textbook on the building blocks of stave notation: notes and clefs, scales and keys, intervals, rhythm and metre, chords, cadences and modulation. Each section links its video lecture and includes the full transcript.",
    authors: 'Michael Edwards, John Kitchen, Nikki Moran, Zack Moir and Richard Worth · First edition, 2021',
    choose: 'Two editions of the same book. Choose how you want to read it.',
    editions: [
      {
        href: '/docs/original/introduction',
        icon: BookOpen,
        label: 'Edition 1',
        title: 'Original',
        blurb: 'The book as published, converted from its Word file.',
        features: [
          'Every chapter, video lecture link and transcript',
          'The book’s own notation figures, at their printed size',
          'Best for reading alongside the printed or PDF book',
        ],
        cta: 'Read the original',
      },
      {
        href: '/docs/interactive/introduction',
        icon: PlayCircle,
        label: 'Edition 2',
        title: 'Interactive',
        blurb: 'The same text, with the music brought to life.',
        features: [
          '82 notation figures redrawn as scores you can play',
          'Loop, slow down, add a metronome, download MIDI',
          'Diagrams redrawn, including the circle of fifths',
          'Keyboards you can click to hear each note',
        ],
        cta: 'Open the interactive edition',
        primary: true,
      },
    ],
  },
  zh: {
    badge: '开放教材 · CC BY-SA 4.0',
    title: '乐理基础',
    intro:
      '爱丁堡大学的开放教材《Fundamentals of Music Theory》中文译本，讲解五线谱记谱法的基本要素：音名与谱号、音阶与调、音程、节奏与节拍、和弦、终止式与转调。每一节都附有视频讲座链接和完整的文字稿。',
    authors: 'Michael Edwards、John Kitchen、Nikki Moran、Zack Moir、Richard Worth · 第一版，2021 年',
    choose: '同一本书的两个版本，选择你喜欢的阅读方式。',
    editions: [
      {
        href: '/docs/original/introduction',
        icon: BookOpen,
        label: '版本一',
        title: '原版',
        blurb: '按原书呈现，由书的 Word 文件转换而来。',
        features: ['全部章节、视频讲座链接与文字稿', '书中原有的乐谱插图，保持印刷尺寸', '适合对照纸质书或 PDF 阅读'],
        cta: '阅读原版',
      },
      {
        href: '/docs/interactive/introduction',
        icon: PlayCircle,
        label: '版本二',
        title: '互动版',
        blurb: '同样的内容，让音乐“动”起来。',
        features: ['82 幅乐谱插图重绘为可播放的乐谱', '循环、放慢、加节拍器，或下载 MIDI', '图表重绘，包括五度圈', '琴键与吉他指板可点击试听每个音'],
        cta: '打开互动版',
        primary: true,
      },
    ],
  },
};

function EditionCard({ edition }: { edition: Edition }) {
  const Icon = edition.icon;
  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border bg-card',
        edition.primary && 'border-foreground/20 shadow-sm',
      )}
    >
      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <div className="space-y-2">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <Icon className="size-4" /> {edition.label}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">{edition.title}</h2>
          <p className="text-muted-foreground">{edition.blurb}</p>
        </div>
        <ul className="space-y-2.5 text-sm">
          {edition.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-2">
          <Link
            href={edition.href}
            className={cn(
              buttonVariants({ size: 'lg', variant: edition.primary ? 'default' : 'outline' }),
              'w-full gap-2 sm:w-auto',
            )}
          >
            {edition.cta} <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  const c = COPY[lang] ?? COPY.en;
  const href = (e: Edition) => ({ ...e, href: localePath(lang, e.href) });

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
      <section className="mx-auto max-w-5xl space-y-6 text-center">
        <Badge variant="secondary" className="gap-1">
          <Music2 className="size-3" /> {c.badge}
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:whitespace-nowrap lg:text-6xl">{c.title}</h1>
        <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
          {c.intro}
        </p>
        <p className="text-sm text-muted-foreground">
          {c.authors}
        </p>
      </section>

      <section className="mt-14">
        <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
          {c.choose}
        </p>
        <div className="grid gap-6 lg:grid-cols-2">
          {c.editions.map((e) => (
            <EditionCard key={e.title} edition={href(e)} />
          ))}
        </div>
      </section>

      <SiteFooter className="mt-16" lang={lang} />
    </main>
  );
}

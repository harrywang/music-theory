import Link from 'next/link';
import type { ComponentType } from 'react';
import { ArrowRight, BookOpen, Check, Music2, PlayCircle } from 'lucide-react';
import { localePath } from '@/lib/i18n';
import { buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { SiteFooter } from '@/components/site-footer';

type Edition = {
  slug: 'original' | 'interactive';
  icon: ComponentType<{ className?: string }>;
  label: string;
  title: string;
  blurb: string;
  features: string[];
  cta: string;
  primary?: boolean;
};

// A part of the book and its sections: [title, page slug].
type Part = { title: string; sections: [string, string][] };

type Copy = {
  badge: string;
  title: string;
  intro: string;
  author: string;
  publisher: string;
  choose: string;
  editions: [Edition, Edition];
  contents: string;
  parts: Part[];
};

const COPY: Record<string, Copy> = {
  en: {
    badge: 'Open textbook · CC BY-NC 4.0',
    title: 'A Practical Approach to Understanding Music Theory',
    intro:
      'An open textbook that teaches music theory the way you learn a language: first how music is written and read, then intervals, form, scales and modes, harmony and rhythm, and finally how to practice and perform. Written for musicians who play by ear, music business students and audio engineers.',
    author: 'Charles Brooks, DMA · Digital Press at Collier Library, University of North Alabama, 2022',
    publisher: 'Read it at the publisher',
    choose: 'Two editions of the same book. Choose how you want to read it.',
    editions: [
      {
        slug: 'original',
        icon: BookOpen,
        label: 'Edition 1',
        title: 'Original',
        blurb: 'The book as published, converted from its EPUB.',
        features: [
          'Every section, in the book’s order',
          'The book’s own figures, at their printed size',
          'Best for reading alongside the published book',
        ],
        cta: 'Read the original',
      },
      {
        slug: 'interactive',
        icon: PlayCircle,
        label: 'Edition 2',
        title: 'Interactive',
        blurb: 'The same text, with the music brought to life.',
        features: [
          'Notation figures redrawn as scores you can play',
          'Loop, slow down, add a metronome, download MIDI',
          'Diagrams redrawn, from the circle of fifths to sonata form',
          'A keyboard you can click to hear each note',
        ],
        cta: 'Open the interactive edition',
        primary: true,
      },
    ],
    contents: 'Contents',
    parts: [
      { title: 'Section One', sections: [['1.1 Basics', 'basics'], ['1.2 Reading Music', 'reading-music'], ['1.3 Form and Structure', 'form-and-structure']] },
      { title: 'Section Two: Melody', sections: [['2.1 Scales', 'scales'], ['2.2 Flavor of Music', 'flavor-of-music'], ['2.3 Modes', 'modes']] },
      { title: 'Section Three: Harmony', sections: [['3.1 Circle of Fifths', 'circle-of-fifths']] },
      { title: 'Section Four: Rhythm', sections: [['4.1 Notation', 'rhythm-notation']] },
      { title: 'Section Five: Putting It All Together', sections: [['5.1 Practice, Application, and Performance', 'practice-application-performance']] },
    ],
  },
  zh: {
    badge: '开放教材 · CC BY-NC 4.0',
    title: '实用乐理入门',
    intro:
      '一本像学语言一样教乐理的开放教材：先学音乐怎样记写和阅读，再学音程、曲式、音阶与调式、和声与节奏，最后讲如何练习与演奏。写给靠耳朵演奏的乐手、音乐商业专业的学生和录音师。',
    author: 'Charles Brooks（音乐艺术博士）· 北阿拉巴马大学 Collier 图书馆数字出版社，2022 年',
    publisher: '在出版社网站阅读英文原版',
    choose: '同一本书的两个版本，选择你喜欢的阅读方式。',
    editions: [
      {
        slug: 'original',
        icon: BookOpen,
        label: '版本一',
        title: '原版',
        blurb: '按原书呈现，由书的 EPUB 文件转换而来。',
        features: ['全部章节，按原书顺序', '书中原有的插图，保持印刷尺寸', '适合对照原书阅读'],
        cta: '阅读原版',
      },
      {
        slug: 'interactive',
        icon: PlayCircle,
        label: '版本二',
        title: '互动版',
        blurb: '同样的内容，让音乐“动”起来。',
        features: ['乐谱插图重绘为可播放的乐谱', '循环、放慢、加节拍器，或下载 MIDI', '图表全部重绘，从五度圈到奏鸣曲式', '琴键可点击试听每个音'],
        cta: '打开互动版',
        primary: true,
      },
    ],
    contents: '目录',
    parts: [
      { title: '第一部分', sections: [['1.1 基础', 'basics'], ['1.2 识谱', 'reading-music'], ['1.3 曲式与结构', 'form-and-structure']] },
      { title: '第二部分：旋律', sections: [['2.1 音阶', 'scales'], ['2.2 音阶带来的音乐色彩', 'flavor-of-music'], ['2.3 调式', 'modes']] },
      { title: '第三部分：和声', sections: [['3.1 五度圈', 'circle-of-fifths']] },
      { title: '第四部分：节奏', sections: [['4.1 记谱', 'rhythm-notation']] },
      { title: '第五部分：融会贯通', sections: [['5.1 练习、运用与演奏', 'practice-application-performance']] },
    ],
  },
};

function EditionCard({ edition, href }: { edition: Edition; href: string }) {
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
            href={href}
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

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
      <section className="mx-auto max-w-4xl space-y-6 text-center">
        <Badge variant="secondary" className="gap-1">
          <Music2 className="size-3" /> {c.badge}
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{c.title}</h1>
        <p className="mx-auto max-w-3xl text-lg text-muted-foreground">{c.intro}</p>
        <p className="text-sm text-muted-foreground">
          {c.author} ·{' '}
          <a
            href="https://una.pressbooks.pub/music-theory/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-foreground"
          >
            {c.publisher}
          </a>
        </p>
      </section>

      <section className="mt-14">
        <p className="mb-6 text-center text-sm font-medium text-muted-foreground">{c.choose}</p>
        <div className="grid gap-6 lg:grid-cols-2">
          {c.editions.map((e) => (
            <EditionCard key={e.slug} edition={e} href={localePath(lang, `/docs/${e.slug}/introduction`)} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-center text-sm font-medium text-muted-foreground">{c.contents}</h2>
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.parts.map((part) => (
            <article key={part.title} className="rounded-2xl border bg-card p-6">
              <h3 className="text-lg font-semibold tracking-tight">{part.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm">
                {part.sections.map(([title, slug]) => (
                  <li key={slug}>
                    <Link
                      href={localePath(lang, `/docs/interactive/${slug}`)}
                      className="text-muted-foreground underline underline-offset-2 hover:text-foreground"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter className="mt-16" lang={lang} />
    </main>
  );
}

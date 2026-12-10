import Link from 'next/link';
import { ArrowRight, Music2 } from 'lucide-react';
import { localePath } from '@/lib/i18n';
import { buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { SiteFooter } from '@/components/site-footer';

type Part = { title: string; sections: [string, string][] };

type Copy = {
  badge: string;
  title: string;
  intro: string;
  author: string;
  start: string;
  original: string;
  parts: Part[];
};

const COPY: Record<string, Copy> = {
  en: {
    badge: 'Open textbook · CC BY-NC 4.0',
    title: 'A Practical Approach to Understanding Music Theory',
    intro:
      'An open textbook that teaches music theory the way you learn a language: first how music is written and read, then intervals, form, scales and modes, harmony and rhythm, and finally how to practice and perform. Written for musicians who play by ear, music business students and audio engineers.',
    author: 'Charles Brooks, DMA · Digital Press at Collier Library, University of North Alabama, 2022',
    start: 'Start reading',
    original: 'Read the original',
    parts: [
      { title: 'Section One', sections: [['1.1 Basics', '/docs/basics'], ['1.2 Reading Music', '/docs/reading-music'], ['1.3 Form and Structure', '/docs/form-and-structure']] },
      { title: 'Section Two: Melody', sections: [['2.1 Scales', '/docs/scales'], ['2.2 Flavor of Music', '/docs/flavor-of-music'], ['2.3 Modes', '/docs/modes']] },
      { title: 'Section Three: Harmony', sections: [['3.1 Circle of Fifths', '/docs/circle-of-fifths']] },
      { title: 'Section Four: Rhythm', sections: [['4.1 Notation', '/docs/rhythm-notation']] },
      { title: 'Section Five: Putting It All Together', sections: [['5.1 Practice, Application, and Performance', '/docs/practice-application-performance']] },
    ],
  },
  zh: {
    badge: '开放教材 · CC BY-NC 4.0',
    title: '实用乐理入门',
    intro:
      '一本像学语言一样教乐理的开放教材：先学音乐怎样记写和阅读，再学音程、曲式、音阶与调式、和声与节奏，最后讲如何练习与演奏。写给靠耳朵演奏的乐手、音乐商业专业的学生和录音师。',
    author: 'Charles Brooks（音乐艺术博士）· 北阿拉巴马大学 Collier 图书馆数字出版社，2022 年',
    start: '开始阅读',
    original: '阅读英文原版',
    parts: [
      { title: '第一部分', sections: [['1.1 基础', '/docs/basics'], ['1.2 识谱', '/docs/reading-music'], ['1.3 曲式与结构', '/docs/form-and-structure']] },
      { title: '第二部分：旋律', sections: [['2.1 音阶', '/docs/scales'], ['2.2 音乐的色彩', '/docs/flavor-of-music'], ['2.3 调式', '/docs/modes']] },
      { title: '第三部分：和声', sections: [['3.1 五度圈', '/docs/circle-of-fifths']] },
      { title: '第四部分：节奏', sections: [['4.1 记谱', '/docs/rhythm-notation']] },
      { title: '第五部分：融会贯通', sections: [['5.1 练习、运用与演奏', '/docs/practice-application-performance']] },
    ],
  },
};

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
        <p className="text-sm text-muted-foreground">{c.author}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href={localePath(lang, '/docs/introduction')} className={cn(buttonVariants({ size: 'lg' }), 'gap-2')}>
            {c.start} <ArrowRight className="size-4" />
          </Link>
          <a
            href="https://una.pressbooks.pub/music-theory/"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: 'lg', variant: 'outline' })}
          >
            {c.original}
          </a>
        </div>
      </section>

      <section className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.parts.map((part) => (
          <article key={part.title} className="rounded-2xl border bg-card p-6">
            <h2 className="text-lg font-semibold tracking-tight">{part.title}</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {part.sections.map(([title, href]) => (
                <li key={href}>
                  <Link href={localePath(lang, href)} className="text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <SiteFooter className="mt-16" lang={lang} />
    </main>
  );
}

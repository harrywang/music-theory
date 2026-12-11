import Link from 'next/link';
import { ArrowRight, BookOpen, Check, ExternalLink, Library, PlayCircle } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { SiteFooter } from '@/components/site-footer';
import { siteName } from '@/lib/layout.shared';
import { type Book, bookHref, books, editionHref, t } from '@/lib/books';

const COPY = {
  en: {
    badge: 'Open textbooks',
    intro:
      'Open music theory textbooks, each in two editions: the book as published, and an interactive edition where the notation plays, the diagrams are redrawn and the keyboards sound. In English and Chinese.',
    openTextbook: 'Open textbook',
    original: 'Read the Original',
    interactive: 'Open the Interactive Edition',
    about: 'About this book',
    source: 'The original',
  },
  zh: {
    badge: '开放教材',
    intro: '开放的乐理教材，每本都有两个版本：按原书呈现的原版，以及乐谱可播放、图表重绘、琴键可试听的互动版。提供英文与中文。',
    openTextbook: '开放教材',
    original: '阅读原版',
    interactive: '打开互动版',
    about: '关于本书',
    source: '英文原书',
  },
};

function BookCard({ book, lang }: { book: Book; lang: string }) {
  const c = lang === 'zh' ? COPY.zh : COPY.en;
  const interactive = book.editions.find((e) => e.slug === 'interactive');
  // What the main edition offers: the Interactive one where there is one.
  const features = t((interactive ?? book.editions[0])?.features, lang) ?? [];
  return (
    <article className="flex flex-col gap-6 rounded-2xl border bg-card p-6 sm:p-8">
      <div className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {c.openTextbook} · {book.license.name}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-balance">{t(book.title, lang)}</h2>
        <p className="text-sm text-muted-foreground">{t(book.authors, lang)}</p>
        <p className="text-muted-foreground">{t(book.intro, lang)}</p>
      </div>
      {features.length > 0 && (
        <ul className="space-y-2 text-sm">
          {features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex flex-col gap-3 pt-2">
        <div className="flex flex-col gap-3 sm:flex-row">
          {interactive && (
            <Link href={editionHref(lang, book, 'interactive')} className={cn(buttonVariants({ size: 'lg' }), 'gap-2')}>
              <PlayCircle className="size-4" /> {c.interactive}
            </Link>
          )}
          <Link
            href={editionHref(lang, book, 'original')}
            className={cn(buttonVariants({ size: 'lg', variant: interactive ? 'outline' : 'default' }), 'gap-2')}
          >
            <BookOpen className="size-4" /> {c.original}
          </Link>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link
            href={bookHref(lang, book)}
            className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-foreground"
          >
            {c.about} <ArrowRight className="size-3.5" />
          </Link>
          {book.source && (
            <a
              href={book.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-foreground"
            >
              {c.source} <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  const c = lang === 'zh' ? COPY.zh : COPY.en;

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
      <section className="mx-auto max-w-3xl space-y-6 text-center">
        <Badge variant="secondary" className="gap-1">
          <Library className="size-3" /> {c.badge}
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{siteName[lang] ?? siteName.en}</h1>
        <p className="text-lg text-muted-foreground">{c.intro}</p>
      </section>

      <section className={cn('mt-14 grid gap-6', books.length > 1 && 'lg:grid-cols-2')}>
        {books.map((b) => (
          <BookCard key={b.slug} book={b} lang={lang} />
        ))}
      </section>

      <SiteFooter className="mt-16" lang={lang} />
    </main>
  );
}

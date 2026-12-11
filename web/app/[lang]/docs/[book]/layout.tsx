import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type * as PageTree from 'fumadocs-core/page-tree';
import { source } from '@/lib/source';
import { baseOptions } from '@/lib/layout.shared';
import { bookHref, books, getBook, t } from '@/lib/books';
import { SiteFooter } from '@/components/site-footer';

export function generateStaticParams() {
  return books.map((b) => ({ book: b.slug }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]/docs/[book]'>): Promise<Metadata> {
  const { lang, book: slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  const name = t(book.short, lang);
  return { title: { default: t(book.title, lang) ?? name ?? '', template: `%s · ${name}` } };
}

/** One book's sidebar: its About page and its editions (each a root folder, so the switcher picks the edition). */
export default async function Layout({ params, children }: LayoutProps<'/[lang]/docs/[book]'>) {
  const { lang, book: slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();
  const base = bookHref(lang, book);
  const inBook = (n: PageTree.Node): boolean =>
    n.type === 'page'
      ? n.url === base || n.url.startsWith(`${base}/`)
      : n.type === 'folder' && ((!!n.index && inBook(n.index)) || n.children.some(inBook));
  const folder = source
    .getPageTree(lang)
    .children.find((n): n is PageTree.Folder => n.type === 'folder' && inBook(n));
  if (!folder) notFound();
  const tree: PageTree.Root = { $id: folder.$id, name: folder.name, children: folder.children };
  return (
    <DocsLayout
      tree={tree}
      {...baseOptions(lang, book)}
      sidebar={{ footer: <SiteFooter className="justify-start text-xs" lang={lang} /> }}
    >
      {children}
    </DocsLayout>
  );
}

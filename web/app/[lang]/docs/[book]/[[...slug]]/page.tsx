import { source } from '@/lib/source';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { notFound, redirect } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { editionHref, getBook } from '@/lib/books';

type Props = PageProps<'/[lang]/docs/[book]/[[...slug]]'>;

export default async function Page(props: Props) {
  const { lang, book: slug, slug: rest = [] } = await props.params;
  const page = source.getPage([slug, ...rest], lang);
  if (!page) {
    // An edition's own address (/docs/<book>/interactive) opens its first chapter.
    const book = getBook(slug);
    const edition = book?.editions.find((e) => e.slug === rest[0]);
    if (book && edition && rest.length === 1) redirect(editionHref(lang, book, edition.slug));
    notFound();
  }

  const MDX = page.data.body;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0 border-b pb-6">{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source
    .generateParams()
    .filter((p) => p.slug.length > 0)
    .map(({ slug, ...p }) => ({ ...p, book: slug[0], slug: slug.slice(1) }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, book, slug = [] } = await props.params;
  const page = source.getPage([book, ...slug], lang);
  if (!page) return {};
  return { title: page.data.title, description: page.data.description };
}

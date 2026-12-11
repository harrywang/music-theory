import type { ComponentProps } from 'react';

type StaticImage = { src: string; width?: number; height?: number };
type FigureProps = Omit<ComponentProps<'img'>, 'src'> & { src?: string | StaticImage | Blob };

/**
 * A figure from a book, shown no wider than it is in the book's source file (small clef symbols stay small)
 * and never wider than the column. scripts/sync-content.mjs passes that width as the image's title ("width=120").
 *
 * Fumadocs MDX imports local images at build time, so `src` arrives as a static-image object
 * ({ src: '/_next/static/media/image5.<hash>.png', width, height }), not as a string.
 */
export function Figure({ src, alt, title, style, width: _w, height: _h, ...props }: FigureProps) {
  const url = typeof src === 'string' ? src : src && 'src' in src ? src.src : undefined;
  const natural = src && typeof src === 'object' && 'width' in src ? src : undefined;
  const printed = /^width=(\d+)$/.exec(title ?? '');
  const width = printed ? Number(printed[1]) : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt ?? ''}
      title={printed ? undefined : title}
      width={natural?.width}
      height={natural?.height}
      loading="lazy"
      decoding="async"
      style={{ ...style, width: width ? `${width}px` : undefined, maxWidth: '100%', height: 'auto' }}
      {...props}
    />
  );
}

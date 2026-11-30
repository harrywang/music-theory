import type { ComponentProps } from 'react';
import sizes from '@/content/image-sizes.json';

const widths = sizes as Record<string, number>;

type StaticImage = { src: string; width?: number; height?: number };
type FigureProps = Omit<ComponentProps<'img'>, 'src'> & { src?: string | StaticImage | Blob };

/**
 * A figure from the book, shown no wider than it is in the Word file (small clef symbols stay small)
 * and never wider than the column.
 *
 * Fumadocs MDX imports local images at build time, so `src` arrives as a static-image object
 * ({ src: '/_next/static/media/image5.<hash>.png', width, height }), not as a string.
 */
export function Figure({ src, alt, style, width: _w, height: _h, ...props }: FigureProps) {
  const url = typeof src === 'string' ? src : src && 'src' in src ? src.src : undefined;
  const natural = src && typeof src === 'object' && 'width' in src ? src : undefined;
  // "image5.png" or the hashed "image5.3f9a1c2b.png" -> "image5.png"
  const file = (url ?? '').split('/').pop() ?? '';
  const name = file.replace(/^([^.]+)\.[0-9a-z_-]{6,}\.(\w+)$/i, '$1.$2');
  const width = widths[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt ?? ''}
      width={natural?.width}
      height={natural?.height}
      loading="lazy"
      decoding="async"
      style={{ ...style, width: width ? `${width}px` : undefined, maxWidth: '100%', height: 'auto' }}
      {...props}
    />
  );
}

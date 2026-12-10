import { Figure } from '@/components/mdx/figure';

/** The book's own figure, kept behind a toggle under a redrawn version of it. */
export function OriginalFigure({ src, alt }: { src: string; alt?: string }) {
  return (
    <details className="group border-t">
      <summary className="cursor-pointer select-none px-3 py-2 text-xs font-medium text-fd-muted-foreground hover:text-fd-foreground">
        Show the book&apos;s original figure
      </summary>
      <div className="bg-white px-4 pb-4 pt-2">
        <Figure src={src} alt={alt} />
      </div>
    </details>
  );
}

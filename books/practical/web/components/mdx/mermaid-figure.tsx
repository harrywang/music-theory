import { Mermaid } from '@/components/mdx/mermaid';
import { OriginalFigure } from '@/components/mdx/original-figure';

/** A diagram redrawn with Mermaid, with the book's original figure behind a toggle. */
export function MermaidFigure({ chart, image, alt }: { chart: string; image?: string; alt?: string }) {
  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border bg-fd-card">
      <div className="overflow-x-auto p-4 [&_svg]:mx-auto [&_svg]:h-auto">
        <Mermaid chart={chart} />
      </div>
      {image && <OriginalFigure src={image} alt={alt} />}
    </figure>
  );
}

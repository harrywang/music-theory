import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Figure } from '@/components/mdx/figure';
import { ScorePlayer } from '@/components/mdx/score-player';
import { Piano } from '@/components/mdx/piano';
import { Guitar } from '@/components/mdx/guitar';
import { MermaidFigure } from '@/components/mdx/mermaid-figure';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    img: Figure,
    ScorePlayer,
    Piano,
    Guitar,
    MermaidFigure,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}

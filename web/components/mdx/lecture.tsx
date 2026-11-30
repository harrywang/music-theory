'use client';

import type { ReactNode } from 'react';
import { ExternalLink, FileText, PlayCircle } from 'lucide-react';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { labels } from '@/lib/labels';

/** A link to the section's video lecture (hosted on media.ed.ac.uk). */
export function VideoLink({ title, href }: { title: string; href: string }) {
  const t = labels(useI18n().locale);
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="not-prose my-6 flex items-center gap-4 rounded-xl border bg-fd-card p-4 no-underline transition-colors hover:bg-fd-accent"
    >
      <PlayCircle className="size-9 shrink-0 text-fd-primary" strokeWidth={1.5} />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-medium uppercase tracking-wide text-fd-muted-foreground">{t.videoLecture}</span>
        <span className="block font-medium text-fd-foreground">{title}</span>
      </span>
      <ExternalLink className="size-4 shrink-0 text-fd-muted-foreground" />
    </a>
  );
}

/** A collapsible video transcript. */
export function Transcript({ children }: { children: ReactNode }) {
  const t = labels(useI18n().locale);
  return (
    <details className="transcript group my-6 rounded-xl border bg-fd-card">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-medium select-none [&::-webkit-details-marker]:hidden">
        <FileText className="size-4 text-fd-muted-foreground" />
        {t.transcript}
        <span className="ml-auto text-xs font-normal text-fd-muted-foreground group-open:hidden">{t.show}</span>
        <span className="ml-auto hidden text-xs font-normal text-fd-muted-foreground group-open:inline">{t.hide}</span>
      </summary>
      <div className="border-t px-4 pb-2 text-[0.95em]">{children}</div>
    </details>
  );
}
